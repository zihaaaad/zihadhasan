export type ProjectCategory =
  | "All"
  | "Client platforms"
  | "Desktop & tools"
  | "Security & AI"
  | "Institutional";

export interface FeaturedProject {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  domain?: string;
  flagship?: boolean;
  description: string;
  highlights?: string[];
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
  context: "Dhaka, Bangladesh — Generative AI & Full-Stack Developer",
  email: "zihad.connects@gmail.com",
  github: "https://github.com/zihaaaad",
  linkedin: "https://www.linkedin.com/in/pkmzihad",
  portrait: "/images/portfolio/Man_posing_for_studio_portrait.webp",
  bio: "I ship production web platforms, offline-first desktop utilities, and security tools with an emphasis on deterministic behavior, clean architecture, and long-term maintainability.",
  authorNote: "Author of Digital Shikar, a Bengali book on digital security and privacy.",
} as const;

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  "All",
  "Client platforms",
  "Desktop & tools",
  "Security & AI",
  "Institutional",
] as const;

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "alitqaan",
    number: "01",
    title: "Alitqaan Institute",
    subtitle: "Trilingual international academic portal",
    category: "Client platforms",
    year: "2026",
    domain: "alitqaaninstitute.com",
    flagship: true,
    description:
      "International online Islamic and language academy serving Bengali, English, and Arabic (RTL) visitors across seven academic departments, with public certificate verification and WhatsApp enrolment tracking.",
    highlights: [
      "Trilingual UI across Bengali, English, and Arabic RTL",
      "Seven departments with public /verify certificate lookup",
      "Installable PWA with structured JSON-LD metadata",
    ],
    image: "/images/projects/alitqaan.png",
    tags: ["Next.js", "TypeScript", "PWA", "i18n / RTL"],
    liveUrl: "https://alitqaaninstitute.com",
  },
  {
    id: "makarim",
    number: "02",
    title: "Makarim International Academy",
    subtitle: "Global online campus & syllabus platform",
    category: "Client platforms",
    year: "2026",
    domain: "makariminternationalacademy.com",
    flagship: true,
    description:
      "Online campus for 1-on-1 classical Islamic studies built on Next.js 15, React 19, Neon Postgres, and Upstash Redis, featuring multi-currency tuition calculation and full course syllabus exploration.",
    highlights: [
      "Next.js 15 + Neon Postgres + Upstash Redis architecture",
      "Real-time 5-currency tuition calculator (USD, GBP, EUR, SAR, BDT)",
      "Cloudinary media delivery and Meta Conversions API",
    ],
    image: "/images/projects/makarim.png",
    tags: ["Next.js 15", "Neon Postgres", "Redis", "TypeScript"],
    liveUrl: "https://makariminternationalacademy.com",
  },
  {
    id: "manfaah",
    number: "03",
    title: "Manfaah",
    subtitle: "Production bookshop & hardened VPS infrastructure",
    category: "Client platforms",
    year: "2026",
    domain: "manfaah.com",
    flagship: true,
    description:
      "Production e-commerce bookshop and consumer storefront paired with self-hosted Ubuntu VPS infrastructure using Coolify, Traefik v3.7, Cloudflare Origin CA TLS, and GPG-encrypted nightly backups to Cloudflare R2.",
    highlights: [
      "Full Bengali storefront & checkout running at manfaah.com",
      "Hardened Ubuntu VPS with Coolify, Traefik v3.7, and Fail2Ban",
      "Cloudflare Origin TLS and encrypted R2 backup rotation",
    ],
    image: "/images/projects/manfaah.png",
    tags: ["TypeScript", "Coolify / Docker", "Traefik", "Cloudflare R2"],
    liveUrl: "https://manfaah.com",
  },
  {
    id: "rupantor",
    number: "04",
    title: "Rupantor",
    subtitle: "Desktop font manager & Adobe automation hub",
    category: "Desktop & tools",
    year: "2026",
    domain: "Windows & macOS · MIT",
    flagship: true,
    description:
      "Free, open-source desktop application for managing system fonts and triggering ExtendScript automation directly inside Adobe After Effects, Photoshop, and Illustrator without leaving the workspace.",
    highlights: [
      "Direct OS-level font installation on Windows and macOS",
      "ExtendScript automation bridge for Adobe Creative Cloud",
      "Offline-first architecture with zero telemetry",
    ],
    image: "/images/projects/rupantor.png",
    tags: ["Electron", "React", "TypeScript", "ExtendScript"],
    liveUrl: "https://zihaaaad.github.io/Rupantor/",
    githubUrl: "https://github.com/zihaaaad/Rupantor",
  },
  {
    id: "jontro",
    number: "05",
    title: "Jontro",
    subtitle: "Offline-first desktop utility suite",
    category: "Desktop & tools",
    year: "2026",
    description:
      "Local utility suite for video conversion, WASM-powered OCR, PDF manipulation, image cropping, and vector tracing executed entirely on-device with zero cloud uploads.",
    image: "/images/projects/jontro.png",
    tags: ["Electron", "TypeScript", "WASM", "Offline-First"],
    liveUrl: "https://zihaaaad.github.io/Jontro/",
    githubUrl: "https://github.com/zihaaaad/Jontro",
  },
  {
    id: "volatriage",
    number: "06",
    title: "Volatriage",
    subtitle: "Live Windows DFIR triage engine",
    category: "Security & AI",
    year: "2026",
    description:
      "Zero-dependency live Windows digital forensics and incident response framework using native PowerShell, CIM/WMI, and Win32 APIs to collect and risk-score volatile host evidence.",
    image: "/images/projects/volatriage.png",
    tags: ["PowerShell", "DFIR", "Windows", "Security"],
    liveUrl: "https://zihaaaad.github.io/volatriage/",
    githubUrl: "https://github.com/zihaaaad/volatriage",
  },
  {
    id: "documint",
    number: "07",
    title: "DocuMint",
    subtitle: "Batch document compilation & SMTP dispatch",
    category: "Desktop & tools",
    year: "2026",
    description:
      "Local-first Python pipeline merging tabular spreadsheets with Word templates into vector PDFs, paired with multi-threaded SMTP/Outlook dispatch and SQLite audit logs.",
    image: "/images/projects/documint.png",
    tags: ["Python", "SQLite", "SMTP", "Automation"],
    liveUrl: "https://zihaaaad.github.io/DocuMint/",
    githubUrl: "https://github.com/zihaaaad/DocuMint",
  },
  {
    id: "verifeye",
    number: "08",
    title: "VerifEye",
    subtitle: "Pixel-trace & Gemini AI image verification",
    category: "Security & AI",
    year: "2026",
    description:
      "Browser extension running eight local signal analyzers for camera vs diffusion artifacts, optionally paired with Google Gemini API inspection to flag synthetic web imagery.",
    image: "/images/projects/verifeye.png",
    tags: ["Chrome Extension", "Gemini API", "JavaScript"],
    liveUrl: "https://zihaaaad.github.io/VerifEye/",
    githubUrl: "https://github.com/zihaaaad/VerifEye",
  },
  {
    id: "sendfiles",
    number: "09",
    title: "SendFiles",
    subtitle: "Peer-to-peer encrypted file transfer",
    category: "Desktop & tools",
    year: "2026",
    description:
      "Direct device-to-device file transfer application over local networks with real-time progress state and streaming that avoids browser memory limits.",
    image: "/images/projects/sendfiles.png",
    tags: ["TypeScript", "WebRTC", "P2P"],
    liveUrl: "https://zihaaaad.github.io/SendFiles/",
    githubUrl: "https://github.com/zihaaaad/SendFiles",
  },
  {
    id: "chuti",
    number: "10",
    title: "Chuti",
    subtitle: "Offline-first leave scheduling system",
    category: "Desktop & tools",
    year: "2026",
    description:
      "Local leave and holiday management tool backed by SQLite WAL storage and built-in LAN sharing so small organizations run scheduling on their own network.",
    image: "/images/projects/chuti.png",
    tags: ["TypeScript", "SQLite WAL", "LAN"],
    liveUrl: "https://zihaaaad.github.io/Chuti/",
    githubUrl: "https://github.com/zihaaaad/Chuti",
  },
  {
    id: "echoscript",
    number: "11",
    title: "EchoScript",
    subtitle: "Background audio capture & AI transcription",
    category: "Security & AI",
    year: "2026",
    description:
      "Offline-first mobile recorder engineered with atomic WAV chunk rotation, local Isar persistence, and concurrent Gemini transcription workers.",
    image: "/images/projects/echoscript.png",
    tags: ["Dart", "Flutter", "Gemini AI"],
    liveUrl: "https://zihaaaad.github.io/EchoScript/",
    githubUrl: "https://github.com/zihaaaad/EchoScript",
  },
  {
    id: "assdi-reunion",
    number: "12",
    title: "ASSDI Reunion Registration",
    subtitle: "Alumni registration & merchandise portal",
    category: "Institutional",
    year: "2025",
    description:
      "Full-stack portal managing teachers and alumni registration, merchandise sizing selection, and payment verification for the institute's 3rd Reunion.",
    image: "/images/projects/assdi-reunion.png",
    tags: ["Google Apps Script", "JavaScript", "HTML/CSS"],
    badge: "Internal deployment",
  },
  {
    id: "staff-portal",
    number: "13",
    title: "Staff Portal (Teacher Hub)",
    subtitle: "Faculty authentication & internal tools",
    category: "Institutional",
    year: "2025",
    description:
      "Internal staff portal redesigned into a token-authenticated web workspace for faculty sign-in, coordination, and institute resource access.",
    image: "/images/projects/staff-portal.png",
    tags: ["Web App", "Token Auth", "Internal Tool"],
    badge: "Internal deployment",
  },
  {
    id: "game-e-shabab",
    number: "14",
    title: "Game-e-Shabab Player Auction",
    subtitle: "Live inter-batch league bidding system",
    category: "Institutional",
    year: "2025",
    description:
      "Digital auction and tournament portal built for the institute's sports league to manage real-time player bidding, team budgets, and roster allocation.",
    image: "/images/projects/game-e-shabab.png",
    tags: ["Google Sheets", "Apps Script", "Live Bidding"],
    badge: "Internal deployment",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Assistant Instructor",
    organization: "As-Sunnah Skill Development Institute",
    period: "Nov 2024 – Present",
    summary:
      "Architected event automation handling concurrent registrations, PDF tickets, and email dispatch; trained hundreds of students across 20 batches (22–41) on Generative AI workflows.",
  },
  {
    role: "Internal Member",
    organization: "Cyber Bangla",
    period: "Jan 2020 – Present",
    summary:
      "Penetration testing, cybersecurity workshops, and Capture The Flag competitions shaping how production systems are hardened and reviewed.",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: "Web & platforms",
    items: ["Next.js", "React", "TypeScript", "Neon Postgres", "Tailwind CSS"],
  },
  {
    label: "Desktop & automation",
    items: ["Electron", "Python", "SQLite", "Google Apps Script", "ExtendScript"],
  },
  {
    label: "AI & applied tooling",
    items: ["Gemini API", "Prompt Engineering", "WASM OCR", "Batch Pipelines"],
  },
  {
    label: "Infrastructure & security",
    items: ["Ubuntu VPS", "Coolify & Traefik", "Cloudflare R2", "DFIR / PowerShell"],
  },
];
