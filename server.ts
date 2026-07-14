import { WebSocketServer } from "ws";
import { LiveServerMessage, Modality, Type } from "@google/genai";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";

import { requireAuth, AuthRequest } from "./src/middleware/auth.ts";
import { adminDb } from "./src/lib/firebase-admin.ts";
import { db } from "./src/db/index.ts";
import {
  projects,
  inquiries,
  applications,
  blogs,
  futureProjects,
} from "./src/db/schema.ts";
import { getOrCreateUser } from "./src/db/users.ts";

// Add seed data imports
import {
  INITIAL_PROJECTS,
  INITIAL_BLOGS,
  INITIAL_FUTURE_PROJECTS,
  INITIAL_JOBS,
} from "./src/data.ts";

dotenv.config();

async function seedDatabase() {
  try {
    const existingProjects = await db.select().from(projects);
    if (existingProjects.length === 0) {
      console.log("Seeding initial projects...");
      await Promise.all(
        INITIAL_PROJECTS.map(async (p) => {
          await db
            .insert(projects)
            .values({
              id: p.id,
              title: p.title,
              category: p.category,
              industry: p.industry,
              description: p.description,
              beforeState: p.beforeState,
              afterState: p.afterState,
              metric: p.metric,
              image: p.image,
              technologies: p.technologies,
              galleryImages: p.galleryImages || null,
              url: p.url || null,
            })
            .onConflictDoNothing();
        }),
      );
    }

    const existingBlogs = await db.select().from(blogs);
    if (existingBlogs.length === 0) {
      console.log("Seeding initial blogs...");
      await Promise.all(
        INITIAL_BLOGS.map(async (b) => {
          await db
            .insert(blogs)
            .values({
              id: b.id,
              title: b.title,
              excerpt: b.excerpt,
              content: b.content,
              category: b.category,
              date: b.date,
              readTime: b.readTime,
              author: b.author,
              image: b.image,
              likes: b.likes,
            })
            .onConflictDoNothing();
        }),
      );
    }
  } catch (error) {
    console.error("Failed to seed database:", error);
  }
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.set("trust proxy", 1);

  // Security Middlewares
  app.use(helmet({
    contentSecurityPolicy: false, // often conflicts with Vite dev server
  }));
  app.use(cors());
  
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100, // limit each IP to 100 requests per windowMs
    message: "Too many requests from this IP, please try again later.",
    keyGenerator: (req) => {
      // Prioritize Forwarded, then X-Forwarded-For, then standard req.ip
      const forwarded = req.get('Forwarded');
      if (forwarded) return forwarded.split(';')[0];
      const xForwardedFor = req.get('X-Forwarded-For');
      if (xForwardedFor) return xForwardedFor.split(',')[0].trim();
      return req.ip || req.socket.remoteAddress || 'unknown';
    },
    validate: { xForwardedForHeader: false }
  });
  app.use("/api/", limiter);

  // Body parser
  app.use(express.json());

  // Seed db on startup
  await seedDatabase();

  // Real, server-side Gemini API client
  const apiKey = process.env.GEMINI_API_KEY;
  let ai: GoogleGenAI | null = null;

  if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
    try {
      ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });
      console.log("Gemini API Client successfully initialized.");
    } catch (err) {
      console.error("Failed to initialize Gemini API Client:", err);
    }
  } else {
    console.warn(
      "No valid GEMINI_API_KEY detected in environment. Gemini tasks will run in simulated smart-agent mode.",
    );
  }

  // --- API Endpoints ---
  app.get("/api/health", (req, res) => {
    res.json({ status: "healthy", timestamp: new Date().toISOString() });
  });

  // Auth sync
  app.post("/api/auth/sync", requireAuth, async (req: AuthRequest, res) => {
    try {
      const user = await getOrCreateUser(req.user!.uid, req.user!.email || "");
      res.json(user);
    } catch (error: any) {
      console.error("Error syncing user:", error);
      res.status(500).json({ error: error.message });
    }
  });

  // Projects CRUD
  app.get("/api/projects", async (req, res) => {
    try {
      const allProjects = await db.select().from(projects);
      res.json(allProjects);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/projects", requireAuth, async (req: AuthRequest, res) => {
    try {
      const result = await db.insert(projects).values(req.body).returning();
      res.json(result[0]);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Inquiries CRUD
  app.get("/api/inquiries", requireAuth, async (req: AuthRequest, res) => {
    try {
      const allInquiries = await db.select().from(inquiries);
      res.json(allInquiries);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/inquiries", async (req, res) => {
    try {
      // Public route for form submission
      const result = await db.insert(inquiries).values(req.body).returning();
      
      // Also commit to Firestore for cybersecurity redundancy
      try {
        if (result[0]?.id) {
          await adminDb.collection("inquiries").doc(result[0].id).set(result[0]);
        }
      } catch(fbErr) {
        console.error("Failed to sync inquiry to firestore:", fbErr);
      }

      res.json(result[0]);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Applications CRUD
  app.get("/api/applications", requireAuth, async (req: AuthRequest, res) => {
    try {
      const allApps = await db.select().from(applications);
      res.json(allApps);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  app.post("/api/applications", async (req, res) => {
    try {
      // Public route for job applications
      const result = await db.insert(applications).values(req.body).returning();
      
      // Also commit to Firestore for cybersecurity redundancy
      try {
        if (result[0]?.id) {
          await adminDb.collection("applications").doc(result[0].id).set(result[0]);
        }
      } catch(fbErr) {
        console.error("Failed to sync application to firestore:", fbErr);
      }

      res.json(result[0]);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Blogs CRUD
  app.get("/api/blogs", async (req, res) => {
    try {
      const allBlogs = await db.select().from(blogs);
      res.json(allBlogs);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // Gemini consultation endpoint
  app.post("/api/gemini/generate", async (req, res) => {
    const { prompt, context } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required." });
    }

    try {
      if (ai) {
        const systemInstruction =
          "You are the senior AI consulting head at Lathenex System Agency, an elite digital web and automation agency. " +
          "Provide an ultra-premium, futuristic, highly architectural, strategic tech-stack advisory and digital execution blueprint. " +
          "Your response should be formatted clean, using structured paragraphs and list items. Keep it professional, confident, " +
          "and human-centric. Address the user proposed website/app concept on: " +
          (context || "general business expansion") +
          ".";

        const response = await ai.models.generateContent({
          model: "gemini-3.5-flash",
          contents: prompt,
          config: {
            systemInstruction,
            temperature: 0.7,
          },
        });

        return res.json({ text: response.text });
      } else {
        // High-quality backup mock response if API Key is not yet configured or is empty
        await new Promise((resolve) => setTimeout(resolve, 1500)); // Sleep simulation
        return res.json({
          text: `### Lathenex System Architecture Blueprint\n\n*This response is operating in High-Fidelity Diagnostic Simulation Mode because your workspace's GEMINI_API_KEY is not fully configured yet.*\n\n#### ⚡ Recommended Tech Stack:\n- **Frontend Interface**: React 19 SPA running in Vite with custom high-speed rendering pipelines and optimized Tailwind v4.\n- **Agent Framework**: Node.js micro-agent broker backed by the modern '@google/genai' TypeScript SDK.\n- **Data Store**: Low-latency cloud documents (Google Firestore) backed by global edge cache layers.\n\n#### 🎯 Execution Phase:\n1. **Kinetic Wireframe Craft**: Deploy visual layout parameters with absolute focus on typography spacing and negative space.\n2. **Multi-Agent Logic Sync**: Establish state-replication background workers for real-time order processing.\n3. **Sub-Millisecond Speed Optimization**: Code split dynamic pages and load images lazily with custom referrer policies.`,
        });
      }
    } catch (error: any) {
      console.error("Gemini route error:", error);
      return res
        .status(500)
        .json({
          error: error.message || "An error occurred with the Gemini system.",
        });
    }
  });

  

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
        res.json({ image: `data:${imgPart.mime_type || 'image/png'};base64,${imgPart.data}` });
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
        res.json({ video: `data:${videoPart.mime_type || 'video/mp4'};base64,${videoPart.data}` });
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
        res.json({ audio: `data:${mimeType};base64,${audioBase64}` });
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

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  
  const server = app.listen(PORT, "0.0.0.0", () => {
    console.log(`Express Dev Server running on port ${PORT}`);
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

}

startServer();
