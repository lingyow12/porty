import { ArrowRight } from "lucide-react";
import { FOCUS_AREAS, FOCUS_NOTE } from "../data/content";
import { Reveal, SectionHeading } from "./ui";

export default function Experience() {
  const NoteIcon = FOCUS_NOTE.icon;
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          titleId="experience-title"
          eyebrow="07 · Experience & Focus"
          title="Where I do my best work."
          description="Eleven areas I've shipped in repeatedly — the shortlist I'd want backing any project I take on."
        />

        <ul className="mt-12 grid gap-x-12 sm:grid-cols-2">
          {FOCUS_AREAS.map((area, i) => {
            const Icon = area.icon;
            return (
              <Reveal key={area.label} delay={(i % 2) * 0.05 + Math.floor(i / 2) * 0.03}>
                <li className="group flex items-center gap-4 border-b border-ink-200 py-4 transition-colors duration-200 hover:border-emerald-500/30 dark:border-ink-800">
                  <span className="font-mono text-[11px] text-ink-400 tabular-nums dark:text-ink-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-ink-200 text-ink-500 transition-all duration-300 group-hover:border-emerald-500/40 group-hover:text-emerald-600 dark:border-ink-700 dark:text-ink-300 dark:group-hover:text-emerald-400">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-display text-[15px] font-medium tracking-tight text-ink-800 transition-transform duration-300 group-hover:translate-x-1 dark:text-ink-100">
                    {area.label}
                  </span>
                  <ArrowRight
                    className="ml-auto h-4 w-4 -translate-x-1 text-emerald-500 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                </li>
              </Reveal>
            );
          })}
        </ul>

        <Reveal delay={0.15} className="mt-10">
          <p className="inline-flex items-center gap-3 rounded-lg border border-emerald-500/25 bg-emerald-500/[0.06] px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300">
            <NoteIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
            {FOCUS_NOTE.text}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
