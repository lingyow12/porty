import { ABOUT_DOMAINS, ABOUT_PARAGRAPHS, STATS } from "../data/content";
import { Reveal, SectionHeading, SpotlightCard, Tag } from "./ui";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        {/* Sticky narrative */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading
            titleId="about-title"
            eyebrow="01 · About"
            title="Complete systems, end to end."
            description="Full-stack development across fintech, education, project management and business applications."
          />
          <div className="mt-7 space-y-5">
            {ABOUT_PARAGRAPHS.map((paragraph, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="text-[15.5px] leading-relaxed text-ink-600 dark:text-ink-200">{paragraph}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} className="mt-8">
            <p className="font-mono text-[11px] tracking-[0.24em] text-ink-400 uppercase">Domain experience</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {ABOUT_DOMAINS.map((domain) => (
                <Tag key={domain} tone="emerald">
                  {domain}
                </Tag>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Stat cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          {STATS.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <Reveal key={stat.label} delay={i * 0.07} className={i % 2 === 1 ? "sm:translate-y-6" : ""}>
                <SpotlightCard className="group h-full rounded-xl border border-ink-200 bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/35 hover:shadow-lg hover:shadow-emerald-500/[0.06] dark:border-ink-800 dark:bg-ink-900/70">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-emerald-500/20 bg-emerald-500/[0.08] text-emerald-600 transition-transform duration-300 group-hover:scale-105 dark:text-emerald-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-[17px] font-semibold tracking-tight text-ink-900 dark:text-ink-50">
                    {stat.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500 dark:text-ink-300">{stat.description}</p>
                  <span className="mt-5 block font-mono text-[11px] text-ink-400 dark:text-ink-500">
                    {String(i + 1).padStart(2, "0")} / {String(STATS.length).padStart(2, "0")}
                  </span>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
