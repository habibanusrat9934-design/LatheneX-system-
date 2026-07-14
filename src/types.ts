export type ActiveTab =
  | "home"
  | "about"
  | "services"
  | "projects"
  | "team"
  | "reviews"
  | "career"
  | "future-projects"
  | "blogs"
  | "contact"
  | "ai-solutions"
  | "ai-lab"
  | "dashboard"
  | "legal-privacy"
  | "legal-terms"
  | "legal-cookies"
  | "legal-refund";

export interface Project {
  id: string;
  title: string;
  category: string;
  industry?: string;
  description: string;
  beforeState: string;
  afterState: string;
  metric: string;
  image: string;
  technologies: string[];
  galleryImages?: string[];
  url?: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  company: string;
  rating: number;
  text: string;
  avatar: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  skills: string[];
  avatar: string;
  socials: { twitter?: string; linkedin?: string; github?: string };
  phone?: string;
}

export interface JobOpening {
  id: string;
  title: string;
  department: "Engineering" | "Design" | "AI & Research" | "Product";
  location: string;
  type: "Full-time" | "Contract" | "Remote";
  salary: string;
  description: string;
  requirements: string[];
  benefits: string[];
}

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  fullName: string;
  email: string;
  resumeName: string;
  coverLetter: string;
  portfolioUrl?: string;
  appliedDate: string;
  status: "Pending" | "Reviewing" | "Accepted" | "Rejected";
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  likes: number;
}

export interface FutureProject {
  id: string;
  title: string;
  type: "SaaS" | "AI Model" | "Hardware" | "Experimental";
  stage: "Concept" | "In Development" | "Alpha" | "Beta";
  progress: number;
  description: string;
  releaseDate: string;
  backers: number;
}

export interface AgencyStats {
  totalClients: number;
  activeProjects: number;
  monthlyRevenue: number;
  clientGrowthPercent: number;
  revenueGrowthPercent: number;
  satisfactionRate: number;
}

export interface ClientInquiry {
  id: string;
  name: string;
  email: string;
  company: string;
  projectBrief: string;
  budget: string;
  interestedProject?: string;
  date: string;
  status: "Unread" | "Replied" | "Archived";
}

export interface ToastNotification {
  id: string;
  type: "success" | "warning" | "info" | "error";
  title: string;
  message: string;
  timestamp: string;
}
