import { ArrowRight } from "lucide-react";
import { PROCESS_STEPS, scrollToId } from "../data/content";
import { Reveal, SectionHeading, SpotlightCard } from "./ui";

export default function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          titleId="process-title"
          eyebrow="06 · Development Process"
          title="From first call to production."
          description="A repeatable, transparent process — the same seven steps whether it's a banking backend or a brochure site."
        />

        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.title} delay={(i % 4) * 0.07}>
                <SpotlightCard className="group relative h-full overflow-hidden rounded-xl border border-ink-200 bg-white/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/35 dark:border-ink-800 dark:bg-ink-900/70">
                  <span
                    className="pointer-events-none absolute -top-3 -right-1 font-display text-[64px] leading-none font-bold text-ink-100 transition-colors duration-300 select-none group-hover:text-emerald-500/15 dark:text-ink-800"
                    aria-hidden="true"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/[0.08] text-emerald-600 dark:text-emerald-400">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="relative mt-4 font-display text-[15.5px] font-semibold tracking-tight text-ink-900 dark:text-ink-50">
                    {step.title}
                  </h3>
                  <p className="relative mt-2 text-[13px] leading-relaxed text-ink-500 dark:text-ink-300">{step.description}</p>
                </SpotlightCard>
              </Reveal>
            );
          })}

          {/* Closing cell — completes the grid and routes to contact */}
          <Reveal delay={0.21}>
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="group flex h-full min-h-[150px] w-full flex-col items-start justify-between rounded-xl border border-dashed border-emerald-500/40 bg-emerald-500/[0.04] p-5 text-left transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500 hover:bg-emerald-500/[0.08]"
            >
              <span className="font-mono text-[10px] tracking-[0.22em] text-emerald-600 uppercase dark:text-emerald-400">
                Step 08 — yours
              </span>
              <span>
                <span className="block font-display text-[16px] font-semibold tracking-tight text-ink-900 dark:text-ink-50">
                  Bring me the problem.
                </span>
                <span className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-emerald-600 dark:text-emerald-400">
                  Start a project
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
            </button>
          </Reveal>
        </ol>
      </div>
    </section>
  );
}
