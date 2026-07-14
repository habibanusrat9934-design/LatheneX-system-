import React, { useState, useEffect } from 'react';
import { Project, JobApplication, ClientInquiry, BlogPost, Review, TeamMember } from '../types';
import { INITIAL_TEAM } from '../data';
import { 
  BarChart3, Users, Briefcase, FileText, Send, Bell, 
  Trash2, Plus, Sparkles, CheckCircle2, ShieldAlert, 
  CircleDot, Moon, Sun, TrendingUp, Info
} from 'lucide-react';

interface AdminDashboardProps {
  applications: JobApplication[];
  setApplications: React.Dispatch<React.SetStateAction<JobApplication[]>>;
  inquiries: ClientInquiry[];
  setInquiries: React.Dispatch<React.SetStateAction<ClientInquiry[]>>;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  blogs: BlogPost[];
  setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>>;
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
  addNotification: (type: 'success' | 'warning' | 'info' | 'error', title: string, msg: string) => void;
}

const QUICK_REPLY_TEMPLATES = [
  { id: '1', label: 'Schedule Discovery Call', body: 'Hello {name},\n\nThank you for your inquiry regarding {company}. We would love to schedule a brief discovery call to discuss your objectives. Please let us know your availability.\n\nBest,\nLathenex Team' },
  { id: '2', label: 'Send Portfolio & Pricing', body: 'Hi {name},\n\nThanks for reaching out! Based on your budget of {budget}, we have attached some relevant case studies and an initial pricing guide for your review. We will follow up shortly.\n\nRegards,\nLathenex' },
  { id: '3', label: 'Acknowledge Receipt', body: 'Dear {name},\n\nWe have received your project brief for {company}. Our technical team is reviewing the details, and one of our directors will reach out within 24 hours.\n\nBest,\nLathenex' },
];

