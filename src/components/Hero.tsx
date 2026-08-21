import { useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { HERO_TECH, SITE, SOCIALS, prefersReducedMotion, scrollToId } from "../data/content";

/* ------------------------------- terminal ------------------------------- */

const CODE_LINES: ReactNode[] = [
  <>
    <span className="text-violet-300">const</span> <span className="text-sky-300">developer</span>{" "}
    <span className="text-ink-300">=</span> <span className="text-ink-300">{"{"}</span>
  </>,
  <>
    {"  "}name<span className="text-ink-400">:</span> <span className="text-emerald-300">"Daniel Reyes"</span>
    <span className="text-ink-400">,</span>
  </>,
  <>
    {"  "}role<span className="text-ink-400">:</span> <span className="text-emerald-300">"Full-Stack Developer"</span>
    <span className="text-ink-400">,</span>
  </>,
  <>
    {"  "}stack<span className="text-ink-400">:</span> <span className="text-ink-300">[</span>
    <span className="text-emerald-300">"Next.js"</span>
    <span className="text-ink-400">,</span> <span className="text-emerald-300">"Laravel"</span>
    <span className="text-ink-400">,</span> <span className="text-emerald-300">"Spring Boot"</span>
    <span className="text-ink-300">]</span>
    <span className="text-ink-400">,</span>
  </>,
  <>
    {"  "}cms<span className="text-ink-400">:</span> <span className="text-emerald-300">"WordPress · headless"</span>
    <span className="text-ink-400">,</span>
  </>,
  <>
    {"  "}deploy<span className="text-ink-400">:</span> <span className="text-emerald-300">"Vercel"</span>
    <span className="text-ink-400">,</span>
  </>,
  <>
    {"  "}available<span className="text-ink-400">:</span> <span className="text-violet-300">true</span>
    <span className="text-ink-400">,</span>
  </>,
  <>
    <span className="text-ink-300">{"};"}</span>
  </>,
];

function Terminal() {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? CODE_LINES.length : 0);

  useEffect(() => {
    if (reduce || prefersReducedMotion()) {
      setShown(CODE_LINES.length);
      return;
    }
    const timer = setInterval(() => {
      setShown((s) => {
        if (s >= CODE_LINES.length) {
          clearInterval(timer);
          return s;
        }
        return s + 1;
      });
    }, 340);
    return () => clearInterval(timer);
  }, [reduce]);

  const done = shown >= CODE_LINES.length;

  return (
    <div className="relative overflow-hidden rounded-xl border border-ink-700 bg-[#0b0f16] shadow-2xl shadow-ink-950/40 ring-1 ring-white/5">
      {/* header */}
      <div className="flex items-center justify-between border-b border-ink-700/80 px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#f4645f]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#f5bf4f]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#62c554]" />
        </div>
        <p className="font-mono text-[11px] text-ink-400">daniel@dev — ~/portfolio</p>
        <span className="font-mono text-[10px] text-ink-500">zsh</span>
      </div>

      {/* body */}
      <div className="min-h-[264px] px-5 py-4 font-mono text-[12.5px] leading-[1.9] text-ink-100 sm:text-[13px]">
        <p className="text-ink-400">
          <span className="text-emerald-400">➜</span> <span className="text-wp-300">~</span> cat developer.ts
        </p>
        {CODE_LINES.slice(0, shown).map((line, i) => (
          <p key={i} className="whitespace-pre">
            {line}
            {!done && i === shown - 1 ? (
              <span className="animate-blink ml-0.5 inline-block h-[15px] w-[7px] translate-y-[2px] bg-emerald-400/90" aria-hidden="true" />
            ) : null}
          </p>
        ))}
        {done ? (
          <p className="whitespace-pre text-ink-400">
            <span className="text-emerald-400">➜</span> <span className="text-wp-300">~</span>{" "}
            <span className="animate-blink ml-0.5 inline-block h-[15px] w-[7px] translate-y-[2px] bg-emerald-400/90" aria-hidden="true" />
          </p>
        ) : null}
      </div>

      {/* status bar */}
      <div className="flex items-center justify-between border-t border-ink-700/80 bg-ink-900/60 px-4 py-2 font-mono text-[10.5px] text-ink-400">
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          vercel · production
        </span>
        <span>main · ✓ deployed</span>
      </div>
    </div>
  );
}

/* ------------------------------ headline ------------------------------ */

