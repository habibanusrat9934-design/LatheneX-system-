import {
  Project,
  TeamMember,
  JobOpening,
  BlogPost,
  FutureProject,
  Review,
} from "./types";

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "proj-shoman",
    title: "Shoman Real Estate",
    category: "Real Estate",
    industry: "Real Estate",
    description:
      "Designed a premium real estate platform for Shoman consultants, featuring immersive high-resolution property galleries and personalized client discovery workflows.",
    beforeState: "Static listings, slow loading times, lack of premium feel.",
    afterState:
      "Immersive property tours, instant gallery rendering, luxury aesthetic.",
    metric: "+120% Client Inquiry Rate",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
    technologies: ["React", "Tailwind CSS", "Vite", "Framer Motion"],
    url: "https://shomanrealestate.lovable.app",
  },
  {
    id: "proj-kayode",
    title: "Kayode Fitness",
    category: "Fitness",
    industry: "Fitness & Health",
    description:
      "Built a commercial gym equipment e-commerce and showcase platform. Providing gym setup consultation and fluid interactive inventory access.",
    beforeState: "Offline catalogs, heavy WhatsApp manual workflows.",
    afterState:
      "Digital streamlined showroom, direct WhatsApp lead integration, instant catalog browsing.",
    metric: "3x Direct Sale Conversions",
    image:
      "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80",
    technologies: ["React", "Motion API", "Tailwind CSS"],
    url: "https://kayodefitnessgym.lovable.app",
  },
  {
    id: "proj-athalon",
    title: "Athalon Fitness Gym",
    category: "Fitness",
    industry: "Fitness & Health",
    description:
      "Developed a high-energy performance facility platform emphasizing discipline. Introduced online free assessments and dynamic transformation showcases.",
    beforeState: "No online presence, difficult lead generation.",
    afterState:
      "High-adrenaline landing experience, automated assessment funnels.",
    metric: "+200% Assessment Bookings",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    technologies: ["React 19", "Tailwind v4", "Lucide Icons"],
    url: "https://athalongym.lovable.app",
  },
  {
    id: "proj-family-bazaar",
    title: "The Family Bazaar",
    category: "Grocery Store",
    industry: "Retail & Grocery",
    description:
      "A comprehensive digital storefront and grocery exploration platform for a leading family marketplace, providing real-time inventory and rich vibrant catalogs.",
    beforeState: "Standard brick and mortar constraints.",
    afterState:
      "Vibrant online digital cart exploration and family-focused UI.",
    metric: "Expanded Digital Footprint",
    image:
      "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80",
    technologies: ["React", "Framer Motion", "Tailwind CSS"],
    url: "",
  },
  {
    id: "proj-fashion-hub",
    title: "Vogue Fashion Hub",
    category: "Fashion",
    industry: "Fashion & Apparel",
    description:
      "Developed a high-end luxury fashion e-commerce storefront with immersive 3D product previews and AI-driven style recommendations.",
    beforeState: "Slow load times, limited imagery, zero personalization.",
    afterState:
      "Lightning-fast media delivery, hyper-personalized feeds, luxury micro-interactions.",
    metric: "+65% Average Order Value",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
    technologies: ["React", "Three.js", "Tailwind CSS", "Gemini API"],
    url: "",
  },
  {
    id: "proj-1",
    title: "Aetheris FinTech Node",
    category: "Finance",
    industry: "Financial Technology",
    description:
      "Reconstructed the core trading platform for a Swiss-based digital asset conglomerate, deploying custom high-frequency rendering pipelines and GPU-accelerated order books.",
    beforeState:
      "Lagging dashboard, 4.2s paint cycles, poor mobile frame scaling.",
    afterState:
      "Sub-millisecond data canvas updates, 120fps fluid visual states, 99.8% customer retention increase.",
    metric: "-78% Paint Latency",
    image:
      "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&w=800&q=80",
    technologies: ["React 19", "WebAssembly", "Tailwind v4", "Web Audio Synth"],
    galleryImages: [
      "https://images.unsplash.com/photo-1642543348745-03b1219733d9?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1620321023374-d1a68fbc720d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "proj-2",
    title: "OmniAgent Core Gateway",
    category: "AI Solutions",
    industry: "Logistics & Supply Chain",
    description:
      "Created a multi-agent orchestrator for a global supply logistics enterprise, replacing manual dispatch tracking with autonomous decision loops and conversational diagnostics.",
    beforeState:
      "Manual spreadsheets, 18-minute response delay, disconnected route analytics.",
    afterState:
      "Fully autonomous route correction, instant neural chat summary logs, offline fallback capability.",
    metric: "92% Automation Rate",
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    technologies: [
      "Gemini API SDK",
      "NodeJS Workspace",
      "Interactive Canvas",
      "Vector Store",
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80",
    ],
  },
  {
    id: "proj-3",
    title: "Vela Healthcare Portal",
    category: "Healthcare",
    industry: "Healthcare Technology",
    description:
      "Designed and engineered an ultra-accessible medical practitioner platform prioritizing extreme low-latency record fetches and intuitive triage visualization workflows.",
    beforeState:
      "Baffling interface, rigid multi-page redirects, failing font contrast targets.",
    afterState:
      "Elegant responsive glass board, single-view workspace architecture, WCAG 2.2 Compliant.",
    metric: "+140% Daily Practitioner Speed",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    technologies: [
      "Light-Dark Adaptor",
      "Plus Jakarta Sans",
      "D3 Transitions",
      "IndexedDB Cache",
    ],
    galleryImages: [
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=800&q=80",
      "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80",
    ],
  },
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Serena Thorne",
    role: "VP of Product Engineering",
    company: "Volt-Aether Global",
    rating: 5,
    text: "Lathenex did not just rebuild our interface; they transcended what we believed was possible on the web. Their 120fps UI feels faster than solid-disk state applications.",
    avatar:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80",
  },
  {
    id: "rev-2",
    name: "Devon Kincaid",
    role: "Founder & CEO",
    company: "NovaCore AI Labs",
    rating: 5,
    text: "Their mastery of Gemini agent architecture combined with world-class visual motion styling gave our venture-backed SaaS the premium feel we needed to close our $25M Series B.",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80",
  },
  {
    id: "rev-3",
    name: "Hanae Yoshimoto",
    role: "Principal Creative Director",
    company: "Sora Interactive Group",
    rating: 5,
    text: "Enterprise software is notoriously boring—but Lathenex builds interfaces that make you smile. Every glass micro-interaction and custom transition is a work of digital art.",
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&h=120&q=80",
  },
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: "team-cofounder-1",
    name: "Anas Shaikh",
    role: "Co-Founder & Managing Director",
    bio: "Visionary product strategist leading Lathenex product architecture and international client deliveries. Anas coordinates global UI innovations and system performance metrics.",
    skills: [
      "Strategic Growth",
      "Product Orchestration",
      "UI Architecture",
      "Client Partnerships",
    ],
    avatar: "",
    phone: "9934767378, 9082840039",
    socials: { linkedin: "https://linkedin.com", github: "https://github.com" },
  },
  {
    id: "team-cofounder-2",
    name: "Rashid Khan",
    role: "Co-Founder & Chief Technology Officer",
    bio: "Lead system visionary orchestrating cloud infrastructures, micro-frontends, and high-performance WebGL rendering pipelines built to scale to millions of concurrent sessions.",
    skills: [
      "Cyber Systems",
      "Cloud Native Stack",
      "3D Graphics Rendering",
      "Neural Engineering",
    ],
    avatar: "",
    phone: "9172472066",
    socials: { linkedin: "https://linkedin.com", github: "https://github.com" },
  },
];