export default function AdminDashboard({
  applications, setApplications,
  inquiries, setInquiries,
  projects, setProjects,
  blogs, setBlogs,
  reviews, setReviews,
  addNotification
}: AdminDashboardProps) {
  
  // Dashboard Sub-tabs
  const [subTab, setSubTab] = useState<'overview' | 'projects' | 'applications' | 'inquiries' | 'blogs' | 'reviews'>('overview');
  const [darkMode, setDarkMode] = useState(true);
  const [liveStreamRate, setLiveStreamRate] = useState(62.4);
  const [isSimulating, setIsSimulating] = useState(false);
  const [replyingToInquiry, setReplyingToInquiry] = useState<string | null>(null);
  const [selectedReplyTemplate, setSelectedReplyTemplate] = useState('');

  // Growth statistics states
  const [simulatedMetrics, setSimulatedMetrics] = useState({
    activeUsers: 8421,
    latencyMs: 14.2,
    threatAlerts: 0,
    hourlyRevenue: 284
  });

  // Client Simulation Loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulating) {
      interval = setInterval(() => {
        setSimulatedMetrics(prev => ({
          activeUsers: Math.floor(prev.activeUsers + (Math.random() - 0.45) * 15),
          latencyMs: parseFloat((prev.latencyMs + (Math.random() - 0.5) * 0.4).toFixed(1)),
          threatAlerts: Math.random() > 0.95 ? 1 : prev.threatAlerts,
          hourlyRevenue: Math.floor(prev.hourlyRevenue + (Math.random() - 0.4) * 8)
        }));
        setLiveStreamRate(parseFloat((Math.random() * 80 + 30).toFixed(1)));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  // Handle Quick simulations
  const handleIntrusionAlert = () => {
    setSimulatedMetrics(prev => ({ ...prev, threatAlerts: prev.threatAlerts + 1 }));
    addNotification('error', 'Threat Detected', 'Anomalous load detected in Frankfurt Core Cluster v4 Node.');
  };

  const handleBackupComplete = () => {
    addNotification('success', 'Sync Successful', 'Immutable decentralized ledger states successfully snapshotted.');
  };

  // State for adding new project
  const [newProj, setNewProj] = useState({
    title: '', category: '', description: '', beforeState: '', afterState: '', metric: '', image: '', technologies: ''
  });

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProj.title || !newProj.description) {
      addNotification('warning', 'Field Checklist incomplete', 'Title and description are required.');
      return;
    }
    const newRecord: Project = {
      id: `proj-${Date.now()}`,
      title: newProj.title,
      category: newProj.category || 'Specialized Integration',
      description: newProj.description,
      beforeState: newProj.beforeState || 'Redundant pipelines.',
      afterState: newProj.afterState || 'Autonomous performance improvement.',
      metric: newProj.metric || 'Performance Lifted',
      image: newProj.image || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
      technologies: newProj.technologies ? newProj.technologies.split(',').map(t => t.trim()) : ['React 19', 'Tailwind v4']
    };
    setProjects(prev => [newRecord, ...prev]);
    setNewProj({ title: '', category: '', description: '', beforeState: '', afterState: '', metric: '', image: '', technologies: '' });
    addNotification('success', 'Project Published', `Published case study: ${newRecord.title}`);
  };

  // State for adding new blog
  const [newBlog, setNewBlog] = useState({ title: '', excerpt: '', content: '', category: '' });
  
  const handleAddBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlog.title || !newBlog.content) {
      addNotification('warning', 'Field Checklist incomplete', 'Title and Content are mandatory.');
      return;
    }
    const newRecord: BlogPost = {
      id: `blog-${Date.now()}`,
      title: newBlog.title,
      excerpt: newBlog.excerpt || 'Autonomous research briefing published of recent industry shifts.',
      content: newBlog.content,
      category: newBlog.category || 'Tech Stack',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      readTime: '4 min read',
      author: 'Anas Shaikh',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80',
      likes: 0
    };
    setBlogs([...blogs, newRecord]);
    setNewBlog({ title: '', excerpt: '', content: '', category: '' });
    addNotification('success', 'Insight Published', `Insight published: ${newRecord.title}`);
  };

  // Career Application modifiers
  const handleAppStatus = (id: string, newStatus: 'Pending' | 'Reviewing' | 'Accepted' | 'Rejected') => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status: newStatus } : a));
    addNotification('info', 'Applicant Status Synced', `Status updated to ${newStatus}`);
  };

  // Inquiry Modifiers
  const handleInquiryStatus = (id: string, newStatus: 'Unread' | 'Replied' | 'Archived') => {
    setInquiries(prev => prev.map(i => i.id === id ? { ...i, status: newStatus } : i));
    addNotification('success', 'Inquiry Updated', `Inquiry status changed to ${newStatus}`);
  };

  const handleDeleteInquiry = (id: string) => {
    setInquiries(prev => prev.filter(i => i.id !== id));
    addNotification('info', 'Inquiry Removed', 'Message purged from dashboard logs.');
  };

  // Active styles based on Dark Mode toggle
  const panelStyle = darkMode ? 'glass-panel-dark text-slate-100' : 'glass-panel text-slate-800';

  return (
    <div className={`py-24 px-4 sm:px-6 lg:px-8 min-h-screen transition-colors duration-500 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-800'
    }`}>
      <div className="max-w-7xl mx-auto mt-4">
        
        {/* Dashboard Title Panel */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-sky-500/10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="h-2.5 w-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
              <span className="font-mono text-xs text-sky-400 uppercase tracking-widest">Global Operations Telemetry</span>
            </div>
            <h1 className="text-3xl font-display font-extrabold tracking-tight uppercase">
              Lathenex Admin Console
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2 mt-4 md:mt-0">
            {/* Live stream trigger */}
            <button
              onClick={() => {
                setIsSimulating(!isSimulating);
                addNotification('info', 'Simulator Engine Toggle', isSimulating ? 'Terminated dynamic load telemetry.' : 'Activated real-time ingest simulation.');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold flex items-center gap-1.5 border transition-all ${
                isSimulating 
                  ? 'bg-sky-500/20 text-sky-400 border-sky-400' 
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
              }`}
            >
              <CircleDot className={`w-3.5 h-3.5 ${isSimulating ? 'animate-ping' : ''}`} />
              <span>{isSimulating ? 'DASHBOARD STREAMING' : 'OFFLINE MODE'}</span>
            </button>

            {/* Simulated Action Triggers */}
            <button
              onClick={handleIntrusionAlert}
              className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500/20 transition-all"
            >
              Simulate Intrusion
            </button>
            <button
              onClick={handleBackupComplete}
              className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-800 text-slate-300 border border-slate-700 hover:bg-slate-700 transition-all"
            >
              Ledger Backup
            </button>

            {/* Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-1.5 rounded-lg bg-sky-500/10 border border-sky-500/20 text-sky-400 hover:bg-sky-500/20"
              title="Toggle Telemetry Contrast"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* METRICS ROW */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm`}>
            <div className="text-xs font-mono text-slate-400 uppercase">Interactive Users // Live</div>
            <div className="text-2xl font-bold font-display tracking-tight text-sky-400 mt-1">
              {simulatedMetrics.activeUsers.toLocaleString()}
            </div>
            <div className="text-[10px] text-green-500 font-mono mt-0.5 flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" /> +14.2% Growth Index
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm`}>
            <div className="text-xs font-mono text-slate-400 uppercase">Core Render Latency</div>
            <div className="text-2xl font-bold font-mono tracking-tight text-teal-400 mt-1">
              {simulatedMetrics.latencyMs}ms
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5">
              120Hz dynamic monitor refresh
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm`}>
            <div className="text-xs font-mono text-slate-400 uppercase">Ledger Contracts Ingested</div>
            <div className="text-2xl font-bold font-display tracking-tight text-violet-400 mt-1">
              {inquiries.length + 12} Nodes
            </div>
            <div className="text-[10px] text-violet-400 font-mono mt-0.5">
              {inquiries.filter(i => i.status === 'Unread').length} unread signals waiting
            </div>
          </div>

          <div className={`p-4 rounded-xl border ${darkMode ? 'bg-slate-900/50 border-slate-800' : 'bg-white border-slate-200'} shadow-sm`}>
            <div className="text-xs font-mono text-slate-400 uppercase flex items-center gap-1">
              <span>Security Intrusion Index</span>
              {simulatedMetrics.threatAlerts > 0 && <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping"></span>}
            </div>
            <div className={`text-2xl font-bold font-display tracking-tight mt-1 ${
              simulatedMetrics.threatAlerts > 0 ? 'text-rose-500' : 'text-slate-400'
            }`}>
              {simulatedMetrics.threatAlerts} Critical
            </div>
            <div className="text-[10px] text-slate-400 font-mono mt-0.5">
              Frankfurt Ledger Hub secure
            </div>
          </div>
        </div>

        {/* GRID NAVIGATION TAB BAR */}
        <div className={`p-1.5 rounded-xl border overflow-x-auto gap-1 mb-8 flex text-xs font-mono font-semibold ${
          darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-200/50 border-slate-300'
        }`}>
          <button 
            onClick={() => setSubTab('overview')} 
            className={`px-4 py-2 rounded-lg transition-all ${
              subTab === 'overview' 
                ? 'bg-sky-500 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            SYS OVERVIEW
          </button>
          <button 
            onClick={() => setSubTab('projects')} 
            className={`px-4 py-2 rounded-lg transition-all ${
              subTab === 'projects' 
                ? 'bg-sky-500 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            CASE COMPILER ({projects.length})
          </button>
          <button 
            onClick={() => setSubTab('applications')} 
            className={`px-4 py-2 rounded-lg transition-all relative ${
              subTab === 'applications' 
                ? 'bg-sky-500 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            APPLICATIONS ({applications.filter(a => a.status === 'Pending').length})
            {applications.filter(a => a.status === 'Pending').length > 0 && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full"></span>
            )}
          </button>
          <button 
            onClick={() => setSubTab('inquiries')} 
            className={`px-4 py-2 rounded-lg transition-all relative ${
              subTab === 'inquiries' 
                ? 'bg-sky-500 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            INQUIRY DRIVERS ({inquiries.filter(i => i.status === 'Unread').length})
            {inquiries.filter(i => i.status === 'Unread').length > 0 && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-sky-400 rounded-full animate-pulse"></span>
            )}
          </button>
          <button 
            onClick={() => setSubTab('blogs')} 
            className={`px-4 py-2 rounded-lg transition-all ${
              subTab === 'blogs' 
                ? 'bg-sky-500 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            BLOG MANAGER
          </button>
          <button 
            onClick={() => setSubTab('reviews')} 
            className={`px-4 py-2 rounded-lg transition-all ${
              subTab === 'reviews' 
                ? 'bg-sky-500 text-white shadow-sm' 
                : 'text-slate-400 hover:text-slate-700'
            }`}
          >
            CLIENT MODERATION
          </button>
        </div>

        {/* DYNAMIC SUBTAB SECTIONS */}
        <div className={`p-6 rounded-2xl border ${panelStyle}`}>
          
          {/* 1. OVERVIEW: HEURISTICS AND GRAPHS */}
          {subTab === 'overview' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-display font-bold uppercase">Latency Matrix & Payload Ingestion</h3>
                <span className="font-mono text-[10px] text-sky-400">120s trailing buffer stats</span>
              </div>
              
              {/* Premium Interactive Vector Graph displaying continuous stream rates */}
              <div className="h-44 w-full flex items-end gap-1.5 pt-6 pb-2 border-b border-sky-500/20 px-2 relative">
                {/* Horizontal reference grids */}
                <div className="absolute left-0 bottom-1/4 w-full h-px border-t border-slate-700/20 pointer-events-none"></div>
                <div className="absolute left-0 bottom-2/4 w-full h-px border-t border-slate-700/20 pointer-events-none"></div>
                <div className="absolute left-0 bottom-3/4 w-full h-px border-t border-slate-700/20 pointer-events-none"></div>

                {/* Draw dynamic floating bar segments */}
                {Array.from({ length: 24 }).map((_, idx) => {
                  const amplitude = Math.sin((idx + liveStreamRate) * 0.4) * 35 + Math.random() * 15 + 50;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center group cursor-pointer h-full justify-end">
                      <div 
                        className="w-full bg-gradient-to-t from-sky-500/30 to-sky-400 rounded-t-md relative hover:to-sky-300 hover:from-cyan-400 transition-all duration-300"
                        style={{ height: `${amplitude}%` }}
                      >
                        {/* Interactive tooltip floating window */}
                        <div className="opacity-0 group-hover:opacity-100 absolute bottom-full left-1/2 -translate-x-1/2 bg-slate-900 border border-slate-700 p-2 rounded text-[9px] font-mono text-white z-10 w-24 pointer-events-none transition-all mb-1 shadow-lg">
                          <div>SEC: {idx + 10}m</div>
                          <div className="text-cyan-400 font-bold">LOAD: {amplitude.toFixed(1)}Hz</div>
                        </div>
                      </div>
                      <span className="text-[8px] font-mono font-bold text-slate-400 mt-2">H{idx}</span>
                    </div>
                  );
                })}
              </div>

              {/* Auxiliary Diagnostic statistics */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                <div className="p-4 rounded-xl bg-slate-900/20 border border-slate-800 flex flex-col gap-2">
                  <div className="flex items-center gap-1 text-xs font-mono text-slate-400">
                    <TrendingUp className="w-3.5 h-3.5 text-sky-400" />
                    <span>TRAFFIC FLOW ANALYSIS</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Client-side render cycles fully optimized. Custom frame compression is achieving a 99.8% stability score.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/20 border border-slate-800 flex flex-col gap-2">
                  <div className="flex items-center gap-1 text-xs font-mono text-slate-400">
                    <Users className="w-3.5 h-3.5 text-violet-400" />
                    <span>DASHBOARD STREAM REPLICATOR</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Decentralized ledger sync maintains zero replication bottlenecks. Last sync cycle: <span className="text-violet-400 font-mono">0.02ms ago</span>.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/20 border border-slate-800 flex flex-col gap-2">
                  <div className="flex items-center gap-1 text-xs font-mono text-rose-400">
                    <ShieldAlert className="w-3.5 h-3.5 inline text-rose-400" />
                    <span>MITIGATION MATRIX</span>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    Encrypted cloud document paths fully validated. Multi-zone database security rules evaluated: <span className="text-rose-400 font-mono">PASS (100%)</span>.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 2. PROJECTS: ADD / COMPILE NEW RECORD */}
          {subTab === 'projects' && (
            <div>
              <h3 className="text-lg font-display font-bold mb-4 uppercase">Case Study Pipeline</h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Addition Form */}
                <form onSubmit={handleAddProject} className="lg:col-span-1 p-4 rounded-xl border border-sky-500/10 space-y-3 bg-slate-900/10">
                  <div className="text-xs font-mono text-sky-400 flex items-center gap-1">
                    <Plus className="w-3.5 h-3.5" />
                    <span>APPEND NEW CASE STUDY</span>
                  </div>
                  
                  <div>
                    <label className="text-[10px] font-mono uppercase text-slate-400">Project Title</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Apex Trade Interface"
                      value={newProj.title}
                      onChange={e => setNewProj({ ...newProj, title: e.target.value })}
                      className="w-full text-xs font-sans mt-1 p-2 border border-slate-700 rounded bg-slate-950/40 text-white outline-none focus:border-sky-400"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-slate-400">Category Tag</label>
                    <input 
                      type="text" 
                      placeholder="e.g. AI Automation Systems"
                      value={newProj.category}
                      onChange={e => setNewProj({ ...newProj, category: e.target.value })}
                      className="w-full text-xs font-sans mt-1 p-2 border border-slate-700 rounded bg-slate-950/40 text-white outline-none focus:border-sky-400"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-slate-400">Description Summary</label>
                    <textarea 
                      placeholder="Explain the architectural focus..."
                      rows={3}
                      value={newProj.description}
                      onChange={e => setNewProj({ ...newProj, description: e.target.value })}
                      className="w-full text-xs font-sans mt-1 p-2 border border-slate-700 rounded bg-slate-950/40 text-white outline-none focus:border-sky-400"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-mono uppercase text-slate-400">Before Metric</label>
                      <input 
                        type="text" 
                        placeholder="Lagging frames..."
                        value={newProj.beforeState}
                        onChange={e => setNewProj({ ...newProj, beforeState: e.target.value })}
                        className="w-full text-xs font-sans mt-1 p-2 border border-slate-700 rounded bg-slate-950/40 text-white outline-none focus:border-sky-400"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono uppercase text-slate-400">After Metric</label>
                      <input 
                        type="text" 
                        placeholder="120fps fluid..."
                        value={newProj.afterState}
                        onChange={e => setNewProj({ ...newProj, afterState: e.target.value })}
                        className="w-full text-xs font-sans mt-1 p-2 border border-slate-700 rounded bg-slate-950/40 text-white outline-none focus:border-sky-400"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[10px] font-mono uppercase text-slate-400">Primary Headline Stat</label>
                      <input 
                        type="text" 
                        placeholder="e.g. -78% Latency"
                        value={newProj.metric}
                        onChange={e => setNewProj({ ...newProj, metric: e.target.value })}
                        className="w-full text-xs font-sans mt-1 p-2 border border-slate-700 rounded bg-slate-950/40 text-white outline-none focus:border-sky-400"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono uppercase text-slate-400">Keywords (Comma separated)</label>
                      <input 
                        type="text" 
                        placeholder="React 18, D3, Wasm"
                        value={newProj.technologies}
                        onChange={e => setNewProj({ ...newProj, technologies: e.target.value })}
                        className="w-full text-xs font-sans mt-1 p-2 border border-slate-700 rounded bg-slate-950/40 text-white outline-none focus:border-sky-400"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-2 bg-sky-500 text-white font-mono text-xs font-bold rounded-lg hover:bg-sky-600 transition-colors cursor-pointer flex items-center justify-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>PUBLISH PROJECT NODE</span>
                  </button>
                </form>

                {/* Grid of compiled lists */}
                <div className="lg:col-span-2 space-y-4 max-h-[480px] overflow-y-auto pr-2">
                  <div className="text-xs font-mono text-slate-400 mb-2">Live Registry</div>
                  {projects.map((proj) => (
                    <div key={proj.id} className="p-4 rounded-xl bg-slate-900/20 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-sky-400">{proj.category}</span>
                          <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-400/20">{proj.metric}</span>
                        </div>
                        <h4 className="font-display font-extrabold text-sm">{proj.title}</h4>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{proj.description}</p>
                      </div>
                      <button
                        onClick={() => {
                          setProjects(prev => prev.filter(p => p.id !== proj.id));
                          addNotification('info', 'Project purged', `${proj.title} removed.`);
                        }}
                        className="p-2 rounded bg-rose-500/10 border border-rose-500/10 text-rose-400 hover:bg-rose-500/20 self-start md:self-center transition-colors"
                        title="Delete project"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 3. APPLICATIONS: REVIEW CAREER PATHWAYS */}
          {subTab === 'applications' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-display font-bold uppercase">Applicant Pipeline</h3>
                <span className="font-mono text-[10px] bg-sky-500/10 border border-sky-500/20 text-sky-400 py-1 px-3 rounded-lg">
                  {applications.length} TOTAL CV LOGS
                </span>
              </div>

              {applications.length === 0 ? (
                <div className="py-12 text-center text-slate-400">
                  <Briefcase className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                  <p className="font-mono text-xs">NO CAREER APPLICATIONS RECEIVED YET</p>
                  <p className="text-[10px] text-slate-500 mt-1">Submit an entry through the Careers page to see it instantly compile here.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                  {applications.map((app) => (
                    <div 
                      key={app.id} 
                      className={`p-5 rounded-xl border transition-all ${
                        app.status === 'Accepted' 
                          ? 'border-green-500/30 bg-green-950/5' 
                          : app.status === 'Rejected'
                          ? 'border-slate-800 bg-slate-900/20 text-slate-500'
                          : 'border-slate-800 bg-slate-900/10'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-1">
                            <span className="font-mono text-xs font-bold text-sky-400">{app.jobTitle}</span>
                            <span className="text-[9px] font-mono bg-slate-800 text-slate-300 py-0.5 px-2 rounded">
                              Applied: {app.appliedDate}
                            </span>
                          </div>
                          <h4 className="text-base font-display font-extrabold text-slate-900 dark:text-white">{app.fullName}</h4>
                          <p className="text-xs font-sans text-slate-400 mt-0.5">Email Contact: <span className="font-mono text-sky-400">{app.email}</span></p>
                        </div>

                        {/* Status modifier buttons */}
                        <div className="flex flex-wrap items-center gap-1.5 self-start md:self-center">
                          <button
                            onClick={() => handleAppStatus(app.id, 'Reviewing')}
                            className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold border transition-colors ${
                              app.status === 'Reviewing'
                                ? 'bg-amber-500 border-amber-500 text-white'
                                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                            }`}
                          >
                            Reviewing
                          </button>
                          <button
                            onClick={() => handleAppStatus(app.id, 'Accepted')}
                            className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold border transition-colors ${
                              app.status === 'Accepted'
                                ? 'bg-green-500 border-green-500 text-white'
                                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                            }`}
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => handleAppStatus(app.id, 'Rejected')}
                            className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold border transition-colors ${
                              app.status === 'Rejected'
                                ? 'bg-rose-500 border-rose-500 text-slate-100'
                                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-rose-500/10 hover:text-rose-400'
                            }`}
                          >
                            Reject
                          </button>
                          <button
                            onClick={() => {
                              setApplications(prev => prev.filter(a => a.id !== app.id));
                              addNotification('info', 'Record purged', 'Application CV record cleared.');
                            }}
                            className="p-1.5 rounded bg-rose-500/10 text-rose-400 border border-transparent hover:bg-rose-500/20"
                            title="Delete record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-950/40 rounded-lg border border-slate-800/40 text-xs text-slate-400 leading-relaxed font-sans">
                        <div className="text-[10px] font-mono uppercase text-sky-400/80 mb-1.5">Cover Letter Summary</div>
                        {app.coverLetter}
                        <div className="mt-2.5 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] font-mono">
                          <span>ATTACHED SECURE S3 RESUME: <span className="text-cyan-400 underline">{app.resumeName}</span></span>
                          {app.portfolioUrl && (
                            <span>PORTFOLIO LINK: <a href={app.portfolioUrl} target="_blank" rel="noreferrer" className="text-sky-400 underline">{app.portfolioUrl}</a></span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 4. INQUIRIES: CORE CONTACT MESSAGES */}
          {subTab === 'inquiries' && (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-display font-bold uppercase">Inbound Project Briefs</h3>
                <span className="font-mono text-[10px] text-sky-400">{inquiries.filter(i => i.status === 'Unread').length} UNREAD SIGNALS</span>
              </div>

              {inquiries.length === 0 ? (
                <div className="py-12 text-center text-slate-400">
                  <Send className="w-12 h-12 text-slate-500 mx-auto mb-3" />
                  <p className="font-mono text-xs">NO INBOUND BRIEFS RECORDED</p>
                  <p className="text-[10px] text-slate-500 mt-1">Submit a contact form query in the Footer or Contact page to populate this log.</p>
                </div>
              ) : (
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                  {inquiries.map((inq) => (
                    <div 
                      key={inq.id} 
                      className={`p-5 rounded-xl border ${
                        inq.status === 'Replied'
                          ? 'border-sky-500/20 bg-sky-950/5 text-slate-500'
                          : 'border-slate-800 bg-slate-900/10'
                      }`}
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-3">
                        <div>
                          <div className="flex items-center gap-1.5 mb-1">
                            <span className="font-mono text-[10px] uppercase font-bold text-sky-400">{inq.company}</span>
                            <span className="h-1 w-1 rounded-full bg-slate-600"></span>
                            <span className="text-[10px] font-mono text-slate-400">Budget: <span className="text-cyan-400 font-bold">{inq.budget}</span></span>
                          </div>
                          <h4 className="text-base font-display font-extrabold text-slate-900 dark:text-white">{inq.name}</h4>
                          <span className="text-xs font-mono text-slate-400">Payload email: {inq.email}</span>
                        </div>

                        <div className="flex items-center gap-1.5 self-start md:self-center">
                          {inq.status !== 'Replied' && (
                            <>
                              <button
                                onClick={() => setReplyingToInquiry(replyingToInquiry === inq.id ? null : inq.id)}
                                className="px-2.5 py-1 rounded bg-slate-800 text-sky-400 font-mono text-[10px] font-bold hover:bg-slate-700 transition-colors cursor-pointer border border-sky-500/30"
                              >
                                Quick Reply
                              </button>
                              <button
                                onClick={() => handleInquiryStatus(inq.id, 'Replied')}
                                className="px-2.5 py-1 rounded bg-sky-500 text-white font-mono text-[10px] font-bold hover:bg-sky-600 transition-colors cursor-pointer"
                              >
                                Dispatch Reply
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => handleInquiryStatus(inq.id, 'Archived')}
                            className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 font-mono text-[10px] hover:bg-slate-700 border border-slate-700 transition-colors"
                          >
                            Archive
                          </button>
                          <button
                            onClick={() => handleDeleteInquiry(inq.id)}
                            className="p-1.5 rounded bg-rose-500/10 text-rose-400 border border-transparent hover:bg-rose-500/20"
                            title="Delete Log"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="p-3 rounded bg-slate-950/50 text-xs font-sans text-slate-400 leading-relaxed border border-slate-800/40">
                        <div className="text-[10px] font-mono text-sky-400/80 uppercase mb-1">Client Brief Details</div>
                        {inq.projectBrief}
                        <div className="mt-2 text-right text-[10px] font-mono text-slate-500">Signal Ingested: {inq.date}</div>
                      </div>
                      
                      {/* Quick Reply Form Area */}
                      {replyingToInquiry === inq.id && (
                        <div className="mt-3 p-4 rounded-xl border border-sky-500/30 bg-sky-950/10 animate-in fade-in slide-in-from-top-2">
                          <div className="text-[10px] font-mono text-sky-400 uppercase font-bold mb-2 flex items-center justify-between">
                            <span>Select Template Response</span>
                            <button onClick={() => setReplyingToInquiry(null)} title="Close">
                              <span className="text-slate-400 hover:text-white transition-colors">✕</span>
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-2 mb-3">
                            {QUICK_REPLY_TEMPLATES.map(tpl => (
                              <button
                                key={tpl.id}
                                onClick={() => setSelectedReplyTemplate(tpl.id)}
                                className={`px-2 py-1 text-[9px] font-mono rounded border transition-colors ${selectedReplyTemplate === tpl.id ? 'bg-sky-500 text-white border-sky-600' : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'}`}
                              >
                                {tpl.label}
                              </button>
                            ))}
                          </div>
                          {selectedReplyTemplate && (
                            <div className="space-y-3">
                              <textarea
                                className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-xs text-slate-300 font-sans min-h-[100px] outline-none focus:border-sky-500 transition-colors custom-scrollbar"
                                value={QUICK_REPLY_TEMPLATES.find(t => t.id === selectedReplyTemplate)?.body.replace('{name}', inq.name.split(' ')[0]).replace('{company}', inq.company).replace('{budget}', inq.budget)}
                                readOnly
                              />
                              <div className="flex justify-end">
                                <button
                                  onClick={() => {
                                    handleInquiryStatus(inq.id, 'Replied');
                                    addNotification('success', 'Email Dispatched', `Quick reply sent to ${inq.name}`);
                                    setReplyingToInquiry(null);
                                    setSelectedReplyTemplate('');
                                  }}
                                  className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-sky-500 text-white font-mono text-[10px] font-bold hover:bg-sky-600 transition-colors shadow-sm"
                                >
                                  <Send className="w-3 h-3" />
                                  Send Reply
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 5. BLOGS: UPDATE GLOBAL KNOWLEDGE INSIGHT DETAILS */}
          {subTab === 'blogs' && (
            <div>
              <h3 className="text-lg font-display font-bold mb-4 uppercase">Blog Article Composer</h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Form to append articles */}
                <form onSubmit={handleAddBlog} className="lg:col-span-1 p-4 rounded-xl border border-sky-500/10 space-y-4 bg-slate-900/10">
                  <div className="text-xs font-mono text-sky-400 flex items-center gap-1">
                    <Plus className="w-3.5 h-3.5" />
                    <span>WRITE WORKSPACE INSIGHT</span>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-slate-400">Article Title</label>
                    <input 
                      type="text" 
                      placeholder="Myth of 60fps"
                      value={newBlog.title}
                      onChange={e => setNewBlog({ ...newBlog, title: e.target.value })}
                      className="w-full text-xs font-sans mt-1 p-2 border border-slate-700 rounded bg-slate-950/40 text-white outline-none focus:border-sky-400"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-slate-400">Category Tag</label>
                    <input 
                      type="text" 
                      placeholder="e.g. Interaction Craft"
                      value={newBlog.category}
                      onChange={e => setNewBlog({ ...newBlog, category: e.target.value })}
                      className="w-full text-xs font-sans mt-1 p-2 border border-slate-700 rounded bg-slate-950/40 text-white outline-none focus:border-sky-400"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-slate-400">Excerpt Subtext</label>
                    <input 
                      type="text" 
                      placeholder="Brief conceptual hook description..."
                      value={newBlog.excerpt}
                      onChange={e => setNewBlog({ ...newBlog, excerpt: e.target.value })}
                      className="w-full text-xs font-sans mt-1 p-2 border border-slate-700 rounded bg-slate-950/40 text-white outline-none focus:border-sky-400"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-mono uppercase text-slate-400">Complete Article Content (HTML/Markdown support)</label>
                    <textarea 
                      placeholder="Write your thesis..."
                      rows={5}
                      value={newBlog.content}
                      onChange={e => setNewBlog({ ...newBlog, content: e.target.value })}
                      className="w-full text-xs font-sans mt-1 p-2 border border-slate-700 rounded bg-slate-950/40 text-white outline-none focus:border-sky-400"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-2 bg-sky-500 text-white font-mono text-xs font-bold rounded-lg hover:bg-sky-600 transition-colors cursor-pointer"
                  >
                    COMPILE & BROADCAST BRIEFING
                  </button>
                </form>

                {/* Article log list */}
                <div className="lg:col-span-2 space-y-4 max-h-[480px] overflow-y-auto pr-2">
                  <div className="text-xs font-mono text-slate-400 mb-2">Live Insights Registry</div>
                  {blogs.map((article) => (
                    <div key={article.id} className="p-4 rounded-xl bg-slate-900/20 border border-slate-800 flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-mono text-sky-400 uppercase">{article.category}</span>
                          <span className="text-[9px] font-mono text-slate-500">{article.date}</span>
                        </div>
                        <h4 className="font-display font-extrabold text-sm">{article.title}</h4>
                        <p className="text-xs text-slate-400 mt-1 line-clamp-2">{article.excerpt}</p>
                      </div>
                      <button
                        onClick={() => {
                          setBlogs(prev => prev.filter(b => b.id !== article.id));
                          addNotification('info', 'Article Purged', 'Blog removed from knowledge hub.');
                        }}
                        className="p-1.5 rounded bg-rose-500/10 text-rose-400 border border-transparent hover:bg-rose-500/20"
                        title="Delete Blog"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 6. REVIEWS: CLIENT TESTIMONIAL MODERATOR */}
          {subTab === 'reviews' && (
            <div>
              <h3 className="text-lg font-display font-bold mb-4 uppercase">Client Feedback Registry</h3>
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {reviews.map((rev) => (
                  <div key={rev.id} className="p-5 rounded-xl border border-slate-850 bg-slate-900/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full border border-sky-400/20 bg-slate-950 flex items-center justify-center text-[10px] text-white font-mono mt-1">
                        {rev.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-display font-extrabold text-sm text-slate-900 dark:text-white">{rev.name}</h4>
                          <span className="text-[10px] text-yellow-400">{'★'.repeat(rev.rating)}</span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400">{rev.role} @ <span className="text-sky-400">{rev.company}</span></span>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed font-sans">{rev.text}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 self-start md:self-center">
                      <button
                        onClick={() => {
                          setReviews(prev => prev.filter(r => r.id !== rev.id));
                          addNotification('info', 'Review Silenced', 'Review omitted from external home listings.');
                        }}
                        className="px-3 py-1.5 rounded bg-rose-500/15 text-rose-400 hover:bg-rose-500/25 text-xs font-mono font-bold transition-all"
                      >
                        De-publish Testimonial
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
