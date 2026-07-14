const fs = require('fs');
let code = fs.readFileSync('server.ts', 'utf8');

const wsImport = `import { WebSocketServer } from "ws";\nimport { LiveServerMessage, Modality, Type } from "@google/genai";\n`;
code = code.replace('import express from "express";', wsImport + 'import express from "express";');

// Find app.listen
const listenRegex = /app\.listen\(PORT, "0\.0\.0\.0", \(\) => \{\n\s*console\.log\(`Express Dev Server running on port \$\{PORT\}`\);\n\s*\}\);/g;

const newListen = `
  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(\`Express Dev Server running on port \$\{PORT\}\`);
  });

  const wss = new WebSocketServer({ server, path: '/api/live' });
  
  wss.on("connection", async (clientWs) => {
    if (!ai) {
      clientWs.close();
      return;
    }
    
    try {
      const session = await ai.live.connect({
        model: "gemini-3.1-flash-live-preview",
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: "Zephyr" } },
          },
          systemInstruction: "You are a helpful AI assistant for Lathenex Systems.",
        },
        callbacks: {
          onmessage: (message) => {
            const audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (audio) {
              clientWs.send(JSON.stringify({ audio }));
            }
            if (message.serverContent?.interrupted) {
              clientWs.send(JSON.stringify({ interrupted: true }));
            }
          },
        },
      });

      clientWs.on("message", (data) => {
        try {
          const msg = JSON.parse(data.toString());
          if (msg.audio) {
            session.sendRealtimeInput({
              audio: { data: msg.audio, mimeType: "audio/pcm;rate=16000" },
            });
          }
        } catch(e) {
          console.error("Live API WS Error:", e);
        }
      });
      
      clientWs.on("close", () => {
        console.log("Client disconnected from Live API");
      });
    } catch(err) {
      console.error("Failed to start Live API session", err);
      clientWs.close();
    }
  });
`;

code = code.replace(listenRegex, newListen);

// Now add the new AI endpoints before Vite middleware
const endpoints = `

  // ---- NEW AI ENDPOINTS ----
  app.post("/api/gemini/chat", async (req, res) => {
    try {
      const { prompt, history, useThinking, useGrounding } = req.body;
      if (!ai) return res.status(503).json({ error: "AI not configured" });
      
      let config: any = {
        temperature: 0.7,
      };
      
      const tools = [];
      if (useGrounding) {
        tools.push({ type: 'google_search' });
      }
      
      if (useThinking) {
        // Thinking config is not applied for 3.5 flash in the standard way, 
        // but we can use gemini-3.1-pro-preview to show thinking mode
      }
      
      const modelToUse = useThinking ? "gemini-3.1-pro-preview" : "gemini-3.5-flash";

      const interaction = await ai.interactions.create({
        model: modelToUse,
        input: prompt,
        tools: tools.length > 0 ? tools : undefined
      });
      
      let text = interaction.output_text || "";
      res.json({ text, interactionId: interaction.id });
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
    }
  });

  app.post("/api/gemini/image", async (req, res) => {
    try {
      const { prompt, aspectRatio } = req.body;
      if (!ai) return res.status(503).json({ error: "AI not configured" });

      const interaction = await ai.interactions.create({
        model: 'gemini-3.1-flash-image',
        input: prompt,
        generation_config: {
          image_config: {
            aspect_ratio: aspectRatio || "1:1",
            image_size: "1K"
          },
        },
      });
      
      const imgPart = interaction.output_image;
      if (imgPart && imgPart.data) {
        res.json({ image: \`data:\${imgPart.mime_type || 'image/png'};base64,\${imgPart.data}\` });
      } else {
        res.status(500).json({ error: "Failed to generate image" });
      }
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
    }
  });

  app.post("/api/gemini/video", async (req, res) => {
    try {
      const { prompt, imageBase64 } = req.body;
      if (!ai) return res.status(503).json({ error: "AI not configured" });

      const input: any[] = [];
      if (imageBase64) {
        const parts = imageBase64.split(',');
        const data = parts.length > 1 ? parts[1] : parts[0];
        const mime = parts.length > 1 ? parts[0].split(';')[0].split(':')[1] : 'image/jpeg';
        input.push({ type: "image", data: data, mime_type: mime });
      }
      input.push({ type: "text", text: prompt });

      const interaction = await ai.interactions.create({
        model: 'gemini-omni-flash-preview',
        input: input,
        background: false,
        store: false,
        stream: false,
        response_format: { type: 'video', aspect_ratio: '16:9' }
      }, { timeout: 300000 });

      const videoPart = interaction.output_video;
      if (videoPart && videoPart.data) {
        res.json({ video: \`data:\${videoPart.mime_type || 'video/mp4'};base64,\${videoPart.data}\` });
      } else {
        res.status(500).json({ error: "Failed to generate video" });
      }
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
    }
  });
  
  app.post("/api/gemini/music", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!ai) return res.status(503).json({ error: "AI not configured" });

      const response = await ai.models.generateContentStream({
        model: "lyria-3-clip-preview",
        contents: prompt,
      });

      let audioBase64 = "";
      let mimeType = "audio/wav";

      for await (const chunk of response) {
        const parts = chunk.candidates?.[0]?.content?.parts;
        if (!parts) continue;
        for (const part of parts) {
          if (part.inlineData?.data) {
            if (!audioBase64 && part.inlineData.mimeType) {
              mimeType = part.inlineData.mimeType;
            }
            audioBase64 += part.inlineData.data;
          }
        }
      }

      if (audioBase64) {
        res.json({ audio: \`data:\${mimeType};base64,\${audioBase64}\` });
      } else {
        res.status(500).json({ error: "Failed to generate music" });
      }
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
    }
  });

  app.post("/api/gemini/maps", async (req, res) => {
    try {
      const { prompt } = req.body;
      if (!ai) return res.status(503).json({ error: "AI not configured" });

      const interaction = await ai.interactions.create({
        model: 'gemini-3.5-flash',
        input: prompt,
        tools: [{ type: 'google_maps' }]
      });
      
      res.json({ text: interaction.output_text || "" });
    } catch (e: any) {
      console.error(e);
      res.status(500).json({ error: e.message });
    }
  });

  // ---- END NEW AI ENDPOINTS ----
`;

code = code.replace('// Vite middleware for development', endpoints + '\n  // Vite middleware for development');

fs.writeFileSync('server.ts', code);
