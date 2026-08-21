import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Braces,
  Code2,
  Database,
  Gauge,
  GitBranch,
  GraduationCap,
  LayoutTemplate,
  Layers,
  MonitorSmartphone,
  Network,
  Newspaper,
  Paintbrush,
  PenTool,
  Rocket,
  ScanSearch,
  Search,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Unplug,
  Wrench,
} from "lucide-react";

/* ---------------------------------- site ---------------------------------- */

export const SITE = {
  name: "Daniel Reyes",
  role: "Full-Stack Web Developer",
  email: "hello@danielreyes.dev",
  location: "Remote · Worldwide",
  responseTime: "within 48 hours",
  cvUrl: "/cv.pdf",
} as const;

export const SOCIALS = [
  { label: "GitHub", handle: "@danielreyes-dev", href: "https://github.com/danielreyes-dev" },
  { label: "LinkedIn", handle: "in/daniel-reyes-dev", href: "https://www.linkedin.com/in/daniel-reyes-dev" },
  { label: "Email", handle: SITE.email, href: `mailto:${SITE.email}` },
] as const;

export const NAV_LINKS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "wordpress", label: "WordPress" },
  { id: "contact", label: "Contact" },
] as const;

export const HERO_TECH = [
  "Next.js",
  "Laravel",
  "Spring Boot",
  "WordPress",
  "Inertia.js",
  "TypeScript",
  "React",
  "Java",
  "Tailwind CSS",
  "MySQL",
  "Vite",
  "PostgreSQL",
] as const;

/* ---------------------------------- about --------------------------------- */

export interface Stat {
  icon: LucideIcon;
  label: string;
  description: string;
}

export const STATS: Stat[] = [
  {
    icon: Code2,
    label: "Full-stack development",
    description: "End-to-end delivery — database schema to deployed interface.",
  },
  {
    icon: Newspaper,
    label: "Web & CMS projects",
    description: "Business sites and headless WordPress platforms shipped to production.",
  },
  {
    icon: Server,
    label: "Frontend & backend expertise",
    description: "React and Next.js interfaces backed by Laravel and Spring Boot APIs.",
  },
  {
    icon: TrendingUp,
    label: "Continuous improvement",
    description: "Every release is a chance to refactor, measure and raise the bar.",
  },
];

export const ABOUT_PARAGRAPHS = [
  "I build complete frontend and backend systems — from database modeling and secure APIs to responsive, accessible interfaces. My work spans fintech, education, project management and business applications, where reliability matters more than gimmicks.",
  "WordPress powers my content-driven work: flexible custom post types, clean content models and headless setups where Next.js renders the frontend from the REST API or WPGraphQL. Next.js handles the fast, SEO-friendly application layer; Laravel and Spring Boot handle the heavy backend lifting.",
  "What I care about is simple: maintainable code, interfaces that work on every screen, and software people can actually use.",
];

export const ABOUT_DOMAINS = ["Fintech", "Education", "Project management", "Business applications", "Headless CMS"];

/* ---------------------------------- skills -------------------------------- */

export interface SkillCategory {
  icon: LucideIcon;
  title: string;
  note: string;
  skills: string[];
  span: string;
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    icon: MonitorSmartphone,
    title: "Frontend",
    note: "Fast, accessible interfaces",
    skills: ["Next.js", "React", "TypeScript", "JavaScript", "Inertia.js", "HTML5", "CSS3", "Tailwind CSS", "Vite"],
    span: "lg:col-span-3",
  },
  {
    icon: Server,
    title: "Backend",
    note: "Secure, scalable systems",
    skills: ["Laravel", "PHP", "Spring Boot", "Java", "Node.js", "REST APIs", "Authentication systems"],
    span: "lg:col-span-3",
  },
  {
    icon: Layers,
    title: "CMS & Content",
    note: "WordPress, traditional & headless",
    skills: [
      "WordPress",
      "WordPress REST API",
      "WPGraphQL",
      "Custom WordPress themes",
      "Custom post types",
      "WordPress plugin integration",
      "Headless WordPress",
      "SEO-friendly content architecture",
    ],
    span: "lg:col-span-2",
  },
  {
    icon: Database,
    title: "Databases",
    note: "Modeling & optimization",
    skills: ["MySQL", "PostgreSQL", "SQLite", "Database modeling", "Query optimization"],
    span: "lg:col-span-2",
  },
  {
    icon: Wrench,
    title: "Tools & Platforms",
    note: "From local dev to production",
    skills: ["Git", "GitHub", "VS Code", "Valet", "Docker", "Vercel", "WordPress hosting", "CI/CD workflows"],
    span: "lg:col-span-2",
  },
];

