import { useRef, type MouseEvent, type ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

/* ----------------------------- reveal motion ----------------------------- */

interface RevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}

/** Scroll-triggered reveal that respects prefers-reduced-motion. */
export function Reveal({ children, delay = 0, y = 22, className, once = true }: RevealProps) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;

  const variants: Variants = {
    hidden: { opacity: 0, y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay, ease: [0.21, 0.6, 0.35, 1] },
    },
  };

  return (
    <motion.div className={className} variants={variants} initial="hidden" whileInView="show" viewport={{ once, margin: "-60px" }}>
      {children}
    </motion.div>
  );
}

/* ---------------------------- section heading ---------------------------- */

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  accent?: "emerald" | "wp";
  titleId?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "left", accent = "emerald", titleId }: SectionHeadingProps) {
  const accentText = accent === "emerald" ? "text-emerald-500" : "text-wp-400";
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`font-mono text-[11px] font-medium tracking-[0.28em] uppercase ${accentText}`}>
        <span className="mr-2 inline-block h-px w-8 translate-y-[-3px] bg-current align-middle opacity-60" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 id={titleId} className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink-900 sm:text-4xl dark:text-ink-50">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-ink-500 dark:text-ink-300">{description}</p>
      ) : null}
    </Reveal>
  );
}

/* ------------------------------ spotlight card ---------------------------- */

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

/** Card whose border + inner glow follow the cursor. */
export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div ref={ref} onMouseMove={onMove} className={`spotlight-card ${className}`}>
      {children}
    </div>
  );
}

/* ---------------------------------- tag ----------------------------------- */

export function Tag({ children, tone = "neutral" }: { children: ReactNode; tone?: "neutral" | "emerald" | "wp" }) {
  const tones: Record<string, string> = {
    neutral:
      "border-ink-200 bg-ink-100/60 text-ink-600 dark:border-ink-700 dark:bg-ink-800/70 dark:text-ink-200",
    emerald:
      "border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-700 dark:border-emerald-400/25 dark:bg-emerald-400/[0.08] dark:text-emerald-300",
    wp: "border-wp-500/25 bg-wp-500/[0.08] text-wp-600 dark:border-wp-400/25 dark:bg-wp-400/[0.08] dark:text-wp-300",
  };
  return (
    <span
      className={`inline-flex items-center rounded-md border px-2.5 py-1 font-mono text-[11px] leading-none font-medium tracking-tight transition-colors duration-200 ${tones[tone]}`}
    >
      {children}
    </span>
  );
}

/* ------------------------------ monogram logo ----------------------------- */

export function Monogram({ size = "md" }: { size?: "sm" | "md" }) {
  const dims = size === "sm" ? "h-7 w-7 text-[11px]" : "h-9 w-9 text-xs";
  return (
    <span
      className={`inline-flex ${dims} shrink-0 items-center justify-center rounded-lg bg-ink-900 font-mono font-semibold tracking-tight text-emerald-400 ring-1 ring-ink-700 dark:bg-ink-800 dark:ring-ink-600`}
      aria-hidden="true"
    >
      DR
    </span>
  );
}
