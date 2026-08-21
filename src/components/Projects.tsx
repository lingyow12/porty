import type { MouseEvent } from "react";
import { ArrowUpRight, BookOpen, Github, Globe } from "lucide-react";
import { PROJECTS, type Project, type ProjectPreviewKind } from "../data/projects";
import { Reveal, SectionHeading, SpotlightCard, Tag } from "./ui";

/* ------------------------- stylized preview mockups ------------------------- */

function BankingPreview() {
  const rows = [
    { name: "Coffee Lab", date: "Today · 09:12", amount: "-₱180.00", neg: true },
    { name: "Salary — Acme Corp", date: "Yesterday", amount: "+₱32,000.00", neg: false },
    { name: "Electric Bill", date: "Mar 02", amount: "-₱1,240.00", neg: true },
  ];
  return (
    <div className="flex h-full gap-3 p-3.5">
      <div className="flex w-9 shrink-0 flex-col items-center gap-3 rounded-md border border-ink-700/70 bg-ink-800/60 py-3">
        <span className="h-4 w-4 rounded bg-emerald-500/80" />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className={`h-3.5 w-3.5 rounded ${i === 0 ? "bg-ink-500" : "bg-ink-700"}`} />
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="rounded-md border border-ink-700/70 bg-ink-800/70 p-3">
          <p className="text-[9px] tracking-wide text-ink-400 uppercase">Available balance</p>
          <div className="mt-1 flex items-end justify-between gap-2">
            <p className="font-mono text-[15px] font-semibold text-emerald-400">₱ 48,250.00</p>
            <div className="flex gap-1.5">
              <span className="rounded bg-emerald-500 px-2 py-0.5 text-[9px] font-semibold text-ink-950">Send</span>
              <span className="rounded border border-ink-600 px-2 py-0.5 text-[9px] text-ink-200">Request</span>
            </div>
          </div>
        </div>
        <p className="mt-2.5 mb-1.5 px-0.5 text-[9px] tracking-wide text-ink-400 uppercase">Recent transactions</p>
        <div className="space-y-1.5">
          {rows.map((row) => (
            <div key={row.name} className="flex items-center justify-between rounded-md border border-ink-700/60 bg-ink-800/50 px-2.5 py-1.5">
              <div className="flex items-center gap-2">
                <span className={`h-4 w-4 rounded-full ${row.neg ? "bg-ink-600" : "bg-emerald-500/30"}`} />
                <div>
                  <p className="text-[10px] font-medium text-ink-100">{row.name}</p>
                  <p className="text-[8.5px] text-ink-400">{row.date}</p>
                </div>
              </div>
              <p className={`font-mono text-[10px] font-medium ${row.neg ? "text-ink-300" : "text-emerald-400"}`}>{row.amount}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KanbanPreview() {
  const cols = [
    { title: "To do", tint: "border-ink-500", cards: [{ t: "Audit onboarding flow", tag: "Research" }, { t: "Fix invite email", tag: "Bug" }] },
    { title: "In progress", tint: "border-amber-400", cards: [{ t: "Board permissions API", tag: "Backend" }, { t: "Drag & drop polish", tag: "UI" }] },
    { title: "Done", tint: "border-emerald-400", cards: [{ t: "Workspace settings", tag: "Feature" }, { t: "Deadline reminders", tag: "Feature" }] },
  ];
  return (
    <div className="flex h-full flex-col p-3.5">
      <div className="mb-2.5 flex items-center justify-between">
        <p className="text-[10px] font-semibold text-ink-100">Sprint 14 · Product board</p>
        <div className="flex -space-x-1">
          {["bg-emerald-500", "bg-amber-400", "bg-wp-400"].map((c) => (
            <span key={c} className={`h-3.5 w-3.5 rounded-full ${c} ring-2 ring-[#0d1219]`} />
          ))}
        </div>
      </div>
      <div className="grid flex-1 grid-cols-3 gap-2">
        {cols.map((col) => (
          <div key={col.title} className="rounded-md border border-ink-700/60 bg-ink-800/50 p-2">
            <p className="mb-1.5 text-[8.5px] font-medium tracking-wide text-ink-400 uppercase">
              {col.title} <span className="text-ink-500">· {col.cards.length}</span>
            </p>
            <div className="space-y-1.5">
              {col.cards.map((card) => (
                <div key={card.t} className={`rounded border-l-2 border-ink-700/60 bg-ink-900/80 p-1.5 ${col.tint.replace("border-", "border-l-")}`}>
                  <p className="text-[9px] leading-tight font-medium text-ink-100">{card.t}</p>
                  <span className="mt-1 inline-block rounded bg-ink-700/70 px-1 py-px text-[7.5px] text-ink-300">{card.tag}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function StudentsPreview() {
  const rows = [
    { initials: "MR", name: "Maria Reyes", course: "BS Computer Science", status: "Active", pill: "bg-emerald-500/15 text-emerald-400" },
    { initials: "JD", name: "Juan Dela Cruz", course: "BS Information Tech", status: "Enrolled", pill: "bg-wp-500/15 text-wp-300" },
    { initials: "AS", name: "Ana Santos", course: "BS Accountancy", status: "Pending", pill: "bg-amber-500/15 text-amber-400" },
  ];
  return (
    <div className="flex h-full flex-col p-3.5">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <p className="text-[10px] font-semibold text-ink-100">
          Students <span className="font-normal text-ink-400">· 2,431 records</span>
        </p>
        <div className="flex items-center gap-1.5">
          <span className="rounded border border-ink-700 bg-ink-800/70 px-2 py-0.5 text-[8.5px] text-ink-400">Search…</span>
          <span className="rounded bg-emerald-500 px-2 py-0.5 text-[8.5px] font-semibold text-ink-950">+ Enroll</span>
        </div>
      </div>
      <div className="grid grid-cols-[1.4fr_1fr_0.7fr] gap-2 border-b border-ink-700/70 px-2 pb-1.5 text-[8px] tracking-wide text-ink-400 uppercase">
        <span>Student</span>
        <span>Course</span>
        <span>Status</span>
      </div>
      <div className="mt-1.5 space-y-1.5">
        {rows.map((row) => (
          <div key={row.name} className="grid grid-cols-[1.4fr_1fr_0.7fr] items-center gap-2 rounded-md border border-ink-700/60 bg-ink-800/50 px-2 py-1.5">
            <div className="flex min-w-0 items-center gap-1.5">
              <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-wp-500/25 font-mono text-[7px] font-semibold text-wp-300">
                {row.initials}
              </span>
              <p className="truncate text-[9.5px] font-medium text-ink-100">{row.name}</p>
            </div>
            <p className="truncate text-[9px] text-ink-300">{row.course}</p>
            <span className={`w-fit rounded-full px-1.5 py-px text-[8px] font-medium ${row.pill}`}>{row.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function HeadlessPreview() {
  return (
    <div className="flex h-full items-center gap-2 p-3.5">
      {/* WordPress editor */}
      <div className="flex h-full flex-1 flex-col rounded-md border border-wp-500/30 bg-ink-800/60 p-2">
        <div className="flex items-center gap-1.5">
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-wp-500 font-display text-[8px] font-bold text-white">W</span>
          <p className="text-[9px] font-semibold text-ink-100">WP Admin</p>
        </div>
        <div className="mt-2 space-y-1">
          {["Posts", "Pages", "Case Studies", "Media"].map((item, i) => (
            <p key={item} className={`rounded px-1.5 py-1 text-[8.5px] ${i === 0 ? "bg-wp-500/15 text-wp-300" : "text-ink-400"}`}>{item}</p>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 34 12" className="h-3 w-8 shrink-0 text-ink-500" aria-hidden="true">
        <line x1="0" y1="6" x2="26" y2="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" className="animate-dash" />
        <path d="M26 1.5 33 6l-7 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* JSON payload */}
      <div className="flex h-full flex-1 flex-col justify-center rounded-md border border-ink-700/70 bg-[#0a0e14] p-2 font-mono text-[8px] leading-[1.7]">
        <p className="text-ink-400">GET /wp-json/wp/v2/posts</p>
        <p className="text-ink-300">{"{"}</p>
        <p className="pl-2"><span className="text-wp-300">"title"</span>: <span className="text-emerald-300">"Launch"</span>,</p>
        <p className="pl-2"><span className="text-wp-300">"acf"</span>: {"{ … }"}</p>
        <p className="text-ink-300">{"}"}</p>
      </div>

      <svg viewBox="0 0 34 12" className="h-3 w-8 shrink-0 text-ink-500" aria-hidden="true">
        <line x1="0" y1="6" x2="26" y2="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" className="animate-dash" />
        <path d="M26 1.5 33 6l-7 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>

      {/* Next.js render */}
      <div className="flex h-full flex-1 flex-col rounded-md border border-emerald-500/25 bg-ink-800/60 p-2">
        <div className="flex items-center justify-between">
          <p className="text-[9px] font-semibold text-ink-100">Next.js</p>
          <span className="rounded bg-emerald-500/15 px-1 py-px text-[7px] font-medium text-emerald-400">SSG</span>
        </div>
        <div className="mt-2 space-y-1.5">
          <span className="block h-1.5 w-3/4 rounded-sm bg-ink-600" />
          <span className="block h-1.5 w-full rounded-sm bg-ink-700" />
          <span className="block h-1.5 w-2/3 rounded-sm bg-ink-700" />
          <span className="mt-1 block h-3.5 w-1/2 rounded-sm bg-emerald-500/80" />
          <div className="grid grid-cols-2 gap-1 pt-1">
            <span className="block h-5 rounded-sm bg-ink-700/80" />
            <span className="block h-5 rounded-sm bg-ink-700/80" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioPreview() {
  return (
    <div className="flex h-full flex-col p-3.5">
      <div className="flex items-center justify-between border-b border-ink-700/70 pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded bg-emerald-500/80" />
          <span className="h-1 w-8 rounded-sm bg-ink-600" />
        </div>
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-1 w-5 rounded-sm bg-ink-700" />
          ))}
          <span className="h-3.5 w-8 rounded-sm bg-emerald-500/70" />
        </div>
      </div>
      <div className="mt-3 grid flex-1 grid-cols-[1.2fr_0.8fr] gap-2.5">
        <div className="flex flex-col justify-center gap-1.5">
          <span className="block h-2.5 w-full rounded-sm bg-ink-500/80" />
          <span className="block h-2.5 w-4/5 rounded-sm bg-ink-500/80" />
          <span className="mt-1 block h-1.5 w-full rounded-sm bg-ink-700" />
          <span className="block h-1.5 w-3/4 rounded-sm bg-ink-700" />
          <div className="mt-1.5 flex gap-1.5">
            <span className="block h-4 w-12 rounded-sm bg-emerald-500/85" />
            <span className="block h-4 w-12 rounded-sm border border-ink-600" />
          </div>
        </div>
        <div className="rounded-md border border-ink-700/70 bg-[#0a0e14] p-2 font-mono text-[8px] leading-[1.8] text-ink-300">
          <p><span className="text-emerald-400">$</span> pnpm build</p>
          <p className="text-ink-400">✓ compiled in 1.2s</p>
          <p><span className="text-emerald-400">▲</span> deployed</p>
        </div>
      </div>
    </div>
  );
}

const PREVIEWS: Record<ProjectPreviewKind, () => React.JSX.Element> = {
  banking: BankingPreview,
  kanban: KanbanPreview,
  students: StudentsPreview,
  headless: HeadlessPreview,
  portfolio: PortfolioPreview,
};

const PREVIEW_URLS: Record<ProjectPreviewKind, string> = {
  banking: "bank.danielreyes.dev",
  kanban: "boards.danielreyes.dev",
  students: "students.danielreyes.dev",
  headless: "studio.danielreyes.dev",
  portfolio: "danielreyes.dev",
};

/* ------------------------------ project card ------------------------------ */

function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  const Preview = PREVIEWS[project.preview];

  const openExternal = (e: MouseEvent<HTMLAnchorElement>, url: string) => {
    if (url === "#") e.preventDefault(); // placeholder until real URLs are added
  };

  return (
    <Reveal>
      <SpotlightCard className="group overflow-hidden rounded-2xl border border-ink-200 bg-white/70 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-xl hover:shadow-emerald-500/[0.05] dark:border-ink-800 dark:bg-ink-900/70">
        <article className={`grid lg:grid-cols-2 ${flip ? "lg:[direction:rtl]" : ""}`}>
          {/* Preview */}
          <div className="relative overflow-hidden border-b border-ink-200 bg-ink-100/60 p-5 sm:p-7 lg:border-b-0 lg:[direction:ltr] dark:border-ink-800 dark:bg-ink-950/60">
            <div className={`absolute inset-0 ${project.accentBg} opacity-60`} aria-hidden="true" />
            <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative transition-transform duration-500 ease-out group-hover:scale-[1.025]">
              <div className="overflow-hidden rounded-lg border border-ink-700/80 bg-[#0d1219] text-ink-100 shadow-2xl shadow-ink-950/50 ring-1 ring-white/5">
                <div className="flex items-center justify-between border-b border-ink-700/70 px-3.5 py-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-[#f4645f]/80" />
                    <span className="h-2 w-2 rounded-full bg-[#f5bf4f]/80" />
                    <span className="h-2 w-2 rounded-full bg-[#62c554]/80" />
                  </div>
                  <p className="font-mono text-[9.5px] text-ink-400">{PREVIEW_URLS[project.preview]}</p>
                  <span className="h-2 w-2 rounded-sm border border-ink-600" aria-hidden="true" />
                </div>
                <div className="aspect-[16/10]">
                  <Preview />
                </div>
              </div>
            </div>
          </div>

          {/* Details */}
          <div className="flex flex-col p-6 sm:p-8 lg:[direction:ltr]">
            <div className="flex items-center justify-between">
              <p className={`font-mono text-xs font-semibold tracking-[0.2em] ${project.accentText}`}>{project.index}</p>
              {project.badge ? <Tag tone="wp">{project.badge}</Tag> : null}
            </div>
            <h3 className="mt-4 font-display text-[22px] font-semibold tracking-tight text-ink-900 sm:text-2xl dark:text-ink-50">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-[11.5px] text-ink-400">{project.tagline}</p>
            <p className="mt-4 text-[14.5px] leading-relaxed text-ink-500 dark:text-ink-300">{project.description}</p>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technology stack">
              {project.stack.map((tech) => (
                <li key={tech}>
                  <Tag>{tech}</Tag>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-2.5 border-t border-ink-200 pt-6 lg:mt-auto dark:border-ink-800">
              <a
                href={project.githubUrl}
                onClick={(e) => openExternal(e, project.githubUrl)}
                target="_blank"
                rel="noreferrer"
                title={project.githubUrl === "#" ? "GitHub link — placeholder URL" : "View source on GitHub"}
                className="inline-flex items-center gap-2 rounded-lg border border-ink-300 px-3.5 py-2 text-[13px] font-semibold text-ink-700 transition-all duration-200 hover:border-emerald-500/50 hover:text-emerald-600 dark:border-ink-600 dark:text-ink-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={project.liveUrl}
                onClick={(e) => openExternal(e, project.liveUrl)}
                target="_blank"
                rel="noreferrer"
                title={project.liveUrl === "#" ? "Live demo — placeholder URL" : "Open the live demo"}
                className="group/demo inline-flex items-center gap-2 rounded-lg bg-ink-900 px-3.5 py-2 text-[13px] font-semibold text-ink-50 transition-all duration-200 hover:bg-emerald-500 hover:text-ink-950 dark:bg-ink-100 dark:text-ink-900 dark:hover:bg-emerald-400"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
                Live Demo
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/demo:translate-x-0.5 group-hover/demo:-translate-y-0.5" aria-hidden="true" />
              </a>
              {project.caseStudyUrl ? (
                <a
                  href={project.caseStudyUrl}
                  onClick={(e) => openExternal(e, project.caseStudyUrl ?? "#")}
                  target="_blank"
                  rel="noreferrer"
                  title="Case study — placeholder URL"
                  className="inline-flex items-center gap-1.5 px-2 py-2 text-[13px] font-semibold text-ink-500 transition-colors duration-200 hover:text-emerald-600 dark:text-ink-300 dark:hover:text-emerald-400"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Case study
                </a>
              ) : null}
            </div>
          </div>
        </article>
      </SpotlightCard>
    </Reveal>
  );
}

/* --------------------------------- section --------------------------------- */

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            titleId="projects-title"
            eyebrow="03 · Featured Projects"
            title="Things I've built and shipped."
            description="Banking systems, management platforms and CMS-powered websites — each one a complete product with a real backend, a real database and real users in mind."
          />
          <Reveal delay={0.15} className="pb-1">
            <p className="font-mono text-[11px] tracking-[0.2em] text-ink-400 uppercase">{PROJECTS.length} featured builds</p>
          </Reveal>
        </div>

        <div className="mt-12 space-y-7">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
