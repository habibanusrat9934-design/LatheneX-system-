import React, { useState } from 'react';
import { GoogleGenAI } from '@google/genai';
import { 
  Cpu, Rocket, Sparkles, Terminal, ArrowRight, Gauge, 
  Zap, Save, RefreshCw, BarChart, HardDrive, CheckCircle2, AlertCircle
} from 'lucide-react';

interface AiLabProps {
  currentTab: 'ai-solutions' | 'ai-lab';
  setCurrentTab: (tab: 'ai-solutions' | 'ai-lab') => void;
  addNotification: (type: 'success' | 'warning' | 'info' | 'error', title: string, msg: string) => void;
}

export default function AiLab({ currentTab, setCurrentTab, addNotification }: AiLabProps) {
  
  // PAGE 1: SOLUTIONS ROI CALCULATOR STATES
  const [manualCount, setManualCount] = useState(120); // tasks per month
  const [taskDuration, setTaskDuration] = useState(1.5); // hours per task
  const [hourlyOverhead, setHourlyOverhead] = useState(45); // USD per hour
  
  // Math calculations
  const totalHoursWorked = manualCount * taskDuration;
  const standardOverhead = totalHoursWorked * hourlyOverhead;
  const lathenexHours = parseFloat((totalHoursWorked * 0.08).toFixed(1)); // 92% automated!
  const lathenexOverhead = Math.round(lathenexHours * hourlyOverhead + 490); // license fee
  const savedCapital = Math.max(0, standardOverhead - lathenexOverhead);
  const percentSaved = Math.round((savedCapital / (standardOverhead || 1)) * 100);

  // PAGE 2: AI LAB WORKPLACE COMPILER ENGINES
  const [projectPrompt, setProjectPrompt] = useState('');
  const [agentFocus, setAgentFocus] = useState<'latency' | 'accuracy' | 'autonomy'>('autonomy');
  const [responseOutput, setResponseOutput] = useState('');
  const [isCompiling, setIsCompiling] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const loaderThoughts = [
    'Initializing secure, isolated sandboxed session context...',
    'Interpreting semantic wireframe coordinate requirements...',
    'Synthesizing optimal multi-threaded vector ledger pipelines...',
    'Validating responsive glassmorphic layout assets...',
    'Compiling premium high-contrast component styling cascades...'
  ];

  const handleDecompilePrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectPrompt.trim()) {
      addNotification('warning', 'Empty Brief Input', 'Please state your software, website, or automation concept.');
      return;
    }

    setIsCompiling(true);
    setResponseOutput('');
    setLoadingStep(0);
    addNotification('info', 'Compiling Concept', 'Passing prompts to the Server Agent Core...');

    // Loading thoughts cyclic simulation
    const timer = setInterval(() => {
      setLoadingStep(prev => (prev + 1) % loaderThoughts.length);
    }, 1800);

    try {
      const res = await fetch('/api/gemini/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Target Agent Focus: ${agentFocus}. User proposed concept details: ${projectPrompt}`,
          context: `AI Innovation Lab Platform Concept compiler for: ${projectPrompt}`
        })
      });

      const data = await res.json();
      clearInterval(timer);

      if (res.ok && data.text) {
        setResponseOutput(data.text);
        addNotification('success', 'Decompile Complete', 'Premium system architecture generated.');
      } else {
        throw new Error(data.error || 'Server responded with error status.');
      }
    } catch (err: any) {
      clearInterval(timer);
      console.error(err);
      addNotification('error', 'Compiler Exception', 'The remote server endpoint experienced structural difficulties.');
      setResponseOutput(`### System Exception\n\n- **Error classification**: REMOTE_RESTORATION_ERROR\n- **Subtext**: Secure key lookup or websocket transport failed.\n\n--- \n\n**Strategic Recommendation Backup Framework:**\nBased on your proposed concept \`"${projectPrompt}"\` optimizing with focus on \`"${agentFocus}"\`, we recommend establishing an asynchronous React 19 micro-frontend module using Tailwind v4 for sub-millisecond drawing times. Set local structures to persist into indexDB matrices.`);
    } finally {
      setIsCompiling(false);
    }
  };

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 min-h-screen text-slate-800">
      <div className="max-w-5xl mx-auto">
        
        {/* UPPER SUITE MENU */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex p-1 bg-slate-200/60 backdrop-blur rounded-2xl border border-slate-300/40">
            <button
              onClick={() => setCurrentTab('ai-solutions')}
              className={`px-6 py-2.5 rounded-xl font-mono text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                currentTab === 'ai-solutions'
                  ? 'bg-sky-500 text-white shadow'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>AI SOLUTIONS ENGINE</span>
            </button>
            <button
              onClick={() => setCurrentTab('ai-lab')}
              className={`px-6 py-2.5 rounded-xl font-mono text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                currentTab === 'ai-lab'
                  ? 'bg-sky-500 text-white shadow'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>AI INNOVATION LAB</span>
            </button>
          </div>
        </div>

        {/* -------------------- SUITE 1: AI ENTERPRISE SOLUTIONS -------------------- */}
        {currentTab === 'ai-solutions' && (
          <div className="space-y-12">
            
            {/* Headline Header */}
            <div className="text-center max-w-xl mx-auto">
              <div className="text-xs font-mono font-bold text-sky-500 uppercase tracking-widest mb-2 flex items-center justify-center gap-1.5">
                <Gauge className="w-4 h-4 text-sky-400" />
                <span>Autonomous Agent Orchestration Suite</span>
              </div>
              <h2 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 sm:text-4xl uppercase">
                Industrial Automation Systems
              </h2>
              <p className="text-slate-500 text-xs mt-3 leading-relaxed">
                We design fully automated systems, removing manual, high-overhead data transfers with self-correcting neural agents. Use our tool to calculate direct savings.
              </p>
            </div>

            {/* Interactive Calculator Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Sliders Control Board */}
              <div className="lg:col-span-5 p-6 rounded-2xl glass-panel border-sky-100/60 shadow-md space-y-6 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-900 flex items-center gap-2 border-b pb-3 mb-5 border-slate-200">
                    <Zap className="text-sky-500 w-4 h-4 animate-pulse" />
                    <span>Cost Matrix Configuration</span>
                  </h4>

                  {/* Slider 1 */}
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-slate-600 uppercase">Monthly Manual tasks</span>
                      <span className="text-sky-600 font-bold">{manualCount} Transactions</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="1000" 
                      step="10"
                      value={manualCount}
                      onChange={e => setManualCount(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-250 rounded-lg appearance-none cursor-pointer accent-sky-500"
                    />
                    <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                      <span>10 tasks</span>
                      <span>1k tasks</span>
                    </div>
                  </div>

                  {/* Slider 2 */}
                  <div className="space-y-2 mb-6">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-slate-600 uppercase">Task Duration Target</span>
                      <span className="text-sky-600 font-bold">{taskDuration} Hours</span>
                    </div>
                    <input 
                      type="range" 
                      min="0.5" 
                      max="8" 
                      step="0.5"
                      value={taskDuration}
                      onChange={e => setTaskDuration(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-250 rounded-lg appearance-none cursor-pointer accent-sky-500"
                    />
                    <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                      <span>30 min</span>
                      <span>8 hrs</span>
                    </div>
                  </div>

                  {/* Slider 3 */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-slate-600 uppercase">Staff Rate Overhead</span>
                      <span className="text-sky-600 font-bold">${hourlyOverhead}/Hour</span>
                    </div>
                    <input 
                      type="range" 
                      min="15" 
                      max="150" 
                      step="5"
                      value={hourlyOverhead}
                      onChange={e => setHourlyOverhead(Number(e.target.value))}
                      className="w-full h-1.5 bg-slate-250 rounded-lg appearance-none cursor-pointer accent-sky-500"
                    />
                    <div className="flex justify-between text-[9px] text-slate-400 font-mono">
                      <span>$15/hr</span>
                      <span>$150/hr</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-sky-500/5 rounded-xl border border-sky-200/30 text-[10px] text-sky-700 leading-relaxed font-sans">
                  *License costs based on our standard multi-agent background mesh runtime fee of $490/mo, operating with sub-millisecond API checks.
                </div>
              </div>

              {/* Display savings charts */}
              <div className="lg:col-span-7 p-6 rounded-2xl bg-slate-900 text-slate-100 flex flex-col justify-between shadow-lg relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-sky-500/10 rounded-full blur-3xl pointer-events-none group-hover:scale-125 transition-transform duration-700"></div>
                
                <div>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-6">
                    <h4 className="font-mono text-xs text-sky-400 uppercase font-semibold">Automation Savings Audit</h4>
                    <span className="text-[10px] font-mono bg-green-500/20 text-green-400 px-2 py-0.5 rounded">92% Hours Recovered</span>
                  </div>

                  {/* Metric Breakdown Compare */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    <div>
                      <div className="text-[10px] font-mono text-slate-400 uppercase">Standard manual overhead</div>
                      <div className="text-2xl sm:text-3xl font-bold font-mono text-slate-300 mt-1">
                        ${standardOverhead.toLocaleString()}
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 mt-0.5">{totalHoursWorked} hrs manual labor</div>
                    </div>
                    <div>
                      <div className="text-[10px] font-mono text-sky-400 uppercase">Lathenex Autonomous suite</div>
                      <div className="text-2xl sm:text-3xl font-bold font-mono text-cyan-400 mt-1">
                        ${lathenexOverhead.toLocaleString()}
                      </div>
                      <div className="text-[10px] font-mono text-slate-400 mt-0.5">{lathenexHours} total agent supervision hrs</div>
                    </div>
                  </div>

                  {/* Saved metric visualization */}
                  <div className="mb-6 p-4 rounded-xl bg-slate-950/60 border border-slate-800">
                    <div className="text-xs font-mono text-slate-400 uppercase">Projected Net Monthly Savings</div>
                    <div className="text-4xl font-display font-extrabold text-white tracking-tight mt-1">
                      ${savedCapital.toLocaleString()}/mo
                    </div>
                  </div>

                  {/* Progress Line */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono">
                      <span className="text-slate-400">Monthly Operating Budget Saved</span>
                      <span className="text-green-400 font-bold">{percentSaved}% Saved</span>
                    </div>
                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-sky-400 to-green-400 rounded-full transition-all duration-300"
                        style={{ width: `${percentSaved}%` }}
                      ></div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between text-[10px] font-mono text-slate-500 pt-4 border-t border-slate-800">
                  <span>DEPLOYED NODES // FRANKFURT CORR</span>
                  <span>OPTIMIZATION LEVEL: TITAN // 120HZ</span>
                </div>
              </div>
            </div>

            {/* Custom AI Products List Showcase */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center text-sky-600">
                  <Cpu className="w-4 h-4" />
                </div>
                <h4 className="font-display font-extrabold text-sm text-slate-950">Lathenex AgentMesh</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Decentralized multi-agent orchestrator connecting ERP and CRM hubs together without manual middleware lag.
                </p>
                <span className="text-[10px] font-mono text-slate-400 uppercase mt-auto font-bold">Latency under 0.05ms</span>
              </div>

              <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center text-sky-600">
                  <Gauge className="w-4 h-4" />
                </div>
                <h4 className="font-display font-extrabold text-sm text-slate-950">NeuralLayout v2</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Deep generative wireframe compiling framework that produces responsive Tailwind v4 styles directly on browser threads.
                </p>
                <span className="text-[10px] font-mono text-slate-400 uppercase mt-auto font-bold">GPU Accelerated Shader</span>
              </div>

              <div className="p-5 rounded-xl bg-white border border-slate-200 shadow-sm flex flex-col gap-3">
                <div className="w-8 h-8 rounded-lg bg-sky-100 flex items-center justify-center text-sky-600">
                  <HardDrive className="w-4 h-4" />
                </div>
                <h4 className="font-display font-extrabold text-sm text-slate-950">Immutable Ledger Node</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans">
                  Secured, cryptographically signed event store ensuring total integrity and decentralized tracking for multi-party operations.
                </p>
                <span className="text-[10px] font-mono text-slate-400 uppercase mt-auto font-bold">100% Audit compliant</span>
              </div>
            </div>
          </div>
        )}

        {/* -------------------- SUITE 2: AI INNOVATION LAB (GEMINI COMPILER) -------------------- */}
        {currentTab === 'ai-lab' && (
          <div className="space-y-12">
            
            {/* Header subhead */}
            <div className="text-center max-w-xl mx-auto">
              <div className="text-xs font-mono font-bold text-sky-500 uppercase tracking-widest mb-2 flex items-center justify-center gap-1.5">
                <Terminal className="w-4 h-4 text-sky-400" />
                <span>REAL-TIME CO-CRAFT EXPERIMENTAL MODULE</span>
              </div>
              <h2 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 sm:text-4xl uppercase">
                AI Skunkworks Concept Lab
              </h2>
              <p className="text-slate-500 text-xs mt-3 leading-relaxed">
                Connect directly with the senior engineering agent, powered by the secure server-side <span className="font-mono text-sky-600">Gemini 3.5 Flash Model</span>, and decompile your digital ideas into clean, architectural blueprints.
              </p>
            </div>

            {/* Sandbox input form & terminal display */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Form */}
              <form onSubmit={handleDecompilePrompt} className="lg:col-span-5 p-6 rounded-2xl bg-white border border-slate-200 shadow-md space-y-5 flex flex-col justify-between">
                <div>
                  <h4 className="font-display font-bold text-sm text-slate-950 flex items-center gap-2 border-b pb-3 mb-5">
                    <Sparkles className="text-sky-500 w-4 h-4 animate-spin" />
                    <span>Architectural parameters</span>
                  </h4>

                  <div className="space-y-1.5 mb-4">
                    <label className="text-[10px] font-mono uppercase text-slate-400">Describe Your Website or System Concept</label>
                    <textarea 
                      placeholder="e.g. A fast decentralized bank with visual 3D glass dashboard and strict user permission nodes..."
                      value={projectPrompt}
                      onChange={e => setProjectPrompt(e.target.value)}
                      rows={5}
                      className="w-full text-xs font-sans p-3 border border-slate-200 rounded-xl outline-none focus:border-sky-450 bg-slate-50/50 resize-none text-slate-800"
                    />
                  </div>

                  {/* Option inputs */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono uppercase text-slate-400">Compile Metric Focus</label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => setAgentFocus('latency')}
                        className={`py-2 rounded-lg text-[10px] font-mono font-bold border transition-colors cursor-pointer ${
                          agentFocus === 'latency'
                            ? 'bg-sky-500/10 border-sky-400 text-sky-600'
                            : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        ⚡ Latency Floor
                      </button>
                      <button
                        type="button"
                        onClick={() => setAgentFocus('autonomy')}
                        className={`py-2 rounded-lg text-[10px] font-mono font-bold border transition-colors cursor-pointer ${
                          agentFocus === 'autonomy'
                            ? 'bg-sky-500/10 border-sky-400 text-sky-600'
                            : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        🤖 Autonomous
                      </button>
                      <button
                        type="button"
                        onClick={() => setAgentFocus('accuracy')}
                        className={`py-2 rounded-lg text-[10px] font-mono font-bold border transition-colors cursor-pointer ${
                          agentFocus === 'accuracy'
                            ? 'bg-sky-500/10 border-sky-400 text-sky-600'
                            : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                        }`}
                      >
                        🛡️ Ledger Audit
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isCompiling}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-950 text-white font-mono text-xs font-bold rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {isCompiling ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-cyan-300" />
                      <span>COMPILING STRUCT ARCHITECTURE...</span>
                    </>
                  ) : (
                    <>
                      <Terminal className="w-4 h-4 text-cyan-300" />
                      <span>DECOMPILE CONCEPT BRIEF</span>
                    </>
                  )}
                </button>
              </form>

              {/* Right Terminal Output */}
              <div className="lg:col-span-7 bg-slate-950 text-slate-200 rounded-2xl shadow-lg border border-slate-800 p-5 font-mono text-xs leading-relaxed flex flex-col justify-between min-h-[380px]">
                
                {/* Terminal Header */}
                <div className="flex items-center justify-between border-b border-slate-900 pb-3 mb-4">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 inline-block"></span>
                    <span className="text-[10px] text-slate-500 ml-2">lathenex@compiler_node: ~</span>
                  </div>
                  <span className="text-[8px] bg-sky-500/10 text-sky-400 border border-sky-400/20 py-0.5 px-2 rounded">GEMINI INDUSTRIAL BETA</span>
                </div>

                {/* Main terminal viewport */}
                <div className="flex-1 overflow-y-auto max-h-[300px] space-y-4 pr-1">
                  {isCompiling ? (
                    <div className="h-full flex flex-col items-center justify-center py-12 text-center text-slate-400 space-y-4">
                      <RefreshCw className="w-10 h-10 animate-spin text-sky-400" />
                      <div className="space-y-1.5">
                        <div className="font-mono text-xs text-sky-400 font-bold animate-pulse">TRANSPILING...</div>
                        <div className="text-[10px] text-slate-500 max-w-sm font-sans">
                          {loaderThoughts[loadingStep]}
                        </div>
                      </div>
                    </div>
                  ) : responseOutput ? (
                    <div className="whitespace-pre-wrap font-sans text-xs sm:text-sm text-slate-300 leading-relaxed max-w-none prose prose-invert">
                      {responseOutput}
                    </div>
                  ) : (
                    <div className="py-16 text-center text-slate-500">
                      <Cpu className="w-12 h-12 text-slate-700 mx-auto mb-3" />
                      <p>CONSTELLATION ENGINE SHUTDOWN // TERMINAL READY</p>
                      <p className="text-[10px] text-slate-600 mt-1 max-w-xs mx-auto">
                        Input your software request in the parameter module to evaluate technical stack frameworks, database guidelines, and draw cycle projections.
                      </p>
                    </div>
                  )}
                </div>

                {/* Footer status line */}
                <div className="border-t border-slate-900 pt-3 mt-4 text-[9px] text-slate-600 flex justify-between items-center">
                  <span>LOG: CONSOLE_ACCELERATION_STABLE</span>
                  <span>BUFFER: 4096 BYTES</span>
                </div>

              </div>
            </div>
            
          </div>
        )}

      </div>
    </div>
  );
}
