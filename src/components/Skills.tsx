import { SKILL_CATEGORIES } from "../data/content";
import { Reveal, SectionHeading, SpotlightCard, Tag } from "./ui";

export default function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="scroll-mt-24 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            titleId="skills-title"
            eyebrow="02 · Skills"
            title="A practical, battle-tested toolbox."
            description="No fake percentages — just the technologies I reach for when shipping real products, grouped by where they live in the stack."
          />
          <Reveal delay={0.15} className="pb-1">
            <p className="font-mono text-[11px] tracking-[0.2em] text-ink-400 uppercase">
              {SKILL_CATEGORIES.length} categories · {SKILL_CATEGORIES.reduce((n, c) => n + c.skills.length, 0)} technologies
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {SKILL_CATEGORIES.map((category, i) => {
            const Icon = category.icon;
            return (
              <Reveal key={category.title} delay={i * 0.06} className={category.span}>
                <SpotlightCard className="group h-full rounded-xl border border-ink-200 bg-white/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/35 dark:border-ink-800 dark:bg-ink-900/70">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink-200 bg-ink-100/70 text-ink-600 transition-colors duration-300 group-hover:border-emerald-500/30 group-hover:text-emerald-600 dark:border-ink-700 dark:bg-ink-800 dark:text-ink-200 dark:group-hover:text-emerald-400">
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-[16px] font-semibold tracking-tight text-ink-900 dark:text-ink-50">
                          {category.title}
                        </h3>
                        <p className="text-xs text-ink-400 dark:text-ink-400">{category.note}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] text-ink-300 dark:text-ink-600">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <li key={skill}>
                        <Tag>{skill}</Tag>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
