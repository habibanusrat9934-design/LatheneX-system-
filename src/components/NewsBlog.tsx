import React, { useState, useEffect } from 'react';
import { BlogPost } from '../types';
import { Search, Heart, Clock, ArrowRight, Eye, Calendar, Sparkles } from 'lucide-react';

interface NewsBlogProps {
  blogs: BlogPost[];
  setBlogs: React.Dispatch<React.SetStateAction<BlogPost[]>>;
  addNotification: (type: 'success' | 'warning' | 'info' | 'error', title: string, msg: string) => void;
}

export default function NewsBlog({ blogs, setBlogs, addNotification }: NewsBlogProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [readingProgress, setReadingProgress] = useState(0);
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  // Monitor reading scroll progress in deep-article-read mode
  useEffect(() => {
    const handleScroll = () => {
      if (!activeArticle) return;
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setReadingProgress(Math.min(100, Math.max(0, progress)));
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeArticle]);

  // Extract unique categories dynamically
  const categories = ['All', ...Array.from(new Set(blogs.map(b => b.category)))];

  // Filtering criteria
  const filteredBlogs = blogs.filter(post => {
    const matchSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        post.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCat = selectedCategory === 'All' || post.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBlogs(prev => prev.map(post => {
      if (post.id === id) {
        addNotification('success', 'Thesis Appreciated', `Appreciated article: "${post.title}"`);
        return { ...post, likes: post.likes + 1 };
      }
      return post;
    }));
  };

  const handleOpenArticle = (post: BlogPost) => {
    setActiveArticle(post);
    setReadingProgress(0);
    // Scroll window directly back to top of reading
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToHub = () => {
    setActiveArticle(null);
    setReadingProgress(0);
  };

  return (
    <div className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 min-h-screen text-slate-800">
      
      {/* READING PROGRESS BAR FOR THE ACTIVE ARTICLE */}
      {activeArticle && (
        <div className="fixed top-0 left-0 right-0 h-1.5 bg-slate-200 z-[60]">
          <div 
            className="h-full bg-sky-500 transition-all duration-75"
            style={{ width: `${readingProgress}%` }}
          ></div>
        </div>
      )}

      <div className="max-w-4xl mx-auto">
        
        {/* ARTICLE FULL VIEW MODE */}
        {activeArticle ? (
          <div className="mt-8 animate-fade-in">
            <button 
              onClick={handleBackToHub} 
              className="px-4 py-2 bg-white rounded-lg border border-slate-200 text-xs font-mono font-medium text-slate-600 hover:text-slate-900 shadow-sm cursor-pointer mb-8 transition-colors flex items-center gap-1.5"
            >
              ← Back to Insights Hub
            </button>

            <div className="flex items-center gap-2 mb-4">
              <span className="font-mono text-xs uppercase bg-sky-500/10 text-sky-600 py-1 px-2.5 rounded-lg font-bold">
                {activeArticle.category}
              </span>
              <span className="font-mono text-xs text-slate-400">• {activeArticle.date}</span>
              <span className="font-mono text-xs text-slate-400">• {activeArticle.readTime}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 mb-6 font-semibold uppercase">
              {activeArticle.title}
            </h1>

            <div className="flex items-center gap-3 mb-8 border-b pb-6 border-slate-200">
              <div className="w-10 h-10 rounded-full bg-sky-500 flex items-center justify-center text-white font-mono font-bold">
                {activeArticle.author.charAt(0)}
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">{activeArticle.author}</div>
                <div className="text-[10px] text-slate-400">Lead Architectural Researcher // Lathenex</div>
              </div>

              <button 
                onClick={(e) => handleLike(activeArticle.id, e)}
                className="ml-auto flex items-center gap-1 px-3 py-1.5 bg-red-50 text-red-500 border border-red-200/50 rounded-lg hover:bg-red-100 transition-colors text-xs font-mono"
              >
                <Heart className="w-4 h-4 fill-red-500" />
                <span>{activeArticle.likes}</span>
              </button>
            </div>

            {/* Expansive layout banner */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-md mb-8 h-64 bg-gradient-to-tr from-slate-100 via-sky-50 to-slate-200 relative flex items-center justify-center">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.3)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]"></div>
              <div className="text-slate-300 font-mono tracking-widest font-black text-6xl opacity-20 uppercase">{"// LATHENEX"}</div>
            </div>

            {/* Article Content body of work */}
            <div className="prose prose-sky max-w-none text-slate-700 leading-relaxed space-y-6 text-sm sm:text-base font-sans">
              <p className="font-medium text-slate-900 text-base sm:text-lg italic border-l-4 border-sky-400 pl-4 py-1">
                {activeArticle.excerpt}
              </p>
              
              <div className="whitespace-pre-line leading-relaxed pb-12">
                {activeArticle.content}
              </div>
            </div>

            <div className="border-t border-slate-200 pt-8 mt-12 pb-16 flex items-center justify-between text-xs font-mono text-slate-400">
              <span>SYSTEM RECORD LOG // ID: {activeArticle.id}</span>
              <button onClick={handleBackToHub} className="text-sky-500 underline font-bold hover:text-sky-600">
                Hub index
              </button>
            </div>
          </div>
        ) : (
          
          /* HUB GALLERY VIEW MODE */
          <div className="mt-8">
            <div className="text-center max-w-lg mx-auto mb-12">
              <div className="flex items-center justify-center gap-1.5 mb-2 font-mono text-sky-600 uppercase tracking-widest text-xs font-bold">
                <Sparkles className="w-4 h-4 text-sky-400" />
                <span>Theoretical Engineering Briefings</span>
              </div>
              <h2 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 sm:text-4xl uppercase">
                Insights Corridor
              </h2>
              <p className="text-slate-500 text-xs mt-3 leading-relaxed">
                Conceptualizing system architectures, performance optimizations, and high-frequency reactive web standards.
              </p>
            </div>

            {/* Search and Category filtration toolbar */}
            <div className="flex flex-col md:flex-row gap-3 items-center justify-between mb-8 pb-6 border-b border-slate-200/60">
              <div className="relative w-full md:w-72">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <Search className="w-4 h-4" />
                </span>
                <input 
                  type="text" 
                  placeholder="Query semantic database..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full text-xs font-sans pl-9 pr-4 py-2 bg-white/70 backdrop-blur-md border border-slate-200 rounded-xl outline-none focus:border-sky-400 focus:bg-white"
                />
              </div>

              {/* Unique categories */}
              <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
                <span className="text-[10px] font-mono uppercase text-slate-400 mr-2 hidden sm:inline">Category:</span>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1 rounded-lg text-xs font-mono transition-all ${
                      selectedCategory === cat
                        ? 'bg-sky-500 text-white font-bold shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* BLOG POST LIST CARDS */}
            {filteredBlogs.length === 0 ? (
              <div className="py-24 text-center rounded-2xl glass-panel border-sky-100">
                <Search className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                <p className="font-mono text-xs text-slate-500 font-bold">NO INSIGHT MODULES DETECTED</p>
                <p className="text-[10px] text-slate-400 mt-1">Try resetting your filter parameters or checking case typography.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
                {filteredBlogs.map((post) => (
                  <article 
                    key={post.id}
                    onClick={() => handleOpenArticle(post)}
                    className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex flex-col cursor-pointer"
                  >
                    {/* Header Image replaced by cinematic pure css layout */}
                    <div className="h-44 w-full relative overflow-hidden bg-gradient-to-tr from-slate-100 to-sky-50 border-b border-white/50 flex items-center justify-center">
                      <div className="text-4xl text-sky-900/10 font-bold group-hover:scale-110 group-hover:text-sky-900/15 duration-500 font-display">LNX</div>
                      <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2.5 py-1 rounded-lg font-mono text-[9px] font-bold text-sky-600 border border-sky-200/20 shadow-sm uppercase">
                        {post.category}
                      </div>
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Meta lines */}
                        <div className="flex items-center gap-1.5 font-mono text-[9px] text-slate-400 mb-2">
                          <Eye className="w-3 h-3" />
                          <span>1.4k reads</span>
                          <span>•</span>
                          <Clock className="w-3 h-3" />
                          <span>{post.readTime}</span>
                        </div>

                        <h3 className="font-display font-bold text-[15px] sm:text-base text-slate-900 group-hover:text-sky-500 transition-colors line-clamp-2 leading-tight">
                          {post.title}
                        </h3>

                        <p className="text-xs text-slate-400 mt-2 line-clamp-3 leading-relaxed font-sans">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Author row */}
                      <div className="flex items-center gap-2 mt-5 pt-4 border-t border-slate-100">
                        <div className="w-7 h-7 rounded-full bg-slate-100 font-mono text-slate-600 flex items-center justify-center text-[10px] font-bold">
                          {post.author.charAt(0)}
                        </div>
                        <span className="text-[10px] font-bold text-slate-600">{post.author}</span>
                        
                        <button
                          onClick={(e) => handleLike(post.id, e)}
                          className="ml-auto flex items-center gap-1 text-[10px] font-mono text-slate-400 hover:text-red-500 transition-colors bg-slate-50 px-2 py-1 rounded"
                        >
                          <Heart className="w-3 h-3 text-slate-400 hover:fill-red-500 hover:text-red-500" />
                          <span>{post.likes}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