function MaskedLine({ children, delay }: { children: ReactNode; delay: number }) {
  const reduce = useReducedMotion();
  if (reduce) return <span className="block">{children}</span>;
  return (
    <span className="block overflow-hidden pb-[0.12em]">
      <motion.span
        className="block"
        initial={{ y: "112%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.85, delay, ease: [0.21, 0.6, 0.35, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

const SOCIAL_ICONS = [Github, Linkedin, Mail];

/* -------------------------------- hero -------------------------------- */

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section id="top" aria-label="Introduction" className="relative pt-32 pb-10 sm:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Copy */}
        <div>
          <motion.p
            initial={reduce ? undefined : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] py-1.5 pr-4 pl-3 text-[13px] font-medium text-emerald-700 dark:text-emerald-300"
          >
            <span className="animate-pulse-dot h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            Available for freelance and development opportunities
          </motion.p>

          <h1 className="mt-7 font-display text-[2.6rem] leading-[1.04] font-semibold tracking-tight text-ink-900 sm:text-6xl lg:text-[4.1rem] dark:text-ink-50">
            <MaskedLine delay={0.08}>Building</MaskedLine>
            <MaskedLine delay={0.18}>
              <span className="text-emerald-600 dark:text-emerald-400">reliable</span> digital
            </MaskedLine>
            <MaskedLine delay={0.28}>products for the</MaskedLine>
            <MaskedLine delay={0.38}>modern web.</MaskedLine>
          </h1>

          <motion.p
            initial={reduce ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-500 dark:text-ink-300"
          >
            I'm a full-stack developer creating scalable applications, high-converting websites, and
            polished digital experiences using Next.js, Laravel, Spring Boot, WordPress, and modern
            web technologies.
          </motion.p>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.62 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => scrollToId("projects")}
              className="group inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-ink-950 shadow-lg shadow-emerald-500/20 transition-all duration-200 hover:bg-emerald-400 hover:shadow-emerald-500/30"
            >
              View My Work
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="inline-flex items-center gap-2 rounded-lg border border-ink-300 px-5 py-3 text-sm font-semibold text-ink-700 transition-all duration-200 hover:border-emerald-500/50 hover:text-emerald-600 dark:border-ink-600 dark:text-ink-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
            >
              Contact Me
            </button>
            <a
              href={SITE.cvUrl}
              download
              className="group inline-flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-ink-500 transition-colors duration-200 hover:text-emerald-600 dark:text-ink-300 dark:hover:text-emerald-400"
            >
              <ArrowDownToLine className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={reduce ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.78 }}
            className="mt-9 flex flex-wrap items-center gap-x-5 gap-y-4"
          >
            <div className="flex items-center gap-2">
              {SOCIALS.map((social, i) => {
                const Icon = SOCIAL_ICONS[i];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink-200 text-ink-500 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/40 hover:text-emerald-600 dark:border-ink-700 dark:text-ink-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-400"
                  >
                    {Icon ? <Icon className="h-[18px] w-[18px]" aria-hidden="true" /> : null}
                  </a>
                );
              })}
            </div>
            <span className="hidden h-5 w-px bg-ink-200 sm:block dark:bg-ink-700" aria-hidden="true" />
            <p className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-wide text-ink-400 dark:text-ink-400">
              <span className="uppercase tracking-[0.2em]">currently&nbsp;with</span>
              {["Next.js", "Laravel", "Spring Boot", "WordPress"].map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-ink-200 bg-ink-100/60 px-2 py-1 text-[11px] text-ink-600 transition-colors duration-200 hover:border-emerald-500/40 hover:text-emerald-600 dark:border-ink-700 dark:bg-ink-800/70 dark:text-ink-200 dark:hover:text-emerald-400"
                >
                  {tech}
                </span>
              ))}
            </p>
          </motion.div>
        </div>

        {/* Terminal */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 26, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.21, 0.6, 0.35, 1] }}
          className="relative"
        >
          <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-2xl bg-emerald-500/[0.06] blur-2xl" />
          <Terminal />

          {/* floating chips */}
          {!reduce ? (
            <>
              <motion.div
                className="absolute -bottom-5 -left-4 hidden items-center gap-2 rounded-lg border border-wp-500/30 bg-ink-900/95 px-3 py-2 font-mono text-[11px] text-wp-300 shadow-xl sm:flex dark:bg-ink-800"
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-wp-400" aria-hidden="true" />
                REST API / WPGraphQL
              </motion.div>
              <motion.div
                className="absolute -top-5 -right-3 hidden items-center gap-2 rounded-lg border border-emerald-500/30 bg-ink-900/95 px-3 py-2 font-mono text-[11px] text-emerald-300 shadow-xl sm:flex dark:bg-ink-800"
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                headless CMS → static site
              </motion.div>
            </>
          ) : null}
        </motion.div>
      </div>

      {/* Tech marquee */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1 }}
        className="mt-20 border-y border-ink-200/80 py-4 dark:border-ink-800"
        aria-hidden="true"
      >
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex w-max shrink-0 items-center gap-8 pr-8">
            {[...HERO_TECH, ...HERO_TECH].map((tech, i) => (
              <span key={`${tech}-${i}`} className="flex items-center gap-8 font-mono text-[12px] tracking-[0.18em] whitespace-nowrap text-ink-400 uppercase dark:text-ink-400">
                {tech}
                <span className="inline-block h-1 w-1 rotate-45 bg-emerald-500/70" />
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
