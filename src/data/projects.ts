export type ProjectPreviewKind = "banking" | "kanban" | "students" | "headless" | "portfolio";

export interface Project {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  githubUrl: string;
  liveUrl: string;
  caseStudyUrl?: string;
  preview: ProjectPreviewKind;
  badge?: string;
  accentText: string; // tailwind text class used for the index number
  accentBg: string; // tailwind bg class used for preview tinting
  accentBorder: string; // tailwind border class for the active pill
}

/**
 * Replace the "#" placeholders with real repository / deployment /
 * case-study URLs when the projects go public.
 */
export const PROJECTS: Project[] = [
  {
    id: "online-banking",
    index: "01",
    title: "Online Banking System",
    tagline: "GCash-inspired core banking workflows",
    description:
      "A GCash-inspired banking system with authentication, account management, fund transfers, transaction history, and core banking workflows.",
    stack: ["Spring Boot", "JavaFX", "MySQL", "JDBC"],
    githubUrl: "#",
    liveUrl: "#",
    preview: "banking",
    accentText: "text-emerald-500",
    accentBg: "bg-emerald-500/10",
    accentBorder: "border-emerald-500/30",
  },
  {
    id: "project-management",
    index: "02",
    title: "Project Management Application",
    tagline: "Trello-style boards for focused teams",
    description:
      "A Trello-inspired project management platform with workspaces, boards, tasks, teams, deadlines, statuses, and productivity-focused workflows.",
    stack: ["Laravel", "React", "Inertia.js", "Tailwind CSS", "MySQL"],
    githubUrl: "#",
    liveUrl: "#",
    preview: "kanban",
    accentText: "text-amber-500",
    accentBg: "bg-amber-500/10",
    accentBorder: "border-amber-500/30",
  },
  {
    id: "student-management",
    index: "03",
    title: "Student Management System",
    tagline: "Records, courses & enrollment in one place",
    description:
      "A web-based student management platform for student records, courses, enrollment, administrative workflows, and academic data management.",
    stack: ["Spring Boot", "Thymeleaf", "MySQL"],
    githubUrl: "#",
    liveUrl: "#",
    preview: "students",
    accentText: "text-wp-400",
    accentBg: "bg-wp-500/10",
    accentBorder: "border-wp-500/30",
  },
  {
    id: "headless-wordpress",
    index: "04",
    title: "Headless WordPress Website",
    tagline: "WordPress editing, Next.js delivery",
    description:
      "A fast, SEO-friendly website powered by WordPress as a headless CMS and Next.js as the frontend application.",
    stack: ["WordPress", "WPGraphQL", "Next.js", "TypeScript", "Tailwind CSS"],
    githubUrl: "#",
    liveUrl: "#",
    caseStudyUrl: "#",
    preview: "headless",
    badge: "CMS Architecture",
    accentText: "text-wp-400",
    accentBg: "bg-wp-500/10",
    accentBorder: "border-wp-500/30",
  },
  {
    id: "personal-portfolio",
    index: "05",
    title: "Personal Portfolio Website",
    tagline: "The site you are looking at",
    description:
      "A responsive personal portfolio focused on performance, accessibility, clean interactions, and modern visual design.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "#",
    liveUrl: "#",
    preview: "portfolio",
    accentText: "text-emerald-500",
    accentBg: "bg-emerald-500/10",
    accentBorder: "border-emerald-500/30",
  },
];
