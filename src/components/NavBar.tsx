import { useState, useEffect } from "react";
import { ActiveTab } from "../types";
import {
  Menu,
  X,
  Rocket,
  Terminal,
  ShieldAlert,
  Cpu,
  Moon,
  Sun,
} from "lucide-react";
import BrandLogo from "./BrandLogo";

interface NavBarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function NavBar({ activeTab, setActiveTab }: NavBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      return (
        localStorage.getItem("theme") === "dark" ||
        document.documentElement.classList.contains("dark")
      );
    }
    return false;
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const handleNav = (tab: ActiveTab) => {
    setIsOpen(false);
    
    // Check if the tab corresponds to an ID on the home page
    const homeSections = ["services", "projects", "contact"];
    if (homeSections.includes(tab)) {
      setActiveTab("home");
      setTimeout(() => {
        document.getElementById(tab)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
      return;
    }
    
    setActiveTab(tab);
    // Smooth scroll back to top to ensure complete page views
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navLinks: { label: string; tab: ActiveTab }[] = [
    { label: "Home", tab: "home" },
    { label: "About", tab: "about" },
    { label: "Services", tab: "services" },
    { label: "Projects", tab: "projects" },
    { label: "Review Hub", tab: "reviews" },
    { label: "Team", tab: "team" },
    { label: "Roadmap", tab: "future-projects" },
    { label: "Careers", tab: "career" },
    { label: "Insights", tab: "blogs" },
    { label: "Contact", tab: "contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`glass-panel rounded-2xl py-2.5 px-6 flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "shadow-lg border-sky-200/50 bg-white/70"
              : "border-sky-200/20 bg-white/45"
          }`}
        >
          {/* Logo Brand */}
          <button
            onClick={() => handleNav("home")}
            className="flex items-center gap-2 font-display text-xl font-bold tracking-tight text-slate-900 focus:outline-none cursor-pointer group"
          >
            <BrandLogo
              size={36}
              className="text-slate-950 group-hover:scale-110 duration-300 transition-transform"
            />
            <span className="text-slate-950 font-extrabold tracking-wide text-lg sm:text-xl">
              LATHENEX
            </span>
          </button>

          {/* Desktop Navigation Links (Responsive display) */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <button
                key={link.tab}
                onClick={() => handleNav(link.tab)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium tracking-wide transition-all ${
                  activeTab === link.tab
                    ? "bg-sky-500/10 text-sky-600 font-semibold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* AI Page Highlights in Header */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg border bg-white/60 border-slate-200/50 text-slate-700 hover:bg-slate-50 transition-all"
              title="Toggle Theme"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <div className="relative group/lang hidden lg:block">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all border bg-white/60 border-slate-200/50 text-slate-700 hover:bg-slate-50">
                <span className="uppercase">🌐 Lang</span>
                <span className="text-[10px]">▼</span>
              </button>
              {/* Language Dropdown Menu */}
              <div className="absolute top-full right-0 mt-1 w-32 bg-white border border-slate-200 rounded-lg shadow-lg opacity-0 pointer-events-none group-hover/lang:opacity-100 group-hover/lang:pointer-events-auto transition-all duration-200 z-50 py-1 font-sans text-xs">
                <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 font-medium whitespace-nowrap">
                  English (EN)
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 font-medium whitespace-nowrap">
                  Hindi (HI)
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 font-medium whitespace-nowrap">
                  Urdu (UR)
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 font-medium whitespace-nowrap">
                  Spanish (ES)
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 font-medium whitespace-nowrap">
                  French (FR)
                </button>
                <button className="w-full text-left px-4 py-2 hover:bg-slate-50 text-slate-700 font-medium whitespace-nowrap">
                  Arabic (AR)
                </button>
              </div>
            </div>

            <button
              onClick={() => handleNav("ai-solutions")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-all ${
                activeTab === "ai-solutions"
                  ? "bg-cyan-500 text-white border-cyan-400"
                  : "bg-white/60 border-slate-200/50 text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>AI Solutions</span>
            </button>
            <button
              onClick={() => handleNav("ai-lab")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium border transition-all ${
                activeTab === "ai-lab"
                  ? "bg-sky-500 text-white border-sky-400 font-bold"
                  : "bg-white/60 border-slate-200/50 text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Cpu className="w-3.5 h-3.5" />
              <span>Lab Beta</span>
            </button>
            <button
              onClick={() => handleNav("dashboard")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all border ${
                activeTab === "dashboard"
                  ? "bg-slate-900 border-slate-950 text-cyan-300"
                  : "bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-900 hover:text-white"
              }`}
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex lg:hidden gap-2">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl border bg-slate-100 text-slate-700 border-slate-200"
              title="Toggle Theme"
            >
              {isDark ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={() => handleNav("dashboard")}
              className={`p-2 rounded-xl border ${
                activeTab === "dashboard"
                  ? "bg-slate-950 text-cyan-300 border-slate-950"
                  : "bg-slate-100 text-slate-700 border-slate-200"
              }`}
              title="Dashboard"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200"
            >
              {isOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden mx-4 mt-2">
          <div className="glass-panel border-sky-100 rounded-2xl p-4 shadow-xl flex flex-col gap-1.5 bg-white/95 max-h-[80vh] overflow-y-auto">
            <div className="text-[10px] font-mono font-bold text-slate-400 px-3 uppercase tracking-wider mb-1">
              Navigation
            </div>
            {navLinks.map((link) => (
              <button
                key={link.tab}
                onClick={() => handleNav(link.tab)}
                className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                  activeTab === link.tab
                    ? "bg-sky-500/10 text-sky-600 font-bold pl-4 border-l-2 border-sky-500"
                    : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </button>
            ))}

            <div className="h-px bg-slate-100 my-2"></div>
            <div className="text-[10px] font-mono font-bold text-slate-400 px-3 uppercase tracking-wider mb-1">
              Deep Tech Suites
            </div>

            <button
              onClick={() => handleNav("ai-solutions")}
              className={`w-full text-left flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-mono font-medium transition-all ${
                activeTab === "ai-solutions"
                  ? "bg-cyan-500 text-white"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Rocket className="w-4 h-4" />
              <span>AI Enterprise Solutions</span>
            </button>

            <button
              onClick={() => handleNav("ai-lab")}
              className={`w-full text-left flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-mono font-medium transition-all ${
                activeTab === "ai-lab"
                  ? "bg-sky-500 text-white font-bold"
                  : "text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Cpu className="w-4 h-4" />
              <span>AI Innovation Lab (Gemini)</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
