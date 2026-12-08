export type ProjectCategory =
  | "All"
  | "Desktop & Tools"
  | "AI & Web"
  | "Security & Systems"
  | "Institutional";

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  description: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  badge?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  summary: string;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export const PROFILE = {
  name: "Zihad Hasan",
  role: "Generative AI & Full-Stack Developer",
  location: "Dhaka, Bangladesh",
  email: "zihad.connects@gmail.com",
  github: "https://github.com/zihaaaad",
  linkedin: "https://www.linkedin.com/in/pkmzihad",
  portrait: "/images/portfolio/Man_posing_for_studio_portrait.webp",
  bio: "I build fast web applications, offline-first desktop utilities, and workflow automation systems with a security engineer's mindset.",
  authorNote: "Author of Digital Shikar, a Bengali book on digital security and privacy.",
} as const;

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "All",
  "Desktop & Tools",
  "AI & Web",
  "Security & Systems",
  "Institutional",
] as const;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "rupantor",
    title: "Rupantor",
    subtitle: "Desktop Font Manager & Adobe Automation Hub",
    category: "Desktop & Tools",
    description:
      "Free, open-source desktop font manager and Adobe automation hub for Windows and macOS. Built with Electron, React, and TypeScript, featuring OS-level font installation and ExtendScript automation for After Effects, Photoshop, and Illustrator.",
    image: "/images/projects/rupantor.png",
    tags: ["Electron", "React", "TypeScript", "Firebase"],
    liveUrl: "https://zihaaaad.github.io/Rupantor/",
    githubUrl: "https://github.com/zihaaaad/Rupantor",
  },
  {
    id: "jontro",
    title: "Jontro",
    subtitle: "Offline-First Desktop Utility Suite",
    category: "Desktop & Tools",
    description:
      "A privacy-first local utility suite for Windows and macOS — video conversion, WASM-powered OCR, PDF manipulation, image cropping, and vector tracing running completely locally with zero cloud uploads.",
    image: "/images/projects/jontro.png",
    tags: ["Electron", "TypeScript", "WASM", "Offline-First"],
    liveUrl: "https://zihaaaad.github.io/Jontro/",
    githubUrl: "https://github.com/zihaaaad/Jontro",
  },
  {
    id: "volatriage",
    title: "Volatriage",
    subtitle: "Live Windows DFIR Triage Engine",
    category: "Security & Systems",
    description:
      "Zero-dependency live Windows digital forensics and incident response (DFIR) framework. Collects, normalizes, and risk-scores volatile host evidence using native PowerShell, CIM/WMI, and Win32 APIs.",
    image: "/images/projects/volatriage.png",
    tags: ["PowerShell", "DFIR", "Windows", "Security"],
    liveUrl: "https://zihaaaad.github.io/volatriage/",
    githubUrl: "https://github.com/zihaaaad/volatriage",
  },
  {
    id: "documint",
    title: "DocuMint",
    subtitle: "Batch Document Automation & Dispatch Engine",
    category: "Desktop & Tools",
    description:
      "Local-first Python pipeline that merges Excel/CSV datasets with Word templates, compiles vector PDFs, and runs multi-threaded SMTP/Outlook email dispatch with local SQLite audit logging.",
    image: "/images/projects/documint.png",
    tags: ["Python", "SQLite", "SMTP", "Automation"],
    liveUrl: "https://zihaaaad.github.io/DocuMint/",
    githubUrl: "https://github.com/zihaaaad/DocuMint",
  },
  {
    id: "verifeye",
    title: "VerifEye",
    subtitle: "Real-Time AI Image Detection Extension",
    category: "AI & Web",
    description:
      "Browser extension that inspects pixel-level camera and diffusion traces locally — and pairs with Google Gemini API analysis — to evaluate whether web images are camera-captured or AI-generated.",
    image: "/images/projects/verifeye.png",
    tags: ["Chrome Extension", "Gemini API", "JavaScript"],
    liveUrl: "https://zihaaaad.github.io/VerifEye/",
    githubUrl: "https://github.com/zihaaaad/VerifEye",
  },
  {
    id: "sendfiles",
    title: "SendFiles",
    subtitle: "Zero-Knowledge Peer-to-Peer File Transfer",
    category: "AI & Web",
    description:
      "Direct device-to-device file transfer application with real-time progress tracking, local/LAN support, and end-to-end encrypted streaming that bypasses browser memory bottlenecks.",
    image: "/images/projects/sendfiles.png",
    tags: ["TypeScript", "WebRTC", "P2P"],
    liveUrl: "https://zihaaaad.github.io/SendFiles/",
    githubUrl: "https://github.com/zihaaaad/SendFiles",
  },
  {
    id: "chuti",
    title: "Chuti",
    subtitle: "Offline-First Leave Management System",
    category: "Desktop & Tools",
    description:
      "Lightweight leave and holiday scheduling application backed by SQLite WAL storage and built-in LAN sharing so small teams can manage attendance cleanly on their own network.",
    image: "/images/projects/chuti.png",
    tags: ["TypeScript", "SQLite WAL", "LAN"],
    liveUrl: "https://zihaaaad.github.io/Chuti/",
    githubUrl: "https://github.com/zihaaaad/Chuti",
  },
  {
    id: "echoscript",
    title: "EchoScript",
    subtitle: "Background Audio Recorder & AI Transcription",
    category: "AI & Web",
    description:
      "Offline-first mobile audio recorder engineered for uninterrupted background capture in time-sliced WAV chunks with local Isar persistence and concurrent Gemini AI transcription.",
    image: "/images/projects/echoscript.png",
    tags: ["Dart", "Flutter", "Gemini AI", "Audio"],
    liveUrl: "https://zihaaaad.github.io/EchoScript/",
    githubUrl: "https://github.com/zihaaaad/EchoScript",
  },
  {
    id: "assdi-reunion",
    title: "ASSDI Reunion Registration System",
    subtitle: "Alumni Registration & Merchandise Portal",
    category: "Institutional",
    description:
      "Full-stack web application built to manage teachers and alumni registration, merchandise sizing selection, and payment verification workflows for the institute's 3rd Reunion.",
    image: "/images/projects/assdi-reunion.png",
    tags: ["Google Apps Script", "JavaScript", "HTML/CSS"],
    badge: "Internal Deployment",
  },
  {
    id: "staff-portal",
    title: "Staff Portal (Teacher Hub)",
    subtitle: "Faculty Authentication & Operations Portal",
    category: "Institutional",
    description:
      "Internal staff portal redesigned into a clean, token-authenticated web application for faculty sign-in, daily coordination, and institute resource access.",
    image: "/images/projects/staff-portal.png",
    tags: ["Web App", "Token Auth", "Internal Tool"],
    badge: "Internal Deployment",
  },
  {
    id: "game-e-shabab",
    title: "Game-e-Shabab Player Auction",
    subtitle: "Live Sports League Bidding System",
    category: "Institutional",
    description:
      "Digital auction and tournament portal built for the institute's inter-batch sports league to handle real-time player bidding, team budgets, and roster allocation.",
    image: "/images/projects/game-e-shabab.png",
    tags: ["Google Sheets", "Apps Script", "Live Bidding"],
    badge: "Internal Deployment",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Assistant Instructor",
    organization: "As-Sunnah Skill Development Institute",
    period: "Nov 2024 – Present",
    summary:
      "Built event automation handling concurrent registrations, PDF tickets, and email dispatch; trained hundreds of students across 20 batches (22–41) on Generative AI workflows.",
  },
  {
    role: "Internal Member",
    organization: "Cyber Bangla",
    period: "Jan 2020 – Present",
    summary:
      "Penetration testing, cybersecurity workshops, and Capture The Flag competitions shaping how every system is architected and hardened.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "AI & Automation",
    items: ["Gemini API", "Prompt Engineering", "Google Apps Script", "Python Pipelines"],
  },
  {
    label: "Frontend & Desktop",
    items: ["Next.js", "React", "TypeScript", "Electron", "Tailwind CSS"],
  },
  {
    label: "Backend & Data",
    items: ["Node.js", "Python", "Laravel", "Firebase", "SQLite"],
  },
  {
    label: "Security & Systems",
    items: ["DFIR Triage", "PowerShell", "Penetration Testing", "Linux / Windows"],
  },
];
