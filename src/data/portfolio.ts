export interface NavLink {
  label: string;
  href: string;
}

export type ProjectBadgeTone = "live" | "progress" | "hackathon" | "private";

export interface ProjectScreenshot {
  src: string;
  alt: string;
}

export type ProjectBannerKind =
  | "payrun"
  | "tiltguard"
  | "fielddesk"
  | "allowance"
  | "maze";

export interface ProjectBannerData {
  kind: ProjectBannerKind;
  label: string;
  metric: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  badge?: {
    label: string;
    tone: ProjectBadgeTone;
  };
  description: string;
  highlights: string[];
  tech: string[];
  githubUrl?: string;
  gitlabUrl?: string;
  liveUrl?: string;
  demoNote?: string;
  isPrivate?: boolean;
  screenshot?: ProjectScreenshot;
  banner?: ProjectBannerData;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  details: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
}

export type SkillCategoryIcon =
  | "code"
  | "server"
  | "layout"
  | "database"
  | "test"
  | "cloud";

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillCategoryIcon;
  items: string[];
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface PortfolioData {
  name: string;
  handle: string;
  role: string;
  roleEmphasis: string;
  roleSubline: string;
  headline: string;
  availability: string;
  location: string;
  workAuthorization: string;
  languages: string;
  email: string;
  github: string;
  linkedin: string;
  resumeUrl: string;
  siteUrl: string;
  seoDescription: string;
  seoKeywords: string[];
  heroSummary: string;
  aboutParagraphs: string[];
  quickFacts: QuickFact[];
  currentlyWorkingOn: string[];
  navLinks: NavLink[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  skills: SkillCategory[];
  contactMessage: string;
}

export const portfolio: PortfolioData = {
  name: "Kanan Ramazanov",
  handle: "bykeny",
  role: "Junior Full-Stack Engineer",
  roleEmphasis: ".NET & TypeScript",
  roleSubline: "Product-minded end-to-end engineering",
  headline: "Junior Full-Stack Engineer specializing in .NET, TypeScript & product-minded engineering",
  availability: "MSc @ University of Tartu · Open to junior .NET, full-stack & product roles",
  location: "Tartu / Tallinn, Estonia · Open to remote",
  workAuthorization: "Full right to work in Estonia",
  languages: "English (fluent), Russian (fluent), Estonian (A1, basic)",
  email: "kenanramaznov@gmail.com",
  github: "https://github.com/bykeny",
  linkedin: "https://www.linkedin.com/in/kananramazanov",
  resumeUrl: "/resume.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://bykeny.vercel.app",
  seoDescription:
    "Kanan Ramazanov (bykeny) - Junior Full-Stack Engineer specializing in C#, ASP.NET Core, EF Core, PostgreSQL, TypeScript, React, and Node.js. Product-minded end-to-end engineering. MSc Software Engineering student at the University of Tartu.",
  seoKeywords: [
    "Kanan Ramazanov",
    "bykeny",
    "Junior Full-Stack Engineer",
    "Product Engineer",
    ".NET Developer",
    "C#",
    "ASP.NET Core",
    "EF Core",
    "PostgreSQL",
    "TypeScript",
    "React",
    "Node.js",
    "Next.js",
    "University of Tartu",
    "Estonia",
    "Software Engineer Portfolio",
  ],
  heroSummary:
    "I build well-structured, tested backends in C#, ASP.NET Core, and PostgreSQL alongside full-stack web apps in TypeScript, React, and Node.js. From real-time SignalR APIs and idempotent payment ledgers to role-based workflows with audit logs, I focus on the reliable parts that keep software running.",
  aboutParagraphs: [
    "I'm currently pursuing an MSc in Software Engineering at the University of Tartu in Estonia, building on a BSc in Computer Science where I founded and led the university IT Club and taught backend development and SQL workshops for 40+ students.",
    "I care about clean APIs, sound data models, automated testing, and reproducible deployments. I use AI coding tools every day - including Claude Code, Google Antigravity, GitHub Copilot, OpenAI Codex, and Cursor - and personally review, test, and explain the code they produce.",
  ],
  quickFacts: [
    { label: "Location", value: "Tartu / Tallinn, Estonia · Open to remote" },
    { label: "Work rights", value: "Full right to work in Estonia" },
    { label: "Languages", value: "English (fluent), Russian (fluent), Estonian (A1, basic)" },
    { label: "Degree", value: "MSc Software Engineering (2025-2027)" },
  ],
  currentlyWorkingOn: [
    "Expanding FieldDesk (AI hardware support inbox in .NET 10, pgvector, React, and Gemini) beyond its working MVP",
    "Building TiltGuard toward its first release",
    "Selecting and starting my MSc thesis at the University of Tartu",
    "Developing an AI agent auditability PoC for real university project clients",
    "Building Escape the Maze, a WebGL car maze game for a computer graphics course",
  ],
  navLinks: [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  projects: [
    {
      id: "payrun",
      title: "PayRun",
      subtitle: "Cross-border payroll approval tool",
      year: "2026",
      badge: { label: "Live Demo", tone: "live" },
      description:
        "End-to-end internal tool where operations staff prepare monthly payroll runs and client approvers review, approve, or reject them with row-level error feedback in the React UI.",
      highlights: [
        "Server-enforced workflow state machine & role-based tenant isolation",
        "Optimistic concurrency (version column) & idempotency keys for safe payment retries",
        "Transactional all-or-nothing CSV import with synchronized audit logging",
        "Verified with 100+ unit & integration tests plus Playwright E2E in GitHub Actions CI",
      ],
      tech: [
        "TypeScript",
        "React",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Drizzle ORM",
        "Vitest",
        "Playwright",
        "GitHub Actions",
      ],
      githubUrl: "https://github.com/bykeny/payrun",
      liveUrl: "https://payrun.onrender.com",
      screenshot: {
        src: "/projects/payrun.png",
        alt: "PayRun cross-border payroll approval tool interface showing monthly payroll workflow",
      },
      banner: {
        kind: "payrun",
        label: "Workflow State Machine",
        metric: "100+ CI Tests · Playwright",
      },
    },
    {
      id: "tiltguard",
      title: "TiltGuard",
      subtitle: "Real-time tilt detection & cooldown coaching SaaS",
      year: "2026",
      badge: { label: "In Progress", tone: "progress" },
      description:
        "Real-time backend and mobile companion for competitive gamers that scores losing-streak tilt risk and enforces server-side cooldown locks so players cannot tap past them.",
      highlights: [
        "Weighted 5-match tilt scoring with hard override rules & 423 Locked cooldown enforcement",
        "Real-time SignalR updates, rate limiting, and JWT auth with rotating refresh token reuse detection",
        "Idempotent payment webhook ledger (INSERT ... ON CONFLICT) & optimistic concurrency",
        "CI pipeline builds, health-checks the Docker image, and deploys over SSH",
      ],
      tech: [
        ".NET 10",
        "ASP.NET Core",
        "EF Core",
        "PostgreSQL",
        "SignalR",
        "React Native (Expo)",
        "Docker",
        "GitHub Actions",
      ],
      githubUrl: "https://github.com/bykeny/TiltGuard",
      banner: {
        kind: "tiltguard",
        label: "Server-Enforced Cooldowns",
        metric: "423 Locked · SignalR",
      },
    },
    {
      id: "fielddesk",
      title: "FieldDesk",
      subtitle: "AI support agent with human-in-the-loop approval",
      year: "2026",
      description:
        "AI support inbox for hardware teams that diagnoses vehicle-tracker tickets using live device status and hybrid search, then drafts cited replies or guarded reset proposals for human approval.",
      highlights: [
        "Hybrid search scoped per device model combining exact error-code boosts (3x weight), PostgreSQL full-text search, and pgvector embeddings to draft replies citing the product manual",
        "Approval flow for destructive device resets preventing duplicate resets after double-clicks (409 conflict), crashes, and timeouts, with code-enforced guardrails and automated tests",
        "Four structured outcomes (cited draft, clarifying question, reset proposal with data-loss preview, or human handover) with interactive source citations in the React UI",
        "Evaluation suite with pass/fail gates (retrieval eval in CI + 10-scenario agent eval passing 10/10 with zero unsafe actions) and container-backed .NET + React tests",
      ],
      tech: [
        ".NET 10",
        "C#",
        "ASP.NET Core",
        "EF Core",
        "PostgreSQL",
        "pgvector",
        "React",
        "TypeScript",
        "Gemini",
        "Docker",
        "GitHub Actions",
      ],
      githubUrl: "https://github.com/bykeny/fielddesk",
      screenshot: {
        src: "/projects/fielddesk.png",
        alt: "FieldDesk AI support inbox showing a ticket draft with interactive citations linking back to the product manual and live device status",
      },
      banner: {
        kind: "fielddesk",
        label: "Hybrid Manual Retrieval",
        metric: "10/10 Eval · pgvector",
      },
    },
    {
      id: "allowance",
      title: "Allowance",
      subtitle: "Deterministic spending rules for AI agents (PayPal AI Hackathon)",
      year: "Hackathon",
      badge: { label: "Live Demo", tone: "hackathon" },
      description:
        "Gives AI agents a rule-governed budget instead of direct credit card access - every purchase request is automatically allowed, escalated for human PayPal approval, or denied.",
      highlights: [
        "LLM never talks directly to PayPal; a deterministic policy engine decides every action",
        "Three-way decision flow: auto-pay, human escalation via PayPal checkout, or deny",
        "Full audit ledger recording every agent purchase request and policy outcome",
      ],
      tech: [
        "Next.js",
        "TypeScript",
        "PayPal Orders & Vault APIs",
        "LLM Tool Calling",
      ],
      githubUrl: "https://github.com/bykeny/allowance",
      liveUrl: "https://allowance-g8sh.onrender.com/",
      demoNote:
        "Runs in sandbox mode on a free Render instance - allow ~1 min to wake up.",
      screenshot: {
        src: "/projects/allowance.png",
        alt: "Allowance AI agent spending policy engine and PayPal approval interface",
      },
      banner: {
        kind: "allowance",
        label: "Deterministic Policy Engine",
        metric: "Allow · Escalate · Deny",
      },
    },
    {
      id: "escape-the-maze",
      title: "Escape the Maze",
      subtitle: "2D WebGL2 maze driving game (Computer Graphics Project, Univ. of Tartu)",
      year: "2026",
      badge: { label: "Live Demo", tone: "live" },
      description:
        "Collaborative top-down 2D maze driving and survival game built from first principles with TypeScript, raw WebGL 2.0, custom GLSL ES 3.0 shaders, and Vite - engineered completely without third-party game engines.",
      highlights: [
        "Custom batched WebGL2 quad renderer using 2 draw calls per frame (static arena buffer + dynamic moving-entity batch) with 2D orthographic camera",
        "Lights-out spatial memory mechanic powered by custom GLSL directional headlight spotlight shaders, fuel depletion, and wall-impact damage",
        "60 Hz fixed-timestep kinematic physics loop, circle-to-AABB grid collision response, and procedural maze generation",
        "Automated GitLab CI/CD pipeline validating merge requests and deploying builds to GitLab Pages",
      ],
      tech: ["TypeScript", "WebGL 2.0", "GLSL ES 3.0", "Vite", "GitLab CI/CD"],
      gitlabUrl: "https://gitlab.com/RizvanMammadzada/escape-the-maze",
      liveUrl: "https://escape-the-maze-3edf52.gitlab.io/",
      screenshot: {
        src: "/projects/escape-the-maze.png",
        alt: "Escape the Maze top-down 2D WebGL2 car driving game with directional headlight lighting",
      },
      banner: {
        kind: "maze",
        label: "Raw WebGL 2.0 Pipeline",
        metric: "2 Draw Calls · 60 Hz",
      },
    },
    {
      id: "streakly",
      title: "Streakly",
      subtitle: "Habit & goal tracker with weekly ML.NET insights",
      year: "2025",
      description:
        "Full-stack ASP.NET Core web application built end to end with user authentication, relational habit modeling, and weekly ML.NET insights turning raw tracking data into suggestions.",
      highlights: [
        "End-to-end authentication, relational data modeling, and weekly ML.NET habit insights",
        "Provisioned on Microsoft Azure using Terraform Infrastructure-as-Code & GitHub Actions CI/CD",
      ],
      tech: [
        "ASP.NET Core MVC",
        "EF Core",
        "SQL Server",
        "ML.NET",
        "Azure",
        "Terraform",
        "GitHub Actions",
      ],
      githubUrl: "https://github.com/bykeny/Streakly",
    },
    {
      id: "spam-detector",
      title: "Spam Detector",
      subtitle: "Binary text spam classifier in .NET",
      year: "ML.NET",
      description:
        "Binary text classification model trained and served entirely inside the .NET ecosystem via an ASP.NET Core API with a lightweight TypeScript frontend.",
      highlights: [
        "End-to-end ML training and inference pipeline in C# without a Python service",
        "Clean REST API surface consumed by a TypeScript web frontend",
      ],
      tech: ["ML.NET", "C#", "ASP.NET Core API", "TypeScript"],
      githubUrl: "https://github.com/bykeny/spam-detector",
    },
    {
      id: "ai-auditability-poc",
      title: "AI Agent Auditability PoC",
      subtitle: "University software project with real industry clients",
      year: "2026",
      badge: { label: "Private · Client PoC", tone: "private" },
      description:
        "Collaborative engineering project building traceability and auditability tooling to inspect, verify, and audit what autonomous AI agents actually execute in practice.",
      highlights: [
        "Team project delivered with external clients as part of MSc Software Engineering",
        "Private repository - happy to walk through architecture and trade-offs in an interview",
      ],
      tech: ["AI Agents", "Audit Logging", "Traceability", "Team Engineering"],
      isPrivate: true,
    },
  ],
  experience: [
    {
      id: "gps-az",
      role: "Technical Helpdesk Engineer (Practical Placement)",
      organization: "GPS.AZ",
      location: "Baku",
      period: "Jan 2025 - Jun 2025",
      bullets: [
        "Worked directly with GPS tracking customers on around 15 support tickets per day across software, device, and connectivity issues.",
        "Translated customer reports into clear, reproducible bug and incident reports for the technical team.",
      ],
    },
    {
      id: "egroup",
      role: "Software Engineer Intern",
      organization: "eGroup",
      location: "Baku, Azerbaijan",
      period: "Oct 2024 - Dec 2024",
      bullets: [
        "Developed backend modules and REST API endpoints for a CRM system using C#, ASP.NET Core, and Entity Framework Core.",
        "Implemented filtering, validation, and data-retrieval logic against SQL Server with EF Core, incorporating feedback from senior engineers.",
      ],
    },
  ],
  education: [
    {
      id: "tartu-msc",
      degree: "MSc in Software Engineering",
      institution: "University of Tartu",
      location: "Estonia",
      period: "Sep 2025 - Aug 2027 (expected)",
      details: [
        "Relevant coursework: Enterprise Systems Integration, Software Project, DevOps, Business and Product Management.",
      ],
    },
    {
      id: "apa-bsc",
      degree: "BSc in Computer Science",
      institution: "Academy of Public Administration",
      location: "Baku",
      period: "Sep 2021 - Jun 2025",
      details: [
        "Founded and led the university IT Club; ran backend development and SQL workshops for 40+ students.",
      ],
    },
  ],
  certifications: [
    {
      id: "microsoft-csharp",
      title: "Foundational C# with Microsoft",
      issuer: "freeCodeCamp",
      date: "Sep 2024",
    },
  ],
  skills: [
    {
      id: "languages",
      title: "Languages",
      icon: "code",
      items: ["TypeScript", "JavaScript", "C#", "SQL", "Java", "Python"],
    },
    {
      id: "backend",
      title: "Backend & Real-Time",
      icon: "server",
      items: [
        "ASP.NET Core (Minimal API, Web API, MVC)",
        "Entity Framework Core",
        "SignalR",
        "Node.js",
        "Express",
        "Zod",
        "REST APIs",
        "Webhooks",
        "JWT (Rotating Refresh Tokens)",
        "PayPal APIs",
        "ML.NET",
        "LLM Tool Calling",
      ],
    },
    {
      id: "frontend",
      title: "Frontend & Mobile",
      icon: "layout",
      items: [
        "React",
        "Next.js",
        "Vite",
        "Tailwind CSS",
        "TanStack Query",
        "Blazor",
        "React Native (Expo)",
      ],
    },
    {
      id: "databases",
      title: "Databases & Data Integrity",
      icon: "database",
      items: [
        "PostgreSQL",
        "pgvector",
        "SQL Server",
        "Drizzle ORM",
        "Transactions",
        "Indexing",
        "Optimistic Locking",
      ],
    },
    {
      id: "testing",
      title: "Testing & Quality",
      icon: "test",
      items: [
        "Vitest",
        "Playwright",
        "xUnit",
        "Integration Testing (Real DB)",
      ],
    },
    {
      id: "cloud-devops-ai",
      title: "Cloud, DevOps & AI Workflow",
      icon: "cloud",
      items: [
        "Docker",
        "GitHub Actions",
        "Azure",
        "Terraform",
        "Render",
        "Git",
        "Claude Code",
        "Google Antigravity",
        "GitHub Copilot",
        "OpenAI Codex",
        "Cursor",
      ],
    },
  ],
  contactMessage:
    "If you're hiring junior .NET, full-stack, or product engineers, building something interesting, or just want to talk code, feel free to reach out.",
};