export const INITIAL_JOBS: JobOpening[] = [
  {
    id: "job-1",
    title: "AI Native Frontend Engineer",
    department: "Engineering",
    location: "Remote (Anywhere)",
    type: "Full-time",
    salary: "$140k - $190k + Equity",
    description:
      "We are looking for a structural graphics wizard to build high-performance canvas systems, rich multi-agent layouts, and responsive state managers powered by the Gemini SDK.",
    requirements: [
      "3+ years React and deep TypeScript expertise.",
      "Proficiency in Framer Motion, HTML5 Canvas, or CSS custom paint.",
      "Enthusiasm for building zero-fallback production systems.",
      "Experience optimizing client-side memory footprint.",
    ],
    benefits: [
      "Unlimited Wellness Support and annual learning credits.",
      "State-of-the-art spatial workspace delivery.",
      "Twice-annual global retreat meetups (Tokyo & Zurich).",
    ],
  },
  {
    id: "job-2",
    title: "Lead Interaction Architect",
    department: "Design",
    location: "Zurich, CH / Hybrid",
    type: "Full-time",
    salary: "CHF 130k - CHF 170k",
    description:
      "Join us to dictate the spatial grid and visual language of enterprise dashboards. You will build user-flows that feel responsive, lightweight, and cinematic.",
    requirements: [
      "Portfolio displaying custom fluid scroll mechanics and typography pairings.",
      "Deep mastery of Figma + direct reactive React/Tailwind prototyping.",
      "Exceptional architectural focus on enterprise visual trust.",
    ],
    benefits: [
      "Premium private health insurance contribution.",
      "Beautiful alpine creative studio workspace allotment.",
      "Flexible parent/caregiver sabbatical leaves.",
    ],
  },
  {
    id: "job-3",
    title: "AI Core Agent & Systems Engineer",
    department: "AI & Research",
    location: "Remote (EST / CET)",
    type: "Contract",
    salary: "$110/hr - $155/hr",
    description:
      "Help us build specialized, autonomous client integrations utilizing generative models, retrieval architectures (RAG), and recursive task planning structures.",
    requirements: [
      "Deep conceptual understanding of multi-modal generative agents.",
      "Working knowledge of server-side Node, Express, and streaming REST responses.",
      "Ability to quickly write high-fidelity diagnostic tools.",
    ],
    benefits: [
      "Direct contribution to cutting-edge Lathenex open core.",
      "Flexible workload contract cycles.",
      "Modern workspace equipment subscription.",
    ],
  },
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: "blog-1",
    title: "Why Every Business Needs a Professional Website in 2026",
    excerpt:
      "In a highly competitive digital world, a professional web presence is no longer optional.",
    content:
      "A professional website acts as your 24/7 digital storefront. It builds trust, establishes authority, and provides a centralized platform for your marketing efforts. In 2026, user expectations for performance, accessibility, and design are higher than ever. Investing in a high-quality website ensures you don't lose potential clients to competitors with better digital experiences.",
    category: "Web Strategy",
    date: "June 20, 2026",
    readTime: "4 min read",
    author: "Anas Shaikh",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
    likes: 124,
  },
  {
    id: "blog-2",
    title: "AI-Powered Websites: The Future of Digital Experiences",
    excerpt:
      "Integrating artificial intelligence to create smarter, personalized, and efficient web platforms.",
    content:
      "Artificial Intelligence is transforming how users interact with websites. From intelligent chatbots that handle customer service dynamically to personalized content delivery networks that adapt in real-time, AI-powered websites offer hyper-personalized experiences. These systems analyze behavioral data to optimize conversions, making the web not just interactive, but intuitive.",
    category: "AI Technologies",
    date: "June 15, 2026",
    readTime: "6 min read",
    author: "Rashid Khan",
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=800&q=80",
    likes: 215,
  },
  {
    id: "blog-3",
    title: "How Fast Loading Websites Increase Conversions",
    excerpt:
      "Performance is revenue. How milliseconds of load time directly impact your bottom line.",
    content:
      "If your website takes more than 3 seconds to load, you are losing over 40% of your visitors. Speed is a critical factor for both user experience and search engine optimization. Fast loading websites reduce bounce rates, increase session durations, and significantly boost conversion rates. We explore the structural optimization techniques—from asset delivery networks to modern framework render tracking—that make modern sites instantly accessible.",
    category: "Web Performance",
    date: "June 10, 2026",
    readTime: "5 min read",
    author: "Shoyeb",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    likes: 189,
  },
  {
    id: "blog-4",
    title: "Top Web Design Trends for 2026",
    excerpt:
      "Minimalism, 3D elements, and glassmorphism: What visual treatments are defining the year.",
    content:
      "The aesthetic of the web is constantly evolving. In 2026, we are seeing a shift towards high-performance minimalistic designs accented with complex 3D rendering and glassmorphism. Dark mode is no longer an alternative, but often the default, with high-contrast neon accents guiding user actions. We break down the design philosophies that are separating premium brands from the noise.",
    category: "Design Craft",
    date: "June 05, 2026",
    readTime: "8 min read",
    author: "Anas Shaikh",
    image:
      "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80", // Modern UI UI
    likes: 147,
  },
];

export const INITIAL_FUTURE_PROJECTS: FutureProject[] = [
  {
    id: "fut-1",
    title: "Project NeuralMesh Compiler",
    type: "SaaS",
    stage: "In Development",
    progress: 74,
    description:
      "A system that compiles semantic, high-level Figma descriptions directly into sub-millisecond, responsive React components with custom optimized Tailwind v4 styling classes automatically applied.",
    releaseDate: "Q4 2026",
    backers: 1250,
  },
  {
    id: "fut-2",
    title: "Aura Interactive WebGL Engine",
    type: "Experimental",
    stage: "Alpha",
    progress: 45,
    description:
      "A futuristic rendering environment running entirely in client memories. It uses local browser threads to render fluid dynamics and dynamic particle fields without generating any CPU thermal bottlenecks.",
    releaseDate: "Q1 2027",
    backers: 840,
  },
  {
    id: "fut-3",
    title: "Quantum Ledger Pipeline",
    type: "SaaS",
    stage: "Concept",
    progress: 15,
    description:
      "Ultra-secure, client-verifiable cryptographically signed data streams facilitating fully distributed, lag-free system state replication across thousands of concurrent workspace views.",
    releaseDate: "Q3 2027",
    backers: 310,
  },
];
