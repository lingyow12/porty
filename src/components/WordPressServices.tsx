import { MessageSquarePlus } from "lucide-react";
import { WP_INTRO, WP_SERVICES, presetProjectType } from "../data/content";
import { Reveal, SectionHeading, SpotlightCard } from "./ui";

export default function WordPressServices() {
  return (
    <section id="wordpress" aria-labelledby="wordpress-title" className="relative scroll-mt-24 py-24 sm:py-28">
      {/* Tinted band so the CMS specialty reads as its own zone */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 border-y border-wp-500/10 bg-wp-500/[0.035] dark:bg-wp-500/[0.05]" />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          titleId="wordpress-title"
          eyebrow="04 · WordPress Services"
          title="WordPress, done properly."
          description={WP_INTRO}
          accent="wp"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WP_SERVICES.map((service, i) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={(i % 4) * 0.07}>
                <SpotlightCard className="group h-full rounded-xl border border-ink-200 bg-white/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-wp-500/40 hover:shadow-lg hover:shadow-wp-500/[0.07] dark:border-ink-800 dark:bg-ink-900/70">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-wp-500/25 bg-wp-500/[0.08] text-wp-600 transition-transform duration-300 group-hover:scale-105 dark:text-wp-300">
                    <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-[15px] leading-snug font-semibold tracking-tight text-ink-900 dark:text-ink-50">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-ink-500 dark:text-ink-300">{service.description}</p>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.1} className="mt-12 flex flex-col items-start gap-4 rounded-xl border border-wp-500/20 bg-wp-500/[0.05] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-display text-lg font-semibold tracking-tight text-ink-900 dark:text-ink-50">
              Planning a WordPress build?
            </p>
            <p className="mt-1 text-sm text-ink-500 dark:text-ink-300">
              Tell me about your content, your users and your goals — I'll suggest the right architecture.
            </p>
          </div>
          <button
            type="button"
            onClick={() => presetProjectType("WordPress website")}
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-wp-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-wp-500/20 transition-all duration-200 hover:bg-wp-400"
          >
            <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
            Discuss a WordPress Project
          </button>
        </Reveal>
      </div>
    </section>
  );
}
