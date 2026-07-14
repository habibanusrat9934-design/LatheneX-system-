import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import {
  ActiveTab,
  Project,
  Review,
  TeamMember,
  JobOpening,
  JobApplication,
  BlogPost,
  FutureProject,
  ClientInquiry,
  ToastNotification,
} from "./types";
import {
  INITIAL_PROJECTS,
  INITIAL_REVIEWS,
  INITIAL_TEAM,
  INITIAL_JOBS,
  INITIAL_BLOGS,
  INITIAL_FUTURE_PROJECTS,
} from "./data";

// Component imports
import NavBar from "./components/NavBar";
import BrandLogo from "./components/BrandLogo";
import ThreeCanvas from "./components/ThreeCanvas";
import Background3DModel from "./components/Background3DModel";
import AdminDashboard from "./components/AdminDashboard";
import NewsBlog from "./components/NewsBlog";
import AiPlayground from "./components/AiPlayground";
import { FaqSection } from "./components/FaqSection";
import { TiltCard } from "./components/TiltCard";
import FloatingChat from "./components/FloatingChat";

// Icon imports
import {
  Rocket,
  Cpu,
  ArrowRight,
  CheckCircle2,
  Star,
  Briefcase,
  Send,
  Heart,
  Clock,
  LogIn,
  Sparkles,
  TrendingUp,
  ShieldAlert,
  ChevronRight,
  MessageSquare,
  Mail,
  Info,
  Upload,
  Check,
  AlertCircle,
  X,
  Facebook,
  Twitter,
  Linkedin,
  Github,
  Phone,
  Maximize2,
  Terminal,
  Bot,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

const AnimatedCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [clicked, setClicked] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (hidden) setHidden(false);
    };
    const handleMouseLeave = () => setHidden(true);
    const handleMouseEnter = () => setHidden(false);
    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [hidden]);

  return (
    <>
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[100] w-6 h-6 rounded-full border-2 border-sky-400 mix-blend-exclusion"
        animate={{
          x: position.x - 12,
          y: position.y - 12,
          scale: clicked ? 0.8 : hidden ? 0 : 1,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />
      <motion.div
        className="pointer-events-none fixed top-0 left-0 z-[100] w-2 h-2 rounded-full bg-sky-300 mix-blend-exclusion"
        animate={{
          x: position.x - 4,
          y: position.y - 4,
          scale: clicked ? 1.5 : hidden ? 0 : 1,
          opacity: hidden ? 0 : 1,
        }}
        transition={{ type: "spring", stiffness: 1000, damping: 40, mass: 0.1 }}
      />
    </>
  );
};

export default function App() {
  // Scroll and parallax dimensions for smooth scrolling logo
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, -150]);
  const rotateX = useTransform(scrollY, [0, 800], [0, 15]);
  const rotateY = useTransform(scrollY, [0, 800], [0, -15]);

  // Navigation Router Slate
  const [activeTab, setActiveTab] = useState<ActiveTab>("home");
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [userToken, setUserToken] = useState<string | null>(null);

  // Dynamic state trees connected directly to Admin Telemetry
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [blogs, setBlogs] = useState<BlogPost[]>(INITIAL_BLOGS);
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [inquiries, setInquiries] = useState<ClientInquiry[]>([]);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projRes, blogRes] = await Promise.all([
          fetch("/api/projects"),
          fetch("/api/blogs"),
        ]);
        if (projRes.ok) {
          const data = await projRes.json();
          if (data.length > 0) setProjects(data);
        }
        if (blogRes.ok) {
          const data = await blogRes.json();
          if (data.length > 0) setBlogs(data);
        }
      } catch (err) {
        console.error("Failed to load generic data", err);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (isAdminAuthenticated) {
      const fetchAdminData = async () => {
        try {
          // If we are using mock login we might not have real endpoints, so we just set some dummy data if it fails
          try {
            const [inqRes, appRes] = await Promise.all([
              fetch("/api/inquiries", {
                headers: { Authorization: `Bearer ${userToken}` },
              }),
              fetch("/api/applications", {
                headers: { Authorization: `Bearer ${userToken}` },
              }),
            ]);
            if (inqRes.ok) setInquiries(await inqRes.json());
            if (appRes.ok) setApplications(await appRes.json());
          } catch(e) {
            console.log("Using local mock data for admin");
          }
        } catch (err) {
          console.error("Failed to load admin data", err);
        }
      };
      fetchAdminData();
    }
  }, [isAdminAuthenticated, userToken]);

  const [projectCategoryFilter, setProjectCategoryFilter] =
    useState<string>("All");
  const [projectIndustryFilter, setProjectIndustryFilter] =
    useState<string>("All");

  const projectCategories = useMemo(() => {
    return ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  }, [projects]);

  const projectIndustries = useMemo(() => {
    return [
      "All",
      ...Array.from(new Set(projects.map((p) => p.industry || "Unknown"))),
    ];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    let filtered = projects;
    if (projectCategoryFilter !== "All") {
      filtered = filtered.filter((p) => p.category === projectCategoryFilter);
    }
    if (projectIndustryFilter !== "All") {
      filtered = filtered.filter(
        (p) => (p.industry || "Unknown") === projectIndustryFilter,
      );
    }
    return filtered;
  }, [projects, projectCategoryFilter, projectIndustryFilter]);

  // Toast Notification center
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const addNotification = (
    type: "success" | "warning" | "info" | "error",
    title: string,
    message: string,
  ) => {
    const id = `toast-${Date.now()}`;
    const timestamp = new Date().toLocaleTimeString();
    setToasts((prev) => [...prev, { id, type, title, message, timestamp }]);
    // Self dismiss after 5 seconds
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 5000);
  };

  const removeNotification = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  // Cookie Notice state
  const [cookieSettings, setCookieSettings] = useState<
    "visible" | "accepted" | "rejected"
  >("visible");
  useEffect(() => {
    const saved = localStorage.getItem("lathenex_cookie_consent");
    if (saved) {
      setCookieSettings(saved as any);
    }
  }, []);

  const handleCookieConsent = (consent: "accepted" | "rejected") => {
    localStorage.setItem("lathenex_cookie_consent", consent);
    setCookieSettings(consent);
    addNotification(
      "success",
      "Preferences Registered",
      consent === "accepted"
        ? "Standard performance buffer trackers initialized."
        : "Privacy protocol strict overrides applied.",
    );
  };

  // Standard interactive states
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    addNotification(
      "success",
      "Newsletter Subscribed",
      "You will receive our next quarterly skunkworks research file.",
    );
    setNewsletterEmail("");
  };

  // Contact brief state
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    company: "",
    brief: "",
    budget: "$50k - $100k",
    interestedProject: "",
  });
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.brief) {
      addNotification(
        "warning",
        "Checklist incomplete",
        "Name, email, and brief description are mandatory.",
      );
      return;
    }
    const newInbound: ClientInquiry = {
      id: `inq-${Date.now()}`,
      name: contactForm.name,
      email: contactForm.email,
      company: contactForm.company || "Autonomous Enterprise",
      projectBrief: contactForm.brief,
      budget: contactForm.budget,
      interestedProject: contactForm.interestedProject,
      date: new Date().toLocaleDateString(),
      status: "Unread",
    };

    try {
      await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newInbound),
      });
      setInquiries((prev) => [newInbound, ...prev]);
      setContactForm({
        name: "",
        email: "",
        company: "",
        brief: "",
        budget: "$50k - $100k",
        interestedProject: "",
      });
      addNotification(
        "success",
        "System Signal Dispatched",
        "A senior architectural lead has ingested your project matrix.",
      );
    } catch (err) {
      console.error(err);
      addNotification("error", "Error", "Failed to send inquiry.");
    }
  };

  const handleViewMoreProject = (projectId: string) => {
    const proj = projects.find((p) => p.id === projectId);
    if (proj) {
      setContactForm((prev) => ({ ...prev, interestedProject: proj.title }));
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  const [selectedGalleryProject, setSelectedGalleryProject] =
    useState<Project | null>(null);

  // AI Project Analyst flow state
  const [selectedAiProject, setSelectedAiProject] = useState<Project | null>(
    null,
  );
  const [isAiAnalyzing, setIsAiAnalyzing] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<string[] | null>(
    null,
  );

  const handleAiAnalysis = (project: Project) => {
    setSelectedAiProject(project);
    setIsAiAnalyzing(true);
    setAiAnalysisResult(null);

    // Mock Gemini API generation process
    setTimeout(() => {
      // Generate 3 contextual points based on the project
      const points = [
        `Architecture leverages decentralized state components to manage ${project.category.toLowerCase()} structural loads dynamically.`,
        `Synthesizing ${project.technologies[0]} schemas and canvas primitives natively bypasses legacy DOM bottlenecks, resulting in ${project.metric.toLowerCase()} improvements.`,
        `Data transition patterns migrated successfully from previous constrained states, demonstrating robust offline capability and resilient telemetry flow.`,
      ];
      setAiAnalysisResult(points);
      setIsAiAnalyzing(false);
    }, 2400); // Wait 2.4s to simulate AI thought process
  };

  // Job application flow state
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [applyForm, setApplyForm] = useState({
    fullName: "",
    email: "",
    coverLetter: "",
    portfolioUrl: "",
  });
  const [simulatedResumeFile, setSimulatedResumeFile] = useState<string>("");
  const [applyStep, setApplyStep] = useState(1); // progress indicator steps

  const handleCareerApplyTrigger = (job: JobOpening) => {
    setSelectedJob(job);
    setApplyForm({
      fullName: "",
      email: "",
      coverLetter: "",
      portfolioUrl: "",
    });
    setSimulatedResumeFile("");
    setApplyStep(1);
    setIsJobModalOpen(true);
  };

  const handleJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !applyForm.fullName ||
      !applyForm.email ||
      !applyForm.coverLetter ||
      !simulatedResumeFile
    ) {
      addNotification(
        "warning",
        "Verification Pending",
        "Complete all required steps including CV upload.",
      );
      return;
    }
    const newApp: JobApplication = {
      id: `app-${Date.now()}`,
      jobId: selectedJob?.id || "general",
      jobTitle: selectedJob?.title || "General Roster Application",
      fullName: applyForm.fullName,
      email: applyForm.email,
      resumeName: simulatedResumeFile,
      coverLetter: applyForm.coverLetter,
      portfolioUrl: applyForm.portfolioUrl,
      appliedDate: new Date().toLocaleDateString(),
      status: "Pending",
    };
    setApplications((prev) => [newApp, ...prev]);
    setApplyStep(2); // successfully submitted state
    addNotification(
      "success",
      "Credential Payload Ingested",
      `Your profile is compiled for: ${selectedJob?.title}`,
    );
  };

  // Mock file upload simulation
  const handleUploadSimulate = () => {
    const names = [
      "creative_designer_cv.pdf",
      "frontend_architect_profile.pdf",
      "systems_rust_resume.pdf",
    ];
    const chosen = names[Math.floor(Math.random() * names.length)];
    setSimulatedResumeFile(chosen);
    addNotification(
      "success",
      "Secure Sandbox Upload",
      `Verified and encrypted: ${chosen}`,
    );
  };

  // Pro Max Visual Animations Variants for viewport tracking (elegant flowing from lower to upper as client scrolls)
  const fadeInUp = {
    initial: { opacity: 0, y: 75 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: false, margin: "-100px" },
    transition: { duration: 0.9, ease: "easeOut" as any },
  };

  const fadeInUpFierce = {
    initial: { opacity: 0, y: 100 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: false, margin: "-80px" },
    transition: { duration: 1.05, ease: "easeOut" as any },
  };

  const staggerContainer = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: false, margin: "-60px" },
    transition: { staggerChildren: 0.12, delayChildren: 0.05 },
  };

  const staggerItem = {
    initial: { opacity: 0, y: 45 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.75, ease: "easeOut" as any },
  };

  return (
    <div className="font-sans min-h-screen text-slate-800 bg-slate-50 flex flex-col justify-between">
      {/* Animated Custom Cursor */}
      <AnimatedCursor />

      {/* Global 3D Background */}
      <Background3DModel />

      {/* Vignette Overlay */}
      <div className="pointer-events-none fixed inset-0 z-50 mix-blend-multiply bg-[radial-gradient(circle_at_center,transparent_40%,rgba(0,10,30,0.15)_100%)] opacity-70"></div>

      {/* 1. STICKY FLOATING NAVBAR ROUTER */}
      <NavBar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* 2. MAIN LAYOUT AND SECTION SWITCH */}
      <main className="flex-1 relative z-10">
        {/* -------------------- HOME LANDING VIEW -------------------- */}
        {activeTab === "home" && (
          <div className="space-y-24 pb-20">
            {/* CINEMATIC HERO SECTION */}
            <motion.section
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" as any }}
              className="relative pt-32 lg:pt-40 pb-16 lg:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden z-10"
            >
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Text credentials */}
                <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/20 text-xs font-mono font-bold text-sky-600">
                    <span className="w-2 h-2 rounded-full bg-sky-500 animate-ping"></span>
                    <span>LATHENEX // DEEP TECH CO-ENGINEERING</span>
                  </div>

                  <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-slate-900 leading-none uppercase [text-shadow:_0_0_20px_rgba(255,255,255,1),_0_0_10px_rgba(255,255,255,1)]">
                    Where Business <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 via-sky-600 to-cyan-500">
                      Takes Flight.
                    </span>
                  </h1>

                  <p className="text-sm sm:text-base text-slate-500 max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans [text-shadow:_0_0_15px_rgba(255,255,255,1),_0_0_5px_rgba(255,255,255,1)]">
                    We design intelligent digital experiences, high-performance
                    websites, and scalable solutions that help ambitious
                    businesses grow faster.
                  </p>

                  <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById("contact");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="px-6 py-3 bg-slate-900 hover:bg-slate-950 text-white font-mono text-xs font-bold rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <span>Start Your Project</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </motion.a>

                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href="#projects"
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById("projects");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="px-6 py-3 bg-white hover:bg-slate-55 border border-slate-200 text-slate-700 font-mono text-xs font-bold rounded-xl shadow-sm transition-all cursor-pointer"
                    >
                      View Our Work
                    </motion.a>
                  </div>


                </div>

                {/* Interactive AI Cluster graphics zone */}
                <div className="lg:col-span-6 relative flex items-center justify-center">
                  <div className="absolute w-[350px] h-[350px] bg-gradient-to-tr from-sky-450/15 via-cyan-300/10 to-transparent blur-3xl rounded-full pointer-events-none"></div>
                  <ThreeCanvas />
                </div>
              </div>
            </motion.section>

            {/* TRUSTED BY: INFINITE TICKER */}
            <motion.section
              {...fadeInUp}
              className="bg-slate-900 text-slate-400 py-10 overflow-hidden relative border-y border-slate-800"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-6">
                  <div className="text-[10px] font-mono text-sky-400 uppercase tracking-widest font-bold">
                    Trusted by Enterprise Scaled Firms
                  </div>
                </div>

                {/* Scrolling ticker effect */}
                <div className="flex gap-12 items-center justify-center flex-wrap opacity-60">
                  <span className="font-display font-extrabold text-base tracking-widest text-slate-300">
                    VOLT-AETHER
                  </span>
                  <span className="font-display font-extrabold text-base tracking-widest text-sky-400">
                    ZENITH_FIN
                  </span>
                  <span className="font-display font-extrabold text-base tracking-widest text-slate-300">
                    OMNI_CORE
                  </span>
                  <span className="font-display font-extrabold text-base tracking-widest text-sky-400">
                    VELA_MED
                  </span>
                  <span className="font-display font-extrabold text-base tracking-widest text-slate-300">
                    SORA_INTER
                  </span>
                </div>
              </div>
            </motion.section>

            {/* ABOUT US: Storytelling & Timeline */}
            <motion.section
              {...fadeInUp}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                {/* Left Pitch content */}
                <div className="lg:col-span-5 space-y-6">
                  <div className="text-xs font-mono font-bold text-sky-600 uppercase tracking-wider">
                    01. TRANSFORMATION JOURNEY
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-slate-900 uppercase">
                    Designing Systems, <br />
                    Not Just Interfaces.
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                    Lathenex was founded with a singular conviction: enterprise
                    business processes deserve the same fluid acceleration,
                    visual beauty, and sub-millisecond feedback levels enjoyed
                    by elite gaming software.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-sans">
                    Our mission is to merge world-class visual design with
                    robust multi-agent autonomous engineering pipelines,
                    removing redundancy and giving clients’ assets true
                    velocity.
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div className="p-4 rounded-xl border border-slate-200 bg-white/50 backdrop-blur">
                      <div className="text-xs font-bold text-slate-900 mb-1 font-display">
                        Our Mission
                      </div>
                      <p className="text-[10px] text-slate-450 leading-relaxed font-sans">
                        To build highly intelligent digital architectures that
                        help ambitious businesses scale with zero friction.
                      </p>
                    </div>
                    <div className="p-4 rounded-xl border border-slate-200 bg-white/50 backdrop-blur">
                      <div className="text-xs font-bold text-slate-900 mb-1 font-display">
                        Our Vision
                      </div>
                      <p className="text-[10px] text-slate-450 leading-relaxed font-sans">
                        A future where transactional software acts as an active,
                        smart, and autonomous partner, not just a static screen.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Interactive Milestones Timeline */}
                <div className="lg:col-span-7 space-y-4">
                  <div className="text-xs font-mono text-slate-400 mb-2 uppercase">
                    Agency Milestones & Growth Timeline
                  </div>

                  <div className="space-y-4 relative pl-6 border-l border-sky-300">
                    <div className="relative">
                      <span className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-sky-500 border-4 border-slate-50 flex items-center justify-center"></span>
                      <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-sm">
                        <div className="text-xs font-bold font-mono text-sky-600">
                          Q1 2024 // FOUNDATION
                        </div>
                        <p className="text-[11px] text-slate-450 mt-1 font-sans">
                          Lathenex established in Zurich with focus on
                          Rust-based server transport layers and glass design
                          aesthetics.
                        </p>
                      </div>
                    </div>

                    <div className="relative">
                      <span className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-cyan-400 border-4 border-slate-50 flex items-center justify-center"></span>
                      <div className="p-3 bg-white border border-slate-200 rounded-xl shadow-sm">
                        <div className="text-xs font-bold font-mono text-cyan-600">
                          Q3 2025 // AGENTMESH RELEASE
                        </div>
                        <p className="text-[11px] text-slate-450 mt-1 font-sans">
                          Released decentralized background multi-agent
                          orchestrator connecting micro-services autonomously,
                          reducing operational delay by 92%.
                        </p>
                      </div>
                    </div>

                    <div className="relative">
                      <span className="absolute -left-[30px] top-1.5 w-4 h-4 rounded-full bg-violet-400 border-4 border-slate-50 flex items-center justify-center"></span>
                      <div className="p-3 bg-sky-500/5 border border-sky-100 rounded-xl shadow-sm">
                        <div className="text-xs font-bold font-mono text-violet-600">
                          Q2 2026 // ADAPTIVE ACCELERATION
                        </div>
                        <p className="text-[11px] text-slate-450 mt-1 font-sans">
                          Integrated React 19 visual canvas updates with
                          real-time server-side Gemini 3.5 models to co-author
                          conceptual systems.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* SERVICES: Interactive cards with hover effects */}
            <motion.section
              id="services"
              {...staggerContainer}
              className="bg-slate-100 py-20 border-y border-slate-200"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-lg mx-auto mb-12">
                  <div className="text-xs font-mono text-sky-600 uppercase tracking-widest mb-2 font-bold">
                    02. SYSTEM SPECIALIZATION MATRIX
                  </div>
                  <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight sm:text-4xl uppercase">
                    Our Deep Capabilities.
                  </h2>
                  <p className="text-slate-400 text-xs mt-3 leading-relaxed">
                    Every service node is designed from first-principles for
                    maximum frame integrity, scalability, and absolute
                    responsive optimization.
                  </p>
                </div>

                <motion.div
                  variants={staggerContainer}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {/* Website Development */}
                  <TiltCard
                    variants={staggerItem}
                    className="group"
                  >
                    <div className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-sky-400 transition-colors duration-300 shadow-sm flex flex-col justify-between h-full min-h-[280px]">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-600 flex items-center justify-center mb-4 transition-colors group-hover:bg-sky-500 group-hover:text-white">
                          <Cpu className="w-5 h-5" />
                        </div>
                        <h4 className="font-display font-extrabold text-base text-slate-950 mb-2">
                          Website Development
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-sans">
                          Dynamic, lightweight websites designed on Vite.
                          Dedicated entirely to reaching 100 on Core Web Vitals
                          and bypassing CPU paint delays.
                        </p>
                      </div>
                      <span className="text-[9px] font-mono text-sky-600 font-bold tracking-wider mt-6 inline-block">
                        VITE + CORE DEPLOY
                      </span>
                    </div>
                  </TiltCard>

                  {/* AI Solutions */}
                  <TiltCard
                    variants={staggerItem}
                    className="group"
                  >
                    <div className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-sky-400 transition-colors duration-300 shadow-sm flex flex-col justify-between h-full min-h-[280px]">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-600 flex items-center justify-center mb-4 transition-colors group-hover:bg-cyan-500 group-hover:text-white">
                          <Sparkles className="w-5 h-5" />
                        </div>
                        <h4 className="font-display font-extrabold text-base text-slate-950 mb-2">
                          AI Solutions
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-sans">
                          Intelligent integrations utilizing modern neural models.
                          Automated reasoning, translation pipelines, and semantic
                          systems.
                        </p>
                      </div>
                      <span className="text-[9px] font-mono text-cyan-600 font-bold tracking-wider mt-6 inline-block">
                        GEMINI 3.5 PLATFORMS
                      </span>
                    </div>
                  </TiltCard>

                  {/* UI/UX Design */}
                  <TiltCard
                    variants={staggerItem}
                    className="group"
                  >
                    <div className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-sky-400 transition-colors duration-300 shadow-sm flex flex-col justify-between h-full min-h-[280px]">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-violet-500/10 text-violet-600 flex items-center justify-center mb-4 transition-colors group-hover:bg-violet-500 group-hover:text-white">
                          <Star className="w-5 h-5" />
                        </div>
                        <h4 className="font-display font-extrabold text-base text-slate-950 mb-2">
                          UI/UX Design
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-sans">
                          Kinetic glassmorphic canvas layouts, spacious negative
                          margins, and bespoke grid structures prioritizing
                          cognitive flow.
                        </p>
                      </div>
                      <span className="text-[9px] font-mono text-violet-600 font-bold tracking-wider mt-6 inline-block">
                        AWARDS LEVEL GRAPHICS
                      </span>
                    </div>
                  </TiltCard>

                  {/* SaaS Development */}
                  <TiltCard
                    variants={staggerItem}
                    className="group"
                  >
                    <div className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-sky-400 transition-colors duration-300 shadow-sm flex flex-col justify-between h-full min-h-[280px]">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-4 transition-colors group-hover:bg-emerald-500 group-hover:text-white">
                          <Rocket className="w-5 h-5" />
                        </div>
                        <h4 className="font-display font-extrabold text-base text-slate-950 mb-2">
                          SaaS Development
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-sans">
                          Multi-tenant browser interfaces constructed as single
                          fluid views. Includes diagnostic dashboards and instant
                          replication.
                        </p>
                      </div>
                      <span className="text-[9px] font-mono text-emerald-600 font-bold tracking-wider mt-6 inline-block">
                        LEDGERS + SYNC ENGINE
                      </span>
                    </div>
                  </TiltCard>

                  {/* Automation Systems */}
                  <TiltCard
                    variants={staggerItem}
                    className="group"
                  >
                    <div className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-sky-400 transition-colors duration-300 shadow-sm flex flex-col justify-between h-full min-h-[280px]">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-600 flex items-center justify-center mb-4 transition-colors group-hover:bg-rose-500 group-hover:text-white">
                          <TrendingUp className="w-5 h-5" />
                        </div>
                        <h4 className="font-display font-extrabold text-base text-slate-950 mb-2">
                          Automation Systems
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-sans">
                          Full-spectrum system tasks automated autonomously.
                          Replaces high-overhead staff spreadsheets with
                          self-aware web processes.
                        </p>
                      </div>
                      <span className="text-[9px] font-mono text-rose-600 font-bold tracking-wider mt-6 inline-block">
                        ROBOT CORES ACTIVE
                      </span>
                    </div>
                  </TiltCard>

                  {/* Cybersecurity Systems */}
                  <TiltCard
                    variants={staggerItem}
                    className="group"
                  >
                    <div className="p-6 bg-white rounded-2xl border border-slate-200 hover:border-red-400 transition-colors duration-300 shadow-sm flex flex-col justify-between h-full min-h-[280px]">
                      <div>
                        <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-600 flex items-center justify-center mb-4 transition-colors group-hover:bg-red-500 group-hover:text-white">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <h4 className="font-display font-extrabold text-base text-slate-950 mb-2">
                          Cybersecurity Systems
                        </h4>
                        <p className="text-xs text-slate-400 leading-relaxed font-sans">
                          Zero-trust infrastructure architectures and rigorous penetration testing. We secure digital identities, establish encrypted persistence, and defend against zero-day exploits.
                        </p>
                      </div>
                      <span className="text-[9px] font-mono text-red-600 font-bold tracking-wider mt-6 inline-block">
                        SECURE FIRESTORE RULES
                      </span>
                    </div>
                  </TiltCard>
                </motion.div>
              </div>
            </motion.section>

            {/* PROJECTS SHOWCASE WITH HORIZONTAL METRICS */}
            <motion.section
              id="projects"
              {...fadeInUp}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-8"
            >
              <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-200 pb-6">
                <div>
                  <div className="text-xs font-mono text-slate-400 uppercase tracking-widest">
                    03. CASE HISTORIES SHOWCASE
                  </div>
                  <h3 className="text-3xl font-display font-extrabold tracking-tight text-slate-950 mt-1 uppercase">
                    System Transformations.
                  </h3>
                </div>
                <div className="flex flex-col items-start md:items-end mt-6 md:mt-0 gap-4">
                  <p className="text-xs text-slate-400 max-w-sm font-sans leading-relaxed text-left md:text-right">
                    Every project showcases a physical delta: replacing lag and
                    clutter with clean margins, responsive glassmorphism, and
                    extreme speed.
                  </p>

                  {/* Filtering Controls */}
                  <div className="flex flex-col gap-3 items-start md:items-end w-full">
                    {/* Category Filter */}
                    <div className="flex items-center gap-3 w-full md:w-auto">
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider hidden sm:block">
                        Category:
                      </span>
                      <div className="flex flex-wrap gap-2 flex-1 md:flex-initial">
                        {projectCategories.map((cat) => (
                          <button
                            key={cat}
                            onClick={() => setProjectCategoryFilter(cat)}
                            className={`px-3 py-1.5 text-[10px] font-mono font-bold rounded-lg border transition-all duration-300 ${projectCategoryFilter === cat ? "bg-slate-900 border-slate-900 text-sky-400 shadow-md transform scale-105" : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:border-slate-300"}`}
                          >
                            {cat}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Industry Filter */}
                    <div className="flex items-center gap-3 w-full md:w-auto">
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider hidden sm:block">
                        Industry:
                      </span>
                      <div className="flex flex-wrap gap-2 flex-1 md:flex-initial">
                        {projectIndustries.map((ind) => (
                          <button
                            key={ind}
                            onClick={() => setProjectIndustryFilter(ind)}
                            className={`px-3 py-1.5 text-[10px] font-mono font-bold rounded-lg border transition-all duration-300 ${projectIndustryFilter === ind ? "bg-slate-900 border-slate-900 text-sky-400 shadow-md transform scale-105" : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50 hover:border-slate-300"}`}
                          >
                            {ind}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Grid of system transformations cards */}
              <motion.div
                layout
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative min-h-[300px]"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.length > 0 ? (
                    filteredProjects.map((proj) => (
                      <motion.div
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                        key={proj.id}
                        className="group p-5 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col justify-between h-full hover:border-sky-400 hover:shadow-[0_0_20px_rgba(56,189,248,0.15)] transition-all duration-300"
                      >
                        <div>
                          <div className="h-44 rounded-xl overflow-hidden mb-4 border border-slate-200 relative group/img bg-slate-100">
                            {proj.image ? (
                              <img
                                src={proj.image}
                                alt={proj.title}
                                className="w-full h-full object-cover group-hover/img:scale-110 transition-transform duration-700"
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-200/20 via-transparent to-transparent opacity-60 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-100"></div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent opacity-0 group-hover/img:opacity-100 transition-opacity duration-300"></div>
                            <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-sm text-sky-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-sky-400/20 z-20 shadow-sm transition-transform duration-300 group-hover/img:scale-105">
                              {proj.metric}
                            </span>
                          </div>

                          <div className="text-[10px] font-mono text-sky-600 mb-1">
                            {proj.category}{" "}
                            {proj.industry && `• ${proj.industry}`}
                          </div>
                          <h4 className="font-display font-extrabold text-base text-slate-950">
                            {proj.title}
                          </h4>
                          <p className="text-xs text-slate-400 leading-relaxed font-sans mt-1.5">
                            {proj.description}
                          </p>

                          {/* Before/After panel layout */}
                          <div className="mt-4 p-3 bg-slate-50 border border-slate-200/50 rounded-xl space-y-1.5">
                            <div className="text-[9px] font-mono">
                              <span className="text-rose-500 font-bold uppercase mr-1">
                                LAGGED MATRIX:
                              </span>
                              <span className="text-slate-400">
                                {proj.beforeState}
                              </span>
                            </div>
                            <div className="text-[9px] font-mono">
                              <span className="text-green-500 font-bold uppercase mr-1 font-semibold">
                                LATHENEX CORE:
                              </span>
                              <span className="text-slate-700">
                                {proj.afterState}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 pt-3 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {proj.technologies.slice(0, 3).map((t) => (
                              <span
                                key={t}
                                className="text-[9px] font-mono bg-slate-100 px-1.5 py-0.5 rounded text-slate-500"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {proj.url && (
                              <a
                                href={proj.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-slate-50 border border-slate-900 bg-slate-900 hover:bg-slate-800 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
                              >
                                VISIT SITE ↗
                              </a>
                            )}
                            <button
                              onClick={() => handleAiAnalysis(proj)}
                              className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-sky-600 bg-sky-50 hover:bg-sky-100 border border-sky-100 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
                            >
                              <Bot className="w-3 h-3" />
                              AI ANALYST
                            </button>
                            <button
                              onClick={() => handleViewMoreProject(proj.id)}
                              className="text-[10px] font-mono font-bold text-slate-600 hover:text-slate-900 border border-slate-200 bg-white hover:bg-slate-50 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap"
                            >
                              DETAILS
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="col-span-full flex flex-col items-center justify-center py-24 text-center border-2 border-dashed border-slate-200 rounded-3xl bg-slate-50"
                    >
                      <Bot className="w-12 h-12 text-slate-300 mb-4" />
                      <h3 className="font-display font-extrabold text-slate-900 text-xl mb-1">
                        No blueprints found
                      </h3>
                      <p className="font-sans text-sm text-slate-500 max-w-sm mb-6">
                        We couldn't find any projects matching this specific
                        matrix intersection.
                      </p>
                      <button
                        onClick={() => {
                          setProjectCategoryFilter("All");
                          setProjectIndustryFilter("All");
                        }}
                        className="text-xs font-mono font-bold text-white border border-sky-600 bg-sky-600 hover:bg-sky-700 px-5 py-2.5 rounded-lg shadow-sm transition-all"
                      >
                        RESET MATRICES
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </motion.section>

            {/* TEAM SECTION */}
            <motion.section
              {...fadeInUp}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-8"
            >
              <div className="text-center max-w-lg mx-auto">
                <div className="text-xs font-mono text-sky-600 uppercase tracking-widest mb-2">
                  05. SYSTEM DIRECTORS
                </div>
                <h3 className="text-3xl font-display font-extrabold tracking-tight text-slate-950 sm:text-4xl uppercase">
                  Leadership Roster
                </h3>
                <p className="text-slate-440 text-xs mt-3 leading-relaxed font-sans">
                  The engineers and architects coordinating visual state
                  renderers and neural model backends.
                </p>
              </div>

              <motion.div
                variants={staggerContainer}
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {INITIAL_TEAM.map((member) => (
                  <motion.div
                    key={member.id}
                    variants={staggerItem}
                    className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm text-center flex flex-col justify-between group"
                  >
                    <div>
                      {/* Avatar */}
                      <div className="w-20 h-20 rounded-full overflow-hidden border border-slate-300 mx-auto mb-4 relative flex items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 shadow-inner group-hover:border-sky-400 transition-colors duration-300">
                        <span className="text-xl font-display font-extrabold text-slate-800 tracking-wider">
                          {member.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                        </span>
                      </div>

                      <h4 className="font-display font-extrabold text-base text-slate-950">
                        {member.name}
                      </h4>
                      <div className="text-[10px] font-mono text-sky-600 font-bold mb-3 uppercase tracking-wider">
                        {member.role}
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans px-2">
                        {member.bio}
                      </p>
                      {member.phone && (
                        <div className="mt-3.5 flex flex-wrap gap-2 justify-center">
                          {member.phone
                            .split(",")
                            .map((num) => num.trim())
                            .map((num) => (
                              <a
                                href={`https://wa.me/${num.replace(/\D/g, "")}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                key={num}
                                className="inline-flex items-center gap-1.5 bg-green-50 border border-green-100/50 rounded-full px-3 py-1.5 text-[10px] font-mono font-bold text-green-700 hover:bg-green-100 hover:border-green-200 transition-colors cursor-pointer"
                              >
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 24 24"
                                  fill="currentColor"
                                  className="w-3 h-3 text-green-500 animate-[pulse_2s_infinite]"
                                >
                                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                                </svg>
                                <span>WhatsApp: {num}</span>
                              </a>
                            ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-6">
                      {/* Skills */}
                      <div className="flex flex-wrap gap-1 items-center justify-center mb-4">
                        {member.skills.map((s) => (
                          <span
                            key={s}
                            className="text-[8px] font-mono bg-slate-50 border px-1.5 py-0.5 rounded text-slate-400"
                          >
                            {s}
                          </span>
                        ))}
                      </div>

                      {/* Social contacts */}
                      <div className="flex justify-center gap-3 pt-3 border-t border-slate-100 text-slate-400">
                        {member.socials.github && (
                          <a
                            href={member.socials.github}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-slate-800"
                          >
                            <Github className="w-4 h-4" />
                          </a>
                        )}
                        {member.socials.linkedin && (
                          <a
                            href={member.socials.linkedin}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-slate-800"
                          >
                            <Linkedin className="w-4 h-4" />
                          </a>
                        )}
                        {member.socials.twitter && (
                          <a
                            href={member.socials.twitter}
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-slate-800"
                          >
                            <Twitter className="w-4 h-4" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.section>

            {/* FUTURE PROJECTS SECTION / CONCEPT MATRIX */}
            <motion.section
              {...fadeInUp}
              className="bg-slate-100 py-20 border-y border-slate-200"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                <div className="text-center max-w-lg mx-auto">
                  <div className="text-xs font-mono text-sky-600 uppercase tracking-widest mb-2 font-bold">
                    06. EXPERIMENTAL SKUNKWORKS MATRIX
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 tracking-tight uppercase">
                    Upcoming Innovations
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-2 font-sans">
                    A look into our research lab. Pre-release beta pipelines
                    compiled for enterprise diagnostics.
                  </p>
                </div>

                <motion.div
                  variants={staggerContainer}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                  {INITIAL_FUTURE_PROJECTS.map((fut) => (
                    <motion.div
                      key={fut.id}
                      variants={staggerItem}
                      className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-3 text-[9px] font-mono">
                          <span className="text-slate-400 uppercase">
                            {fut.type}
                          </span>
                          <span className="text-emerald-600 bg-emerald-50 py-0.5 px-2 rounded font-bold">
                            {fut.stage}
                          </span>
                        </div>

                        <h4 className="font-display font-extrabold text-[15px] sm:text-base text-slate-950">
                          {fut.title}
                        </h4>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed font-sans">
                          {fut.description}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-slate-100 space-y-2">
                        <div className="flex justify-between text-[10px] font-mono">
                          <span className="text-slate-450 uppercase">
                            Compiler Stage Level
                          </span>
                          <span className="text-sky-600 font-bold">
                            {fut.progress}% Complied
                          </span>
                        </div>
                        <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                          <motion.div
                            className="bg-sky-500 h-full rounded-full"
                            initial={{ width: 0 }}
                            whileInView={{ width: `${fut.progress}%` }}
                            viewport={{ once: true }}
                            transition={{
                              duration: 1,
                              ease: "easeOut",
                              delay: 0.3,
                            }}
                          />
                        </div>

                        <div className="flex justify-between items-center text-[9px] font-mono text-slate-400 pt-1">
                          <span>Target Release: {fut.releaseDate}</span>
                          <span>{fut.backers} Registered clients</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.section>

            {/* CAREERS MATRIX OPEN POSITIONS */}
            <motion.section
              {...fadeInUp}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 space-y-8"
            >
              <div className="text-center max-w-lg mx-auto">
                <div className="text-xs font-mono text-sky-600 uppercase tracking-widest mb-2 font-bold">
                  07. TALENT TRANSMISSION NODES
                </div>
                <h3 className="text-3xl font-display font-extrabold tracking-tight text-slate-950 sm:text-4xl uppercase">
                  Open Positions
                </h3>
                <p className="text-slate-400 text-xs mt-3 leading-relaxed font-sans">
                  We are constantly looking for structural developers, layout
                  designers, and performance compilers to push the envelope of
                  reactive digital states.
                </p>
              </div>

              {/* Roster of job postings */}
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: { staggerChildren: 0.15 },
                  },
                }}
                className="space-y-4 max-w-3xl mx-auto"
              >
                {INITIAL_JOBS.map((job) => (
                  <motion.div
                    key={job.id}
                    variants={{
                      hidden: { opacity: 0, y: 30, scale: 0.95 },
                      show: {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: {
                          type: "spring",
                          stiffness: 300,
                          damping: 24,
                          mass: 0.8,
                        },
                      },
                    }}
                    whileHover={{
                      y: -4,
                      scale: 1.015,
                      boxShadow: "0 12px 30px -10px rgba(14, 165, 233, 0.18)",
                    }}
                    className="p-5 bg-white border border-slate-200 rounded-2xl shadow-sm hover:border-sky-500/80 transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1.5 text-[10px] font-mono">
                        <span className="text-sky-600 font-bold uppercase">
                          {job.department}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-slate-350"></span>
                        <span className="text-slate-400">
                          {job.location} • {job.type}
                        </span>
                      </div>
                      <h4 className="font-display font-extrabold text-base text-slate-950">
                        {job.title}
                      </h4>
                      <p className="text-xs text-slate-500 mt-1.5 max-w-lg line-clamp-2">
                        {job.description}
                      </p>
                      <div className="text-xs font-mono text-sky-650 font-semibold mt-2">
                        Scale: {job.salary}
                      </div>
                    </div>

                    <button
                      onClick={() => handleCareerApplyTrigger(job)}
                      className="px-5 py-2 bg-slate-900 text-white rounded-lg text-xs font-mono font-bold hover:bg-slate-950 transition-colors cursor-pointer self-start sm:self-center"
                    >
                      Quick Apply
                    </button>
                  </motion.div>
                ))}
              </motion.div>

              {/* Company benefits sub-grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto pt-6 border-t border-slate-200/80">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 font-display">
                      Decentralized Fluid Working
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed font-sans">
                      We do not monitor time punches; we evaluate paint speeds,
                      high reliability metrics, and secure code outputs.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 font-display">
                      Continuous Sabbaticals
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed font-sans">
                      Work with the highest performance equipment, fully backed
                      by unlimited caregiver coaching and vacation budgets.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-sky-500 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-slate-900 font-display">
                      Bi-annual Research retreats
                    </div>
                    <p className="text-[10px] text-slate-400 mt-0.5 leading-relaxed font-sans">
                      Connect with the global core roster of authors twice
                      custom per year on specialized locations (alpine or
                      coastal locations).
                    </p>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* CONTACT INTERFACE BRIEF BOARD */}
            <motion.section
              id="contact"
              {...fadeInUp}
              className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12"
            >
              <div className="glass-panel border-sky-100 rounded-2xl p-6 sm:p-12 shadow-md relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-sky-500/5 blur-3xl rounded-full pointer-events-none"></div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left block information details */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="text-xs font-mono font-bold text-sky-600 uppercase tracking-widest">
                      08. DISPATCH SYSTEM BREIF
                    </div>
                    <h3 className="text-3xl font-display font-extrabold tracking-tight text-slate-950 uppercase">
                      Co-Craft Your <br />
                      Digital Flight.
                    </h3>
                    <p className="text-slate-440 text-xs leading-relaxed font-sans">
                      Our intake ledger processes signals as raw structured
                      state schemas. Fill out your details, choose your target,
                      and our senior directors will ingestion-process the brief.
                    </p>

                    <div className="space-y-3 pt-2 text-xs text-slate-500 font-mono">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-sky-500" />
                        <span>ingress@lathenex.agency</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Rocket className="w-4 h-4 text-sky-500" />
                        <span>Frankfurt, DE // Zurich, CH Hub</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Form panel */}
                  <form
                    onSubmit={handleContactSubmit}
                    className="lg:col-span-7 bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono uppercase text-slate-400">
                          Your Full Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Anas Shaikh"
                          required
                          value={contactForm.name}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              name: e.target.value,
                            })
                          }
                          className="w-full text-xs font-sans mt-1 p-2 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono uppercase text-slate-400">
                          Preferred Email Code
                        </label>
                        <input
                          type="email"
                          placeholder="e.g. anas@example.com"
                          required
                          value={contactForm.email}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              email: e.target.value,
                            })
                          }
                          className="w-full text-xs font-sans mt-1 p-2 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-slate-50"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] font-mono uppercase text-slate-400">
                          Corporation / Enterprise
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Zenith Financial"
                          value={contactForm.company}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              company: e.target.value,
                            })
                          }
                          className="w-full text-xs font-sans mt-1 p-2 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-slate-50"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] font-mono uppercase text-slate-400">
                          Scale Bracket Limit
                        </label>
                        <select
                          value={contactForm.budget}
                          onChange={(e) =>
                            setContactForm({
                              ...contactForm,
                              budget: e.target.value,
                            })
                          }
                          className="w-full text-xs font-sans mt-1 p-2 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-slate-50"
                        >
                          <option>$10k - $50k</option>
                          <option>$50k - $100k</option>
                          <option>$100k - $250k</option>
                          <option>$250k+</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono uppercase text-slate-400">
                        Reference Project
                      </label>
                      <select
                        value={contactForm.interestedProject}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            interestedProject: e.target.value,
                          })
                        }
                        className="w-full text-xs font-sans mt-1 p-2 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-slate-50"
                      >
                        <option value="">None / Custom Initialization</option>
                        {projects.map((p) => (
                          <option key={p.id} value={p.title}>
                            {p.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="text-[10px] font-mono uppercase text-slate-400">
                        Comprehensive Project brief
                      </label>
                      <textarea
                        placeholder="Detail your system wireframe outline and scaling metric targets..."
                        rows={4}
                        required
                        value={contactForm.brief}
                        onChange={(e) =>
                          setContactForm({
                            ...contactForm,
                            brief: e.target.value,
                          })
                        }
                        className="w-full text-xs font-sans mt-1 p-2 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-slate-50 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-slate-900 hover:bg-slate-950 text-white font-mono text-xs font-bold rounded-xl shadow cursor-pointer transition-colors"
                    >
                      DISPATCH CO-SYSTEM PROTOCOL
                    </button>
                  </form>
                </div>
              </div>
            </motion.section>
          </div>
        )}

        {/* -------------------- BLOGS CORRIDOR VIEW -------------------- */}
        {activeTab === "blogs" && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut" as any }}
          >
            <NewsBlog
              blogs={blogs}
              setBlogs={setBlogs}
              addNotification={addNotification}
            />
          </motion.div>
        )}

        {/* -------------------- AI SOLUTIONS / LAB SUITE -------------------- */}
        {(activeTab === "ai-solutions" || activeTab === "ai-lab") && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut" as any }}
          >
            <AiPlayground
              currentTab={activeTab as any}
              setCurrentTab={setActiveTab as any}
              addNotification={addNotification}
            />
          </motion.div>
        )}

        {/* -------------------- ADMINISTRATIVE TELEMETRY PANEL -------------------- */}
        {activeTab === "dashboard" && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, ease: "easeOut" as any }}
          >
            {isAdminAuthenticated ? (
              <AdminDashboard
                applications={applications}
                setApplications={setApplications}
                inquiries={inquiries}
                setInquiries={setInquiries}
                projects={projects}
                setProjects={setProjects}
                blogs={blogs}
                setBlogs={setBlogs}
                reviews={reviews}
                setReviews={setReviews}
                addNotification={addNotification}
              />
            ) : (
              <div className="py-32 px-4 sm:px-6 lg:px-8 bg-slate-50 min-h-screen text-slate-800 flex justify-center items-center">
                <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-xl border border-slate-100 text-center relative z-10">
                  <div className="mx-auto w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center mb-6">
                    <Terminal className="w-5 h-5 text-cyan-300" />
                  </div>
                  <h3 className="text-2xl font-display font-black text-slate-900 mb-2">
                    Restricted Access
                  </h3>
                  <p className="text-slate-500 text-sm mb-6">
                    This area is restricted to co-founders only. Please sign in
                    using your Google work account.
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const form = e.target;
                      const email = form.email.value;
                      const password = form.password.value;
                      if (email === "Support.lathenex@gmail.com" && password === "1+1=$") {
                         setIsAdminAuthenticated(true);
                         setUserToken("admin-mock-token");
                         addNotification(
                          "success",
                          "Identity Verified",
                          "Welcome back. Dashboard decrypted.",
                        );
                      } else {
                         addNotification(
                          "error",
                          "Access Denied",
                          "Invalid credentials.",
                        );
                      }
                    }}
                    className="space-y-4"
                  >
                    <div>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="Admin Email"
                        className="w-full text-sm font-sans p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-slate-50"
                      />
                    </div>
                    <div>
                      <input
                        type="password"
                        name="password"
                        required
                        placeholder="Admin Password"
                        className="w-full text-sm font-sans p-3 border border-slate-200 rounded-lg outline-none focus:border-sky-500 bg-slate-50"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-slate-900 flex items-center justify-center gap-3 hover:bg-slate-950 text-white font-mono font-bold py-3 rounded-lg transition-colors shadow-lg"
                    >
                      Login to Dashboard
                    </button>
                  </form>
                </div>

                {/* Background flourish to look consistent */}
                <div className="fixed inset-0 pointer-events-none isolate z-0">
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-50/50 via-white to-white"></div>
                </div>
              </div>
            )}
          </motion.div>
        )}

        <AnimatePresence>
          {isJobModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="max-w-xl w-full max-h-[90vh] overflow-y-auto"
              >
                {selectedJob ? (
                  /* Dynamic Application form */
                  <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-2xl relative space-y-6">
                    {/* Progress gauge index */}
                    <div className="flex items-center justify-between border-b pb-4 border-slate-100">
                      <div>
                        <span className="text-[9px] font-mono text-sky-600 uppercase font-bold tracking-wider">
                          INTAKE SYSTEM ENGINE
                        </span>
                        <h3 className="text-xl font-display font-black text-slate-900 mt-0.5">
                          {selectedJob.title}
                        </h3>
                      </div>
                      <button
                        onClick={() => setIsJobModalOpen(false)}
                        className="p-1.5 rounded-lg border hover:bg-slate-50 cursor-pointer absolute top-6 right-6"
                      >
                        <X className="w-4 h-4 text-slate-450" />
                      </button>
                    </div>

                    {applyStep === 1 ? (
                      <form onSubmit={handleJobSubmit} className="space-y-4">
                        {/* Step Indicator */}
                        <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 pb-2">
                          <span>STAGE 01: PAYLOAD IDENTITY</span>
                          <span>STAGE 02: SYNC</span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="text-[10px] font-mono uppercase text-slate-450">
                              Full Professional Name
                            </label>
                            <input
                              type="text"
                              required
                              placeholder="e.g. Jane Doe"
                              value={applyForm.fullName}
                              onChange={(e) =>
                                setApplyForm({
                                  ...applyForm,
                                  fullName: e.target.value,
                                })
                              }
                              className="w-full text-xs font-sans mt-1 p-2.5 border border-slate-200 bg-slate-50 rounded-xl outline-none focus:border-sky-500"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] font-mono uppercase text-slate-450">
                              Preferred Email Channel
                            </label>
                            <input
                              type="email"
                              required
                              placeholder="e.g. jane@example.com"
                              value={applyForm.email}
                              onChange={(e) =>
                                setApplyForm({
                                  ...applyForm,
                                  email: e.target.value,
                                })
                              }
                              className="w-full text-xs font-sans mt-1 p-2.5 border border-slate-200 bg-slate-50 rounded-xl outline-none focus:border-sky-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] font-mono uppercase text-slate-450">
                            Portfolio / Github Workspace Repository URL
                            (Optional)
                          </label>
                          <input
                            type="url"
                            placeholder="https://github.com/janedoe"
                            value={applyForm.portfolioUrl}
                            onChange={(e) =>
                              setApplyForm({
                                ...applyForm,
                                portfolioUrl: e.target.value,
                              })
                            }
                            className="w-full text-xs font-sans mt-1 p-2.5 border border-slate-200 bg-slate-50 rounded-xl outline-none focus:border-sky-500"
                          />
                        </div>

                        <div>
                          <label className="text-[10px] font-mono uppercase text-slate-450">
                            Cover Letter brief & System Objectives
                          </label>
                          <textarea
                            required
                            placeholder="Draft a summary of why you prefer working with high refresh parameters..."
                            rows={4}
                            value={applyForm.coverLetter}
                            onChange={(e) =>
                              setApplyForm({
                                ...applyForm,
                                coverLetter: e.target.value,
                              })
                            }
                            className="w-full text-xs font-sans mt-1 p-2.5 border border-slate-200 bg-slate-50 rounded-xl outline-none focus:border-sky-500 resize-none"
                          />
                        </div>

                        {/* Resume drag-or-simulated upload block */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-mono uppercase text-slate-450">
                            Secure Upload S3 Resume (.pdf)
                          </label>
                          <div
                            onClick={handleUploadSimulate}
                            className="p-6 rounded-xl border border-dashed border-slate-350 bg-slate-50 hover:bg-slate-100/50 transition-colors cursor-pointer text-center flex flex-col items-center justify-center gap-1.5"
                          >
                            <Upload className="w-6 h-6 text-sky-500 animate-bounce" />
                            <div className="text-xs font-mono font-semibold">
                              {simulatedResumeFile
                                ? "CHOSEN: " + simulatedResumeFile
                                : "CLICK TO CHOOSE FILE"}
                            </div>
                            <p className="text-[9px] text-slate-400">
                              Verifies in secure local sandbox sandbox-S3
                            </p>
                          </div>
                        </div>

                        <button
                          type="submit"
                          className="w-full py-3 bg-slate-900 hover:bg-slate-950 text-white font-mono text-xs font-bold rounded-xl shadow cursor-pointer transition-colors"
                        >
                          SUBMIT INTAKE VERIFICATION
                        </button>
                      </form>
                    ) : (
                      /* Finalized Success output state */
                      <div className="py-12 text-center text-slate-600 space-y-4">
                        <div className="w-16 h-16 rounded-full bg-green-100 border border-green-200 flex items-center justify-center text-green-600 mx-auto">
                          <Check className="w-8 h-8" />
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-display font-black text-slate-900 text-lg">
                            Transmission Ingested
                          </h4>
                          <p className="text-xs text-slate-400 max-w-sm mx-auto">
                            Our co-founders Anas Shaikh, Rashid Khan, or the
                            recruiting team have received your application.
                            Status is logged in active dashboard.
                          </p>
                        </div>

                        <div className="flex justify-center gap-2 pt-4">
                          <button
                            onClick={() => {
                              setSelectedJob(null);
                              setIsJobModalOpen(false);
                              setActiveTab("home");
                            }}
                            className="px-6 py-2 bg-slate-900 text-white rounded-lg text-xs font-mono font-bold hover:bg-slate-950 transition-colors cursor-pointer w-full mt-2"
                          >
                            Return Home
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : null}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedGalleryProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[250] flex items-center justify-center p-4 bg-slate-900/90 backdrop-blur-md overflow-hidden"
              onClick={() => setSelectedGalleryProject(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 30 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 30 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="max-w-5xl w-full bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl relative flex flex-col max-h-[90vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between p-4 border-b border-slate-800/50">
                  <div>
                    <h3 className="text-lg font-display font-bold text-white">
                      {selectedGalleryProject.title}
                    </h3>
                    <p className="text-xs font-mono text-sky-400 mt-0.5">
                      {selectedGalleryProject.category}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelectedGalleryProject(null)}
                    className="p-2 rounded-lg bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-4 sm:p-6 custom-scrollbar">
                  <div className="space-y-6">
                    {/* Master showcase layout representation */}
                    <div className="rounded-xl border border-slate-800 shadow-lg bg-slate-900 overflow-hidden flex items-center justify-center min-h-64 relative bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-900/30 via-slate-900/40 to-slate-900">
                      <div className="text-4xl sm:text-6xl text-slate-800 font-display font-black tracking-tighter opacity-70 uppercase absolute transform rotate-3">
                        {selectedGalleryProject.title}
                      </div>
                    </div>

                    {/* Grid for gallery wireframes/schematics */}
                    {selectedGalleryProject.galleryImages &&
                      selectedGalleryProject.galleryImages.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {selectedGalleryProject.galleryImages.map((_, i) => (
                            <div
                              key={i}
                              className="rounded-xl border border-slate-800 shadow-md bg-slate-950 flex flex-col items-center justify-center p-12 relative overflow-hidden group"
                            >
                              <div className="text-slate-800 text-xs font-mono mb-2 uppercase opacity-50 group-hover:opacity-100 transition-opacity">
                                Protocol Schematic
                              </div>
                              <Terminal className="text-sky-500/20 w-12 h-12 stroke-[1px] group-hover:scale-110 transition-transform duration-500" />
                            </div>
                          ))}
                        </div>
                      )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedAiProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[300] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
              onClick={() => !isAiAnalyzing && setSelectedAiProject(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="max-w-xl w-full bg-slate-950 border border-slate-800 rounded-2xl shadow-2xl relative overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500"></div>

                <div className="p-6 sm:p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center">
                        <Bot
                          className={`w-5 h-5 text-sky-400 ${isAiAnalyzing ? "animate-pulse" : ""}`}
                        />
                      </div>
                      <div>
                        <h3 className="text-xl font-display font-black text-white">
                          AI Project Analyst
                        </h3>
                        <p className="text-xs font-mono text-slate-400">
                          Gemini 3.5 Pro Architecture Review
                        </p>
                      </div>
                    </div>
                    {!isAiAnalyzing && (
                      <button
                        onClick={() => setSelectedAiProject(null)}
                        className="p-2 bg-slate-900 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="mb-6 p-4 bg-slate-900 rounded-xl border border-slate-800/50">
                    <h4 className="text-xs font-mono uppercase text-slate-500 font-bold mb-1">
                      Target Spec
                    </h4>
                    <p className="text-sm text-slate-300 font-sans">
                      {selectedAiProject.title} — {selectedAiProject.category}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-2 font-mono whitespace-nowrap overflow-hidden text-ellipsis">
                      &gt; {selectedAiProject.description}
                    </p>
                  </div>

                  {isAiAnalyzing ? (
                    <div className="py-8 flex flex-col items-center justify-center space-y-4">
                      <div className="relative w-16 h-16 flex items-center justify-center">
                        <div className="absolute inset-0 border-t-2 border-sky-400 rounded-full animate-spin"></div>
                        <div
                          className="absolute inset-2 border-r-2 border-indigo-500 rounded-full animate-spin"
                          style={{
                            animationDirection: "reverse",
                            animationDuration: "1.5s",
                          }}
                        ></div>
                        <Bot className="w-5 h-5 text-slate-500 animate-pulse" />
                      </div>
                      <p className="text-xs font-mono text-sky-400 animate-pulse">
                        Synthesizing architectural models...
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4 animate-fade-in relative">
                      <div className="absolute left-[11px] top-4 bottom-4 w-px bg-slate-800 z-0"></div>
                      {aiAnalysisResult?.map((point, idx) => (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: idx * 0.15 }}
                          key={idx}
                          className="relative z-10 flex gap-4"
                        >
                          <div className="w-6 h-6 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-sky-400" />
                          </div>
                          <p className="text-sm text-slate-300 leading-relaxed pt-0.5">
                            {point}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* -------------------- LEGAL SUBPAGES -------------------- */}
        {(activeTab === "legal-privacy" ||
          activeTab === "legal-terms" ||
          activeTab === "legal-cookies" ||
          activeTab === "legal-refund") && (
          <div className="py-24 px-4 sm:px-6 lg:px-8 bg-slate-50 min-h-screen text-slate-850">
            <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
              <button
                onClick={() => setActiveTab("home")}
                className="px-3 py-1.5 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-650 hover:bg-slate-50 cursor-pointer"
              >
                ← Back to core
              </button>

              <div className="space-y-1.5 border-b pb-4">
                <span className="font-mono text-xs uppercase text-sky-600 font-bold">
                  LATHENEX // LEGAL SYSTEM
                </span>

                {activeTab === "legal-privacy" && (
                  <h1 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 uppercase">
                    Privacy Policy
                  </h1>
                )}
                {activeTab === "legal-terms" && (
                  <h1 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 uppercase">
                    Terms & Conditions
                  </h1>
                )}
                {activeTab === "legal-cookies" && (
                  <h1 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 uppercase">
                    Cookie Consent Protocol
                  </h1>
                )}
                {activeTab === "legal-refund" && (
                  <h1 className="text-3xl font-display font-extrabold tracking-tight text-slate-900 uppercase">
                    Refund Policy
                  </h1>
                )}

                <span className="text-[10px] text-slate-400 block mt-1">
                  LAST COMPILE REVISION: JUNE 18, 2026 // FRANKFURT CORR
                </span>
              </div>

              {/* Legal Text body parameters */}
              <div className="prose prose-sky text-slate-650 text-xs sm:text-sm leading-relaxed space-y-4 font-sans">
                {activeTab === "legal-privacy" && (
                  <>
                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      What Is This Privacy Policy About?
                    </h2>
                    <p>
                      Lathenex system respects your privacy and is committed to
                      protecting your personal information.
                    </p>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      What Information Do We Collect?
                    </h2>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Name</li>
                      <li>Email address</li>
                      <li>Phone number</li>
                      <li>Business information</li>
                      <li>Website requirements</li>
                      <li>Communication records</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      How Do We Use Your Information?
                    </h2>
                    <p>We use your information to:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Provide web development services</li>
                      <li>Communicate regarding projects</li>
                      <li>Send updates and invoices</li>
                      <li>Improve our services</li>
                      <li>Provide customer support</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      How Do We Protect Your Data?
                    </h2>
                    <p>
                      We implement reasonable security measures to protect your
                      information from unauthorized access.
                    </p>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      Do We Use Third-Party Services?
                    </h2>
                    <p>We may use third-party providers for:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Hosting</li>
                      <li>Analytics</li>
                      <li>Payment processing</li>
                      <li>Communication services</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      Do We Use Cookies?
                    </h2>
                    <p>
                      Our website may use cookies to improve user experience and
                      website performance.
                    </p>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      How Can You Contact Us?
                    </h2>
                    <p>
                      For privacy-related inquiries, contact us through our
                      official website.
                    </p>
                  </>
                )}

                {activeTab === "legal-terms" && (
                  <>
                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      Do You Accept These Terms?
                    </h2>
                    <p>
                      By using our website and services, you agree to these
                      Terms and Conditions.
                    </p>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      What Services Do We Provide?
                    </h2>
                    <p>Lathenex system provides:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Website Design</li>
                      <li>Website Development</li>
                      <li>UI/UX Design</li>
                      <li>AI-Powered Solutions</li>
                      <li>Website Maintenance</li>
                      <li>SEO Services</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      What Are The Client's Responsibilities?
                    </h2>
                    <p>Clients must:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Provide accurate information</li>
                      <li>Supply required content and assets</li>
                      <li>Approve project milestones promptly</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      How Do Payments Work?
                    </h2>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>
                        Projects may require an advance payment before work
                        begins.
                      </li>
                      <li>
                        Final files and ownership may be delivered after full
                        payment is received.
                      </li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      Who Owns The Intellectual Property?
                    </h2>
                    <p>
                      Upon full payment, ownership of the final project
                      transfers to the client unless otherwise agreed.
                    </p>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      What Is Our Limitation Of Liability?
                    </h2>
                    <p>
                      Lathenex system shall not be liable for indirect,
                      incidental, or consequential damages arising from the use
                      of our services.
                    </p>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      Can These Terms Be Modified?
                    </h2>
                    <p>
                      We reserve the right to update these terms at any time.
                    </p>
                  </>
                )}

                {activeTab === "legal-cookies" && (
                  <>
                    <p>
                      We use minimal, high-frequency, non-identifying browser
                      memory tokens (commonly called Local Storage cookies) to
                      monitor active telemetry layouts and process local
                      dark/light adaptive dashboard settings.
                    </p>
                    <p className="font-bold text-slate-900 mt-4">
                      1. How Can I Opt-Out?
                    </p>
                    <p>
                      By accepting standard consent notices, you authorize us to
                      cache lightweight layout preferences. If you reject
                      consent, strict storage overrides are applied instantly.
                    </p>
                  </>
                )}

                {activeTab === "legal-refund" && (
                  <>
                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      What Is Our Refund Policy?
                    </h2>
                    <p>
                      At lathenex system customer satisfaction is important to
                      us.
                    </p>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      Who Is Eligible For A Refund?
                    </h2>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>
                        Refund requests must be submitted within{" "}
                        <strong>3 calendar days</strong> from the date of
                        payment.
                      </li>
                      <li>
                        Refunds apply only if the project has not progressed
                        beyond the initial planning and design phase.
                      </li>
                      <li>
                        Custom development work, completed milestones,
                        third-party purchases, domain registrations, hosting
                        fees, and software licenses are non-refundable.
                      </li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      How Can I Request A Refund?
                    </h2>
                    <p>Send an email with:</p>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Your name</li>
                      <li>Project details</li>
                      <li>Payment receipt</li>
                      <li>Reason for refund request</li>
                    </ul>

                    <h2 className="text-xl font-bold text-slate-900 mt-6 mb-2">
                      How Long Does It Take To Process A Refund?
                    </h2>
                    <p>
                      Approved refunds are processed within{" "}
                      <strong>7–14 business days</strong> through the original
                      payment method.
                    </p>
                  </>
                )}
              </div>

              <div className="pt-6 border-t border-slate-200 text-[10px] font-mono text-slate-400">
                LATHENEX SECURITY GROUP // AUTHENTICATED DEPT
              </div>
            </div>
          </div>
        )}

        {/* -------------------- ABOUT US PAGE -------------------- */}
        {activeTab === "about" && (
          <div className="py-24 px-4 sm:px-6 lg:px-8 min-h-screen">
            <div className="max-w-4xl mx-auto space-y-12 animate-fade-in">
              <div className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight">
                  About Us
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Driving digital transformation through robust engineering and
                  modern design.
                </p>
              </div>

              <div className="glass-card rounded-2xl p-8 sm:p-12 border border-slate-200">
                <div className="prose prose-sky prose-lg max-w-none text-slate-700">
                  <p>
                    <strong>Lathenex system</strong> is an web development
                    agency focused on creating premium digital experiences for
                    ambitious businesses. We combine modern design, advanced
                    development, and innovative technology to help brands
                    establish a strong online presence.
                  </p>

                  <h3 className="text-slate-900 font-display mt-8">
                    Our Mission:
                  </h3>
                  <p>
                    To build high-performance websites that help businesses grow
                    faster, connect with customers, and stand out in a
                    competitive digital world.
                  </p>

                  <h3 className="text-slate-900 font-display mt-8">
                    Our Vision:
                  </h3>
                  <p>
                    To become a trusted global partner for businesses seeking
                    cutting-edge web solutions and digital transformation.
                  </p>

                  <h3 className="text-slate-900 font-display mt-8">
                    Leadership Team:
                  </h3>
                  <ul>
                    <li>
                      <strong>Anas Shaikh</strong> – Co-Founder
                    </li>
                    <li>
                      <strong>Rashid Khan</strong> – Co-Founder
                    </li>
                    <li>
                      <strong>Shoyeb</strong> – Chief Marketing Officer (CMO)
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* -------------------- TEAM PAGE -------------------- */}
        {activeTab === "team" && (
          <div className="py-24 px-4 sm:px-6 lg:px-8 min-h-screen">
            <div className="max-w-5xl mx-auto space-y-16 animate-fade-in">
              <div className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight">
                  Our Team
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  The engineers, strategists, and designers building the future
                  of the web.
                </p>
              </div>

              <div className="space-y-12">
                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900 mb-6 border-b border-slate-200 pb-2">
                    Co-Founders
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="glass-card rounded-xl p-6 border border-slate-200 flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 flex-shrink-0 text-xl font-bold font-display">
                        AS
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">
                          Anas Shaikh
                        </h3>
                        <p className="text-sky-600 font-medium mb-3">
                          Co-Founder & Web Strategy Lead
                        </p>
                        <p className="text-sm text-slate-600">
                          Driving the vision and strategic implementation of
                          high-performance web solutions.
                        </p>
                      </div>
                    </div>

                    <div className="glass-card rounded-xl p-6 border border-slate-200 flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full bg-sky-100 flex items-center justify-center text-sky-600 flex-shrink-0 text-xl font-bold font-display">
                        RK
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">
                          Rashid Khan
                        </h3>
                        <p className="text-sky-600 font-medium mb-3">
                          Co-Founder & Technical Director
                        </p>
                        <p className="text-sm text-slate-600">
                          Architecting scalable backends and autonomous digital
                          infrastructure.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-display font-bold text-slate-900 mb-6 border-b border-slate-200 pb-2">
                    Leadership
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="glass-card rounded-xl p-6 border border-slate-200 flex items-start gap-4">
                      <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 flex-shrink-0 text-xl font-bold font-display">
                        SH
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-slate-900 mb-1">
                          Shoyeb
                        </h3>
                        <p className="text-slate-500 font-medium mb-3">
                          Chief Marketing Officer (CMO)
                        </p>
                        <p className="text-sm text-slate-600">
                          Leading global growth, brand positioning, and market
                          penetration strategies.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* -------------------- REVIEW HUB PAGE -------------------- */}
        {activeTab === "reviews" && (
          <div className="py-24 px-4 sm:px-6 lg:px-8 min-h-screen">
            <div className="max-w-6xl mx-auto space-y-12 animate-fade-in">
              <div className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight">
                  Review Hub
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Testimonials and feedback from our enterprise partners and clients.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reviews.map((rev) => (
                  <div key={rev.id} className="glass-card rounded-xl p-8 border border-slate-200 shadow-sm flex flex-col justify-between">
                    <div>
                      <div className="flex text-amber-400 mb-4">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className={`w-5 h-5 ${i < rev.rating ? "fill-current" : "text-slate-200 fill-current"}`} viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                        ))}
                      </div>
                      <p className="text-slate-700 font-sans italic mb-6 leading-relaxed">
                        "{rev.text}"
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      {rev.avatar ? (
                        <img src={rev.avatar} alt={rev.name} className="w-12 h-12 rounded-full object-cover border border-slate-200" />
                      ) : (
                        <div className="w-12 h-12 rounded-full border border-sky-400/20 bg-slate-900 flex items-center justify-center text-xs text-white font-mono">
                          {rev.name.split(' ').map((n: string) => n[0]).join('').slice(0, 2).toUpperCase()}
                        </div>
                      )}
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{rev.name}</h4>
                        <p className="text-xs text-slate-500 font-medium">{rev.role}</p>
                        <p className="text-xs text-sky-600 font-bold">{rev.company}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* -------------------- ROADMAP (FUTURE PROJECTS) PAGE -------------------- */}
        {activeTab === "future-projects" && (
          <div className="py-24 px-4 sm:px-6 lg:px-8 min-h-screen">
            <div className="max-w-5xl mx-auto space-y-12 animate-fade-in">
              <div className="text-center space-y-4">
                <h1 className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight">
                  System Roadmap
                </h1>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Upcoming skunkworks experiments, multi-agent frameworks, and beta projects.
                </p>
              </div>
              <div className="space-y-6">
                {INITIAL_FUTURE_PROJECTS.map((proj) => (
                  <div key={proj.id} className="glass-card rounded-2xl p-6 md:p-8 border border-slate-200 shadow-sm">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="md:w-1/4 flex-shrink-0">
                        <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
                          <div className="w-full h-full flex items-center justify-center text-slate-400 bg-slate-100 flex-col gap-2">
                            <span className="font-mono text-xs uppercase font-bold tracking-widest">{proj.stage}</span>
                            <span className="font-mono text-[10px] text-slate-400">{proj.progress}%</span>
                          </div>
                        </div>
                      </div>
                      <div className="md:w-3/4 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-2">
                          <span className={`px-2 py-1 text-[9px] font-mono font-bold uppercase rounded border ${proj.stage === "Concept" ? "bg-amber-50 text-amber-600 border-amber-200" : proj.stage === "In Development" ? "bg-sky-50 text-sky-600 border-sky-200" : "bg-emerald-50 text-emerald-600 border-emerald-200"}`}>
                            {proj.stage}
                          </span>
                          <span className="text-xs font-mono text-slate-400">ETA: {proj.releaseDate}</span>
                        </div>
                        <h3 className="text-2xl font-display font-bold text-slate-900 mb-2">{proj.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed font-sans mb-4 max-w-2xl">{proj.description}</p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-2 py-1 bg-slate-50 border border-slate-200 rounded text-[10px] font-mono text-slate-500 font-bold">
                              {proj.type}
                            </span>
                            <span className="px-2 py-1 bg-slate-50 border border-slate-200 rounded text-[10px] font-mono text-slate-500 font-bold">
                              {proj.backers} Backers
                            </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* CAREER PAGE */}
        {activeTab === "career" && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" as any }}
            className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24 text-slate-800 view-min-h"
          >
            <div className="mb-10 text-center">
              <h1 className="text-4xl font-display font-extrabold tracking-tight text-slate-900 mb-4 uppercase">
                JOIN LATHENEX SYSTEM AGENCY
              </h1>
              <p className="text-slate-500 font-sans max-w-2xl mx-auto">
                Submit your application details below. Our HR team will contact
                you.
                <br />
                <span className="text-xs mt-1 block">
                  (Agar kisi ko bhi Lathenex System Agency mein kaam karna ho,
                  toh kripya yahan apni details dein.)
                </span>
              </p>
            </div>

            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200">
              <motion.form
                onSubmit={(e) => {
                  e.preventDefault();
                  addNotification(
                    "success",
                    "Application Submitted",
                    "Our HR team will reach out to you shortly.",
                  );
                  setActiveTab("home");
                }}
                className="space-y-6"
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: {
                    transition: {
                      staggerChildren: 0.1,
                    },
                  },
                }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0 },
                    }}
                    className="space-y-2"
                  >
                    <label className="text-xs font-mono font-bold text-slate-700 uppercase">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full p-3 border border-slate-300 rounded-xl bg-slate-50 focus:border-sky-500 focus:bg-white focus:outline-none transition-colors text-sm"
                      placeholder="Enter your full name"
                    />
                  </motion.div>
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      show: { opacity: 1, y: 0 },
                    }}
                    className="space-y-2"
                  >
                    <label className="text-xs font-mono font-bold text-slate-700 uppercase">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full p-3 border border-slate-300 rounded-xl bg-slate-50 focus:border-sky-500 focus:bg-white focus:outline-none transition-colors text-sm"
                      placeholder="user@domain.com"
                    />
                  </motion.div>
                </div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                  className="space-y-2"
                >
                  <label className="text-xs font-mono font-bold text-slate-700 uppercase">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    className="w-full p-3 border border-slate-300 rounded-xl bg-slate-50 focus:border-sky-500 focus:bg-white focus:outline-none transition-colors text-sm"
                    placeholder="+91 00000 00000"
                  />
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                  className="space-y-2"
                >
                  <label className="text-xs font-mono font-bold text-slate-700 uppercase">
                    Desired Role / Department
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-3 border border-slate-300 rounded-xl bg-slate-50 focus:border-sky-500 focus:bg-white focus:outline-none transition-colors text-sm"
                    placeholder="e.g. Frontend Developer, UI Designer"
                  />
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                  className="space-y-2"
                >
                  <label className="text-xs font-mono font-bold text-slate-700 uppercase">
                    Why do you want to join us? / Zaroori Details
                  </label>
                  <textarea
                    required
                    rows={4}
                    className="w-full p-3 border border-slate-300 rounded-xl bg-slate-50 focus:border-sky-500 focus:bg-white focus:outline-none transition-colors text-sm resize-none"
                    placeholder="Explain why you are a great fit..."
                  ></textarea>
                </motion.div>

                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                  className="pt-4 border-t border-slate-100"
                >
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-sky-600 hover:bg-sky-700 text-white font-mono text-sm font-bold rounded-xl transition-colors cursor-pointer"
                  >
                    Submit Application / Submit Karein
                  </button>
                </motion.div>
              </motion.form>
            </div>
          </motion.div>
        )}
      </main>

      <div className="relative z-10">
        <FaqSection
          onInquirySubmit={async (data) => {
            const newInbound: ClientInquiry = {
              id: `inq-${Date.now()}`,
              name: data.name,
              email: data.email,
              company: data.company,
              projectBrief: data.projectBrief,
              budget: data.budget,
              date: new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              }),
              status: "Unread",
            };
            try {
              await fetch("/api/inquiries", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(newInbound),
              });
              setInquiries((prev) => [newInbound, ...prev]);
              addNotification(
                "info",
                "Inquiry Dispatched",
                "Your question was routed to our remote dispatchers.",
              );
            } catch (err) {
              console.error(err);
              addNotification("error", "Error", "Failed to dispatch inquiry.");
            }
          }}
        />
      </div>

      {/* 3. DYNAMIC FOOTER */}
      <footer className="relative bg-slate-900 text-slate-400 border-t border-slate-950 pt-16 pb-8 z-10 font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Brand block */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 text-white font-display text-lg font-bold">
              <BrandLogo
                size={32}
                className="text-white hover:scale-115 transition-transform duration-300"
              />
              <span>LATHENEX</span>
            </div>
            <p className="text-xs text-slate-450 leading-relaxed max-w-sm font-sans">
              Reconstructing enterprise web interfaces as fast, immersive
              digital tools. Powered by server-side Gemini intelligence and
              first-principles graphics craft.
            </p>
            {/* Social connections */}
            <div className="flex gap-4 pt-2 text-slate-500">
              <span className="hover:text-white cursor-pointer">
                <Facebook className="w-4 h-4" />
              </span>
              <span className="hover:text-white cursor-pointer">
                <Twitter className="w-4 h-4" />
              </span>
              <span className="hover:text-white cursor-pointer">
                <Linkedin className="w-4 h-4" />
              </span>
              <span className="hover:text-white cursor-pointer">
                <Github className="w-4 h-4" />
              </span>
            </div>
          </div>

          {/* Quick links */}
          <div className="md:col-span-2 space-y-3 text-xs">
            <h4 className="text-white font-bold font-mono tracking-wide uppercase text-[10px]">
              Solutions
            </h4>
            <ul className="space-y-2 font-sans text-slate-450">
              <li>
                <button
                  onClick={() => {
                    setActiveTab("ai-solutions");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-white"
                >
                  ROI Calculator
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab("ai-lab");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-white"
                >
                  Skunkworks Lab
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab("career");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-white"
                >
                  Career Portal
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab("home");
                    setTimeout(() => {
                      document
                        .getElementById("projects")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }, 150);
                  }}
                  className="hover:text-white"
                >
                  Case Portfolio
                </button>
              </li>
            </ul>
          </div>

          {/* Legal pages */}
          <div className="md:col-span-3 space-y-3 text-xs">
            <h4 className="text-white font-bold font-mono tracking-wide uppercase text-[10px]">
              Legal Terms
            </h4>
            <ul className="space-y-2 font-sans text-slate-450">
              <li>
                <button
                  onClick={() => {
                    setActiveTab("legal-privacy");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-white"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab("legal-terms");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-white"
                >
                  Terms & Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab("legal-cookies");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-white"
                >
                  Cookie Consent Protocol
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveTab("legal-refund");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="hover:text-white"
                >
                  Refund Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter block */}
          <form
            onSubmit={handleNewsletterSubmit}
            className="md:col-span-3 space-y-3 text-xs"
          >
            <h4 className="text-white font-bold font-mono tracking-wide uppercase text-[10px]">
              Research Briefings
            </h4>
            <p className="text-[11px] text-slate-450 font-sans leading-relaxed">
              We compile deep tech wireframe papers quarterly. Subscribe to
              active dispatch list.
            </p>
            <div className="flex gap-1">
              <input
                type="email"
                placeholder="Secure email..."
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="p-2 border border-slate-700 bg-slate-950 text-white rounded text-xs w-full focus:outline-none focus:border-sky-500"
              />
              <button
                type="submit"
                className="p-2 bg-sky-550 hover:bg-sky-600 text-white rounded font-mono font-bold shrink-0 cursor-pointer"
              >
                Ingest
              </button>
            </div>
          </form>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-slate-800 text-center text-[10px] font-mono text-slate-500 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
          <span>
            © 2026 LATHENEX SYSTEM AGENCY // ALL LEDGER STATES PROTECTED IN
            FRANKFURT
          </span>
          <span>CRAFTED UNDER FIRST PRINCIPLES SYSTEM SPECIFICATIONS</span>
        </div>
      </footer>

      {/* 4. FLOATING NOTIFICATION / TOAST CENTER */}
      <div className="fixed bottom-6 left-6 z-[100] w-full max-w-sm space-y-3 pointer-events-none">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`p-4 rounded-xl border shadow-lg flex items-start gap-3 pointer-events-auto bg-slate-900 text-white animate-slide-in relative overflow-hidden ${
              toast.type === "success"
                ? "border-sky-500/20"
                : toast.type === "error"
                  ? "border-rose-500/20"
                  : toast.type === "warning"
                    ? "border-amber-500/20"
                    : "border-slate-800"
            }`}
          >
            {/* Type badge status glows */}
            <div
              className={`absolute top-0 left-0 w-1.5 h-full ${
                toast.type === "success"
                  ? "bg-sky-500"
                  : toast.type === "error"
                    ? "bg-rose-500 animate-pulse"
                    : toast.type === "warning"
                      ? "bg-amber-500"
                      : "bg-slate-500"
              }`}
            ></div>

            <div className="shrink-0 mt-0.5">
              {toast.type === "success" && (
                <CheckCircle2 className="w-5 h-5 text-sky-400" />
              )}
              {toast.type === "error" && (
                <ShieldAlert className="w-5 h-5 text-rose-400" />
              )}
              {toast.type === "warning" && (
                <AlertCircle className="w-5 h-5 text-amber-400" />
              )}
              {toast.type === "info" && (
                <Info className="w-5 h-5 text-slate-400" />
              )}
            </div>

            <div className="flex-1 pr-4">
              <div className="text-xs font-bold font-mono tracking-tight text-white">
                {toast.title}
              </div>
              <p className="text-[10.5px] text-slate-350 leading-relaxed font-sans mt-0.5">
                {toast.message}
              </p>
              <div className="text-[8px] font-mono text-slate-500 mt-1.5">
                TIME LOGGED: {toast.timestamp}
              </div>
            </div>

            <button
              onClick={() => removeNotification(toast.id)}
              className="absolute top-2.5 right-2.5 p-0.5 rounded text-slate-500 hover:text-white"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>

      {/* 5. STICKY PULSING WHATSAPP SUPPORT BUTTON */}
      <a
        href="https://wa.me/919934767378"
        target="_blank"
        rel="noreferrer"
        onClick={() =>
          addNotification(
            "info",
            "WhatsApp Bridge Ingest",
            "Transitioning user thread context to remote telephone support channels...",
          )
        }
        className="fixed bottom-6 right-6 z-50 p-4 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all outline-none animate-pulse-slow ring-4 ring-emerald-500/10 flex items-center justify-center cursor-pointer"
        title="Direct Developer Support"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          className="w-5 h-5"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>

      {/* 6. COOKIE POLICY NOTICE BANNER */}
      {cookieSettings === "visible" && (
        <div className="fixed bottom-6 left-6 right-6 sm:left-auto sm:right-28 z-50 max-w-sm p-5 bg-slate-900 border border-slate-800 text-white rounded-2xl shadow-xl space-y-4 block animate-slide-in">
          <div className="flex gap-2.5">
            <Info className="w-5 h-5 text-sky-450 shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold font-mono uppercase tracking-tight text-white">
                Browser Memory Token
              </div>
              <p className="text-[10px] text-slate-350 leading-relaxed font-sans mt-1">
                We utilize non-tracking local ledger caches to optimize fluid
                layout transitions and process telemetry analytics. Review our
                cookie standard policy.
              </p>
            </div>
          </div>

          <div className="flex gap-2 justify-end">
            <button
              onClick={() => handleCookieConsent("rejected")}
              className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-[10px] font-mono font-bold rounded-lg text-slate-300 transition-colors cursor-pointer"
            >
              Reject All
            </button>
            <button
              onClick={() => handleCookieConsent("accepted")}
              className="px-4 py-1.5 bg-sky-550 hover:bg-sky-600 text-[10px] font-mono font-bold rounded-lg text-white transition-colors cursor-pointer"
            >
              Accept All
            </button>
          </div>
        </div>
      )}
      <FloatingChat />
    </div>
  );
}