/* ------------------------------- wp services ------------------------------ */

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const WP_SERVICES: Service[] = [
  {
    icon: LayoutTemplate,
    title: "Custom WordPress development",
    description: "Business websites built from scratch — no bloated page builders, just clean templates you can extend.",
  },
  {
    icon: Unplug,
    title: "Headless WordPress + Next.js",
    description: "WordPress as the CMS, Next.js as the frontend — static generation, sharp performance, full design freedom.",
  },
  {
    icon: Paintbrush,
    title: "Custom theme development",
    description: "Block and classic themes written to match your brand, with editor-friendly templates and patterns.",
  },
  {
    icon: Braces,
    title: "REST API & WPGraphQL integration",
    description: "Content exposed through structured endpoints that mobile apps and modern frontends can consume safely.",
  },
  {
    icon: Database,
    title: "Custom post types & content modeling",
    description: "Projects, listings, courses, FAQs — content models that match how your team actually works.",
  },
  {
    icon: Gauge,
    title: "Performance optimization",
    description: "Caching, image pipelines, lean queries and measured Core Web Vitals improvements.",
  },
  {
    icon: Search,
    title: "SEO-friendly structure",
    description: "Semantic markup, clean permalinks, metadata and sitemaps that search engines understand.",
  },
  {
    icon: ShieldCheck,
    title: "Maintenance & improvements",
    description: "Updates, hardening, backups and steady iteration — so the site stays fast and secure.",
  },
];

export const WP_INTRO =
  "Whether you need a traditional WordPress website or a modern headless CMS architecture, I can build a flexible content platform that is easy to manage and optimized for performance.";

/* ------------------------------- architecture ------------------------------ */

export interface FlowNode {
  icon: LucideIcon;
  title: string;
  detail: string;
  accent: "wp" | "neutral" | "emerald" | "ink";
}

export const ARCH_NODES: FlowNode[] = [
  {
    icon: PenTool,
    title: "WordPress CMS",
    detail: "Content managers create and update posts, pages, media and custom content in the familiar WordPress editor.",
    accent: "wp",
  },
  {
    icon: Braces,
    title: "REST API / WPGraphQL",
    detail: "WordPress exposes structured content — posts, pages, media, custom post types and authors — over typed endpoints.",
    accent: "neutral",
  },
  {
    icon: Code2,
    title: "Next.js Frontend",
    detail: "Next.js fetches content and renders it with reusable components, static generation and server-side rendering for speed and SEO.",
    accent: "emerald",
  },
  {
    icon: Rocket,
    title: "Vercel Deployment",
    detail: "Vercel handles builds, CDN delivery and scalable hosting — every push goes live through a production pipeline.",
    accent: "ink",
  },
];

export const ARCH_NOTES = [
  "WordPress stays the single source of truth for content — no migration, no retraining your team.",
  "The API layer keeps content structured and reusable across web, mobile and future surfaces.",
  "Next.js prerenders what it can and server-renders the rest: fast pages, strong SEO.",
  "If WordPress is briefly unreachable, the frontend keeps serving the last generated pages.",
  "Vercel previews make every content or code change reviewable before it ships.",
];

/* --------------------------------- process -------------------------------- */

export interface ProcessStep {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    icon: ScanSearch,
    title: "Understand the problem",
    description: "Goals, users and constraints first — before a single line of code.",
  },
  {
    icon: Network,
    title: "Plan content & architecture",
    description: "Content models, database schema and system boundaries mapped out.",
  },
  {
    icon: PenTool,
    title: "Design the interface",
    description: "Wireframes and a UI system that scales beyond the first screens.",
  },
  {
    icon: Code2,
    title: "Build frontend & backend",
    description: "React or Next.js on top, Laravel or Spring Boot underneath, in tight iterations.",
  },
  {
    icon: Unplug,
    title: "Integrate WordPress & APIs",
    description: "Headless CMS, payments, auth or third-party services wired in cleanly.",
  },
  {
    icon: Gauge,
    title: "Test & optimize",
    description: "Cross-device QA, accessible interactions and honest performance passes.",
  },
  {
    icon: Rocket,
    title: "Deploy & maintain",
    description: "Ship on Vercel or your host, then monitor, patch and improve.",
  },
];

/* ------------------------------- experience ------------------------------- */

export const FOCUS_AREAS: { icon: LucideIcon; label: string }[] = [
  { icon: Layers, label: "Full-stack application development" },
  { icon: Code2, label: "Next.js application development" },
  { icon: Unplug, label: "Headless WordPress architecture" },
  { icon: LayoutTemplate, label: "Custom WordPress websites" },
  { icon: ShieldCheck, label: "Secure authentication systems" },
  { icon: Braces, label: "REST API & GraphQL integration" },
  { icon: Database, label: "Database design & optimization" },
  { icon: MonitorSmartphone, label: "Responsive & accessible interfaces" },
  { icon: GraduationCap, label: "Fintech & business-system development" },
  { icon: Gauge, label: "Performance optimization" },
  { icon: GitBranch, label: "Vercel deployment & production readiness" },
];

export const FOCUS_NOTE = {
  icon: Sparkles,
  text: "Currently focused on headless WordPress builds and Laravel + Inertia applications.",
};

/* ------------------------------ project types ----------------------------- */

export const PROJECT_TYPES = [
  "Full-stack application",
  "Next.js website",
  "WordPress website",
  "Headless WordPress project",
  "API development",
  "Other",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const PRESET_PROJECT_TYPE_EVENT = "preset-project-type";

/* --------------------------------- helpers -------------------------------- */

export function presetProjectType(type: ProjectType) {
  window.dispatchEvent(new CustomEvent<ProjectType>(PRESET_PROJECT_TYPE_EVENT, { detail: type }));
  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { ArrowRight };
