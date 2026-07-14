const fs = require('fs');

const code = `import React, { useState, useRef, useEffect } from 'react';
import { Bot, Image as ImageIcon, Video, Music, Map, Sparkles, Send, Mic, Play, Loader2, Upload, Square } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

export default function AiPlayground(props: any) {
  const [activeTab, setActiveTab] = useState<'chat' | 'image' | 'video' | 'audio'>('chat');

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 min-h-screen">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-xs font-mono font-bold text-sky-500 uppercase tracking-widest mb-2 flex items-center justify-center gap-1.5">
            <Sparkles className="w-4 h-4 text-sky-400" />
            <span>Lathenex Unified AI Showcase</span>
          </div>
          <h2 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 sm:text-4xl uppercase">
            Multi-Modal Operations
          </h2>
          <p className="text-slate-500 text-sm mt-3 max-w-2xl mx-auto">
            Experience the full suite of our customized AI capabilities, from real-time logical reasoning to cinematic video synthesis, powered by the Gemini architecture.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-3 space-y-2">
            <TabButton active={activeTab === 'chat'} onClick={() => setActiveTab('chat')} icon={<Bot />} label="Conversational Engine" desc="Reasoning & Chat" />
            <TabButton active={activeTab === 'image'} onClick={() => setActiveTab('image')} icon={<ImageIcon />} label="Visual Synthesis" desc="Image Gen & Analysis" />
            <TabButton active={activeTab === 'video'} onClick={() => setActiveTab('video')} icon={<Video />} label="Video Production" desc="Omni-Flash Cinematic" />
            <TabButton active={activeTab === 'audio'} onClick={() => setActiveTab('audio')} icon={<Music />} label="Audio & Speech" desc="Live API & Lyria Music" />
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden min-h-[600px] flex flex-col">
            {activeTab === 'chat' && <ChatModule />}
            {activeTab === 'image' && <ImageModule />}
            {activeTab === 'video' && <VideoModule />}
            {activeTab === 'audio' && <AudioModule />}
          </div>
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon, label, desc }: any) {
  return (
    <button
      onClick={onClick}
      className={\`w-full text-left p-4 rounded-xl transition-all border flex items-start gap-3 \${
        active ? 'bg-sky-50 border-sky-200 shadow-sm' : 'bg-white border-slate-100 hover:border-slate-200 hover:bg-slate-50 text-slate-500'
      }\`}
    >
      <div className={\`mt-0.5 \${active ? 'text-sky-600' : 'text-slate-400'}\`}>
        {React.cloneElement(icon, { className: 'w-5 h-5' })}
      </div>
      <div>
        <div className={\`font-display font-bold text-sm \${active ? 'text-slate-900' : 'text-slate-700'}\`}>{label}</div>
        <div className={\`text-[10px] font-mono uppercase mt-1 \${active ? 'text-sky-600' : 'text-slate-400'}\`}>{desc}</div>
      </div>
    </button>
  );
}

// ---- MODULES ----

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = error => reject(error);
  });
}

function ChatModule() {
  const [messages, setMessages] = useState<{role: string, text: string}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [useGrounding, setUseGrounding] = useState(false);
  const [useThinking, setUseThinking] = useState(false);

  const sendMessage = async (e: any) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const userText = input;
    setMessages(prev => [...prev, { role: 'user', text: userText }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: userText, useGrounding, useThinking })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { role: 'model', text: data.text || data.error || 'No response.' }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: 'Error connecting to server.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-50/50">
      <div className="p-4 border-b border-slate-200 flex flex-wrap gap-4 items-center bg-white justify-between">
        <div className="font-mono text-xs font-bold text-slate-700">Multi-Turn Agent</div>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 text-xs font-mono text-slate-500 cursor-pointer">
            <input type="checkbox" checked={useGrounding} onChange={e => setUseGrounding(e.target.checked)} className="rounded border-slate-300 text-sky-500 focus:ring-sky-500" />
            Google Search Grounding
          </label>
          <label className="flex items-center gap-2 text-xs font-mono text-slate-500 cursor-pointer">
            <input type="checkbox" checked={useThinking} onChange={e => setUseThinking(e.target.checked)} className="rounded border-slate-300 text-sky-500 focus:ring-sky-500" />
            High Thinking Mode
          </label>
        </div>
      </div>
      
      <div className="flex-1 p-6 overflow-y-auto space-y-6">
        {messages.length === 0 && (
          <div className="text-center text-slate-400 mt-12 font-mono text-xs">
            Initiate query to begin intelligence link.
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={\`flex \${m.role === 'user' ? 'justify-end' : 'justify-start'}\`}>
            <div className={\`max-w-[80%] rounded-2xl p-4 text-sm \${m.role === 'user' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 shadow-sm text-slate-800'}\`}>
              <div className="prose prose-sm max-w-none">
                <ReactMarkdown>{m.text}</ReactMarkdown>
              </div>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-white border border-slate-200 shadow-sm p-4 rounded-2xl flex items-center gap-2">
              <Loader2 className="w-4 h-4 text-sky-500 animate-spin" />
              <span className="text-xs font-mono text-slate-500">Synthesizing...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-white border-t border-slate-200">
        <form onSubmit={sendMessage} className="relative flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type your strategic query..."
            className="flex-1 bg-slate-50 border border-slate-200 rounded-xl py-3 pl-4 pr-4 text-sm focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
          />
          <button type="submit" disabled={loading} className="p-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 disabled:opacity-50 transition-colors">
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

function ImageModule() {
  const [prompt, setPrompt] = useState('');
  const [ratio, setRatio] = useState('16:9');
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [mode, setMode] = useState<'generate' | 'edit' | 'analyze'>('generate');
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState('');
  
  const handleFile = async (e: any) => {
    const file = e.target.files[0];
    if (file) {
      const b64 = await fileToBase64(file);
      setReferenceImage(b64);
    }
  };

  const execute = async (e: any) => {
    e.preventDefault();
    if (!prompt && mode !== 'analyze') return;
    setLoading(true);
    setAnalysisResult('');
    
    try {
      if (mode === 'analyze' && referenceImage) {
        const res = await fetch('/api/gemini/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'image', fileBase64: referenceImage, prompt })
        });
        const data = await res.json();
        setAnalysisResult(data.text);
      } else {
        const res = await fetch('/api/gemini/image', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt, aspectRatio: ratio, referenceImage: mode === 'edit' ? referenceImage : null, mode })
        });
        const data = await res.json();
        if (data.image) setImageUrl(data.image);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 h-full flex flex-col">
      <div className="mb-6 flex justify-between items-center border-b border-slate-200 pb-4">
        <div className="flex gap-4">
          <button onClick={() => setMode('generate')} className={\`text-xs font-mono font-bold uppercase \${mode === 'generate' ? 'text-sky-600 border-b border-sky-600' : 'text-slate-400'}\`}>Generate</button>
          <button onClick={() => setMode('edit')} className={\`text-xs font-mono font-bold uppercase \${mode === 'edit' ? 'text-sky-600 border-b border-sky-600' : 'text-slate-400'}\`}>Edit</button>
          <button onClick={() => setMode('analyze')} className={\`text-xs font-mono font-bold uppercase \${mode === 'analyze' ? 'text-sky-600 border-b border-sky-600' : 'text-slate-400'}\`}>Analyze</button>
        </div>
        
        {mode === 'generate' && (
          <select value={ratio} onChange={e => setRatio(e.target.value)} className="text-xs font-mono border border-slate-200 rounded-lg text-slate-700 bg-slate-50 py-1.5 pl-3 pr-8 focus:ring-sky-500">
            <option value="1:1">1:1 Square</option>
            <option value="16:9">16:9 Landscape</option>
            <option value="9:16">9:16 Portrait</option>
            <option value="4:3">4:3 Standard</option>
          </select>
        )}
      </div>
      
      <div className="flex-1 bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 flex items-center justify-center overflow-hidden mb-6 relative">
        {mode === 'analyze' && analysisResult ? (
          <div className="p-6 h-full w-full overflow-y-auto bg-white prose prose-sm max-w-none text-sm text-slate-800">
             <ReactMarkdown>{analysisResult}</ReactMarkdown>
          </div>
        ) : imageUrl && mode !== 'analyze' ? (
          <img src={imageUrl} alt="Generated" className="object-contain w-full h-full" />
        ) : loading ? (
          <div className="flex flex-col items-center gap-3 text-sky-600">
            <Loader2 className="w-8 h-8 animate-spin" />
            <span className="text-xs font-mono font-bold uppercase tracking-widest">Rendering Pixels...</span>
          </div>
        ) : referenceImage ? (
          <img src={referenceImage} alt="Reference" className="object-contain w-full h-full opacity-70" />
        ) : (
          <div className="text-center text-slate-400">
            <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <div className="text-xs font-mono uppercase">Awaiting Matrix</div>
          </div>
        )}
      </div>

      <form onSubmit={execute} className="flex flex-col gap-3">
        {(mode === 'edit' || mode === 'analyze') && (
           <label className="flex items-center gap-2 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
              <Upload className="w-4 h-4 text-slate-500" />
              <span className="text-xs font-mono text-slate-600">{referenceImage ? 'Image Loaded' : 'Upload Image'}</span>
              <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
           </label>
        )}
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder={mode === 'analyze' ? "Ask a question about the image (optional)..." : "Describe image to generate or edit..."}
            className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm bg-slate-50 focus:border-sky-500 focus:outline-none"
          />
          <button type="submit" disabled={loading} className="px-6 py-3 bg-slate-900 text-white rounded-xl font-mono text-xs font-bold hover:bg-slate-800 disabled:opacity-50">
            EXECUTE
          </button>
        </div>
      </form>
    </div>
  );
}

function VideoModule() {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const [mode, setMode] = useState<'generate' | 'analyze'>('generate');
  const [analysisResult, setAnalysisResult] = useState('');

  const handleFile = async (e: any) => {
    const file = e.target.files[0];
    if (file) {
      const b64 = await fileToBase64(file);
      setReferenceImage(b64);
    }
  };

  const execute = async (e: any) => {
    e.preventDefault();
    if (!prompt && mode !== 'analyze') return;
    setLoading(true);
    setAnalysisResult('');
    try {
      if (mode === 'analyze') {
        const res = await fetch('/api/gemini/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ type: 'video', fileBase64: referenceImage, prompt })
        });
        const data = await res.json();
        setAnalysisResult(data.text);
      } else {
        const res = await fetch('/api/gemini/video', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt, imageBase64: referenceImage })
        });
        const data = await res.json();
        if (data.video) setVideoUrl(data.video);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 h-full flex flex-col">
       <div className="mb-6 flex justify-between items-center border-b border-slate-200 pb-4">
        <h3 className="font-display font-bold text-lg text-slate-900">Cinematic Video Framework</h3>
        <div className="flex gap-4">
          <button onClick={() => setMode('generate')} className={\`text-xs font-mono font-bold uppercase \${mode === 'generate' ? 'text-cyan-600 border-b border-cyan-600' : 'text-slate-400'}\`}>Generate</button>
          <button onClick={() => setMode('analyze')} className={\`text-xs font-mono font-bold uppercase \${mode === 'analyze' ? 'text-cyan-600 border-b border-cyan-600' : 'text-slate-400'}\`}>Analyze</button>
        </div>
      </div>
      
      <div className="flex-1 bg-slate-950 rounded-xl border border-slate-800 flex items-center justify-center overflow-hidden mb-6 relative group">
         {mode === 'analyze' && analysisResult ? (
          <div className="p-6 h-full w-full overflow-y-auto bg-slate-900 text-slate-300 prose prose-sm prose-invert max-w-none text-sm">
             <ReactMarkdown>{analysisResult}</ReactMarkdown>
          </div>
        ) : videoUrl && mode === 'generate' ? (
          <video src={videoUrl} autoPlay loop controls className="w-full h-full object-cover" />
        ) : loading ? (
          <div className="flex flex-col items-center gap-3 text-cyan-400">
            <Loader2 className="w-8 h-8 animate-spin" />
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-center max-w-xs">Compositing frames across high-dimensional vector space. Please hold...</span>
          </div>
        ) : (
          <div className="text-center text-slate-600">
            <Video className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <div className="text-xs font-mono uppercase">Timeline Empty</div>
          </div>
        )}
      </div>

      <form onSubmit={execute} className="flex flex-col gap-3">
         <label className="flex items-center gap-2 p-3 bg-white border border-slate-200 rounded-xl cursor-pointer hover:bg-slate-50 transition-colors">
            <Upload className="w-4 h-4 text-slate-500" />
            <span className="text-xs font-mono text-slate-600">{referenceImage ? 'Asset Loaded (Img/Vid)' : 'Upload Asset (Image for Animating, Video for Analysis)'}</span>
            <input type="file" accept="image/*,video/*" onChange={handleFile} className="hidden" />
         </label>
        
        <div className="flex gap-2">
          <input
            type="text"
            value={prompt}
            onChange={e => setPrompt(e.target.value)}
            placeholder={mode === 'analyze' ? "What do you see in this video?" : "Describe cinematic scene..."}
            className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm bg-slate-50 focus:border-cyan-500 focus:outline-none"
          />
          <button type="submit" disabled={loading} className="px-6 py-3 bg-cyan-600 text-white rounded-xl font-mono text-xs font-bold hover:bg-cyan-700 disabled:opacity-50">
            {mode === 'analyze' ? 'ANALYZE' : 'PRODUCE'}
          </button>
        </div>
      </form>
    </div>
  );
}

function AudioModule() {
  const [musicPrompt, setMusicPrompt] = useState('');
  const [loadingMusic, setLoadingMusic] = useState(false);
  const [audioUrl, setAudioUrl] = useState('');
  const [isLive, setIsLive] = useState(false);
  const [ws, setWs] = useState<WebSocket | null>(null);

  const generateMusic = async (e: any) => {
    e.preventDefault();
    if (!musicPrompt) return;
    setLoadingMusic(true);
    try {
      const res = await fetch('/api/gemini/music', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: musicPrompt })
      });
      const data = await res.json();
      if (data.audio) setAudioUrl(data.audio);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMusic(false);
    }
  };
  
  const audioCtxRef = useRef<AudioContext | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const toggleLive = async () => {
    if (isLive) {
      if (ws) ws.close();
      if (processorRef.current) processorRef.current.disconnect();
      if (audioCtxRef.current) audioCtxRef.current.close();
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
      setIsLive(false);
      setWs(null);
      return;
    }

    try {
      // Connect WS
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const socket = new WebSocket(\`\${protocol}//\${window.location.host}/api/live\`);
      setWs(socket);

      // Start audio
      const inputAudioCtx = new window.AudioContext({ sampleRate: 16000 });
      const outputAudioCtx = new window.AudioContext({ sampleRate: 24000 });
      audioCtxRef.current = inputAudioCtx;

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      
      const source = inputAudioCtx.createMediaStreamSource(stream);
      const processor = inputAudioCtx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;
      
      source.connect(processor);
      processor.connect(inputAudioCtx.destination);

      function pcmToBase64(pcmData: Float32Array) {
        const arr = new Int16Array(pcmData.length);
        for (let i = 0; i < pcmData.length; i++) {
          arr[i] = Math.max(-1, Math.min(1, pcmData[i])) * 0x7fff;
        }
        let binary = '';
        const bytes = new Uint8Array(arr.buffer);
        for (let i = 0; i < bytes.byteLength; i++) {
          binary += String.fromCharCode(bytes[i]);
        }
        return window.btoa(binary);
      }

      processor.onaudioprocess = (e) => {
        if (socket.readyState === WebSocket.OPEN) {
          const base64 = pcmToBase64(e.inputBuffer.getChannelData(0));
          socket.send(JSON.stringify({ audio: base64 }));
        }
      };

      let nextStartTime = outputAudioCtx.currentTime;

      socket.onmessage = async (event) => {
        const msg = JSON.parse(event.data);
        if (msg.audio) {
          const audioBuffer = Uint8Array.from(atob(msg.audio), c => c.charCodeAt(0));
          // decode is complex for raw PCM via context in simple scripts, we assume simple playback
          try {
             // Basic fallback for playing base64 pcm 16k mono
             const pcmFloat = new Float32Array(new Int16Array(audioBuffer.buffer).map(n => n / 32768));
             const buf = outputAudioCtx.createBuffer(1, pcmFloat.length, 24000);
             buf.getChannelData(0).set(pcmFloat);
             const sourceNode = outputAudioCtx.createBufferSource();
             sourceNode.buffer = buf;
             sourceNode.connect(outputAudioCtx.destination);
             
             if (nextStartTime < outputAudioCtx.currentTime) {
               nextStartTime = outputAudioCtx.currentTime;
             }
             sourceNode.start(nextStartTime);
             nextStartTime += buf.duration;
          } catch(e) { console.error("Audio playback error", e); }
        }
        if (msg.interrupted) {
           nextStartTime = outputAudioCtx.currentTime;
        }
      };

      socket.onclose = () => setIsLive(false);
      setIsLive(true);
    } catch (err) {
      console.error("Live API init failed", err);
      setIsLive(false);
    }
  };

  useEffect(() => {
    return () => {
      if (ws) ws.close();
      if (processorRef.current) processorRef.current.disconnect();
      if (audioCtxRef.current) audioCtxRef.current.close();
      if (streamRef.current) streamRef.current.getTracks().forEach(t => t.stop());
    };
  }, [ws]);

  return (
    <div className="p-6 h-full flex flex-col space-y-8">
      {/* Music Section */}
      <div>
        <div className="mb-4 border-b border-slate-200 pb-3">
          <h3 className="font-display font-bold text-lg text-slate-900">Lyria Acoustic Generation</h3>
          <p className="text-xs text-slate-500 mt-1">Generate 30-second studio-quality audio tracks.</p>
        </div>
        
        {audioUrl && (
          <div className="mb-4 p-4 bg-sky-50 rounded-xl border border-sky-100 flex items-center justify-between">
            <span className="text-xs font-mono text-sky-800 font-bold">Generated Track</span>
            <audio src={audioUrl} controls className="h-10" />
          </div>
        )}

        <form onSubmit={generateMusic} className="flex gap-3">
          <input
            type="text"
            value={musicPrompt}
            onChange={e => setMusicPrompt(e.target.value)}
            placeholder="e.g. A fast-paced cyberpunk synthwave track..."
            className="flex-1 border border-slate-200 rounded-xl px-4 py-3 text-sm bg-slate-50 focus:border-indigo-500 focus:outline-none"
          />
          <button type="submit" disabled={loadingMusic} className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-mono text-xs font-bold hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2">
            {loadingMusic ? <Loader2 className="w-4 h-4 animate-spin" /> : <Music className="w-4 h-4" />}
            {loadingMusic ? 'COMPOSING...' : 'COMPOSE'}
          </button>
        </form>
      </div>

      {/* Voice Live API Section */}
      <div className="flex-1 border-t border-slate-200 pt-8">
         <div className="mb-4 flex justify-between items-start">
           <div>
             <h3 className="font-display font-bold text-lg text-slate-900 flex items-center gap-2">
               Live Voice Node <span className="px-2 py-0.5 rounded bg-green-100 text-green-700 text-[10px] font-mono uppercase">Live API</span>
             </h3>
             <p className="text-xs text-slate-500 mt-1">Initialize a low-latency websocket connection to converse directly.</p>
           </div>
        </div>
        
        <div className={\`rounded-2xl p-8 text-center border h-48 flex flex-col items-center justify-center transition-all \${isLive ? 'bg-rose-900/10 border-rose-500/30' : 'bg-slate-900 border-slate-800'}\`}>
           <button onClick={toggleLive} className={\`w-16 h-16 rounded-full flex items-center justify-center transition-all shadow-lg group \${isLive ? 'bg-rose-500 text-white animate-pulse shadow-rose-500/40' : 'bg-slate-800 text-slate-300 hover:bg-rose-500 hover:text-white hover:shadow-rose-500/20'}\`}>
             {isLive ? <Square className="w-6 h-6 fill-current" /> : <Mic className="w-6 h-6 group-hover:scale-110 transition-transform" />}
           </button>
           <div className={\`text-[10px] font-mono uppercase mt-4 tracking-widest \${isLive ? 'text-rose-500' : 'text-slate-500'}\`}>
             {isLive ? 'Link Established // Listening & Streaming' : 'Push to initialize secure socket'}
           </div>
        </div>
      </div>
    </div>
  );
}
`;
fs.writeFileSync('src/components/AiPlayground.tsx', code);
