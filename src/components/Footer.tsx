import { ArrowUp, ArrowUpRight, Github, Heart, Linkedin } from "lucide-react";
import { NAV_LINKS, SITE, SOCIALS, prefersReducedMotion } from "../data/content";
import { Monogram } from "./ui";

export default function Footer() {
  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <footer className="border-t border-ink-200 bg-ink-100/50 dark:border-ink-800 dark:bg-ink-900/40">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.2fr_0.9fr_0.9fr]">
          {/* Brand */}
          <div>
            <a href="#top" onClick={(e) => { e.preventDefault(); backToTop(); }} className="flex items-center gap-3" aria-label="Back to top">
              <Monogram />
              <span className="font-display text-[15px] font-semibold tracking-tight text-ink-900 dark:text-ink-50">
                daniel<span className="text-emerald-500">.</span>reyes
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-500 dark:text-ink-300">
              Full-stack developer building reliable applications, high-performance websites and
              flexible WordPress platforms.
            </p>
            <p className="mt-4 font-mono text-[11px] tracking-wide text-ink-400 dark:text-ink-500">
              {SITE.location}
            </p>
          </div>

          {/* Sitemap */}
          <nav aria-label="Footer">
            <p className="font-mono text-[11px] tracking-[0.24em] text-ink-400 uppercase">Sitemap</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-ink-600 transition-colors duration-200 hover:text-emerald-600 dark:text-ink-200 dark:hover:text-emerald-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={SITE.cvUrl} download className="text-sm text-ink-600 transition-colors duration-200 hover:text-emerald-600 dark:text-ink-200 dark:hover:text-emerald-400">
                  Download CV
                </a>
              </li>
            </ul>
          </nav>

          {/* Elsewhere */}
          <div>
            <p className="font-mono text-[11px] tracking-[0.24em] text-ink-400 uppercase">Elsewhere</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={SOCIALS[0].href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-ink-600 transition-colors duration-200 hover:text-emerald-600 dark:text-ink-200 dark:hover:text-emerald-400"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  GitHub
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={SOCIALS[1].href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 text-sm text-ink-600 transition-colors duration-200 hover:text-emerald-600 dark:text-ink-200 dark:hover:text-emerald-400"
                >
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                  LinkedIn
                  <ArrowUpRight className="h-3 w-3 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 text-sm text-ink-600 transition-colors duration-200 hover:text-emerald-600 dark:text-ink-200 dark:hover:text-emerald-400"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-5 border-t border-ink-200 pt-7 sm:flex-row sm:items-center dark:border-ink-800">
          <p className="text-[13px] text-ink-500 dark:text-ink-300">
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 text-[13px] text-ink-500 dark:text-ink-300">
            Built with Next.js, WordPress, and deployed on Vercel.
            <Heart className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
          </p>
          <button
            type="button"
            onClick={backToTop}
            aria-label="Back to top"
            className="group inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink-300 text-ink-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-500/50 hover:text-emerald-600 dark:border-ink-600 dark:text-ink-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
          >
            <ArrowUp className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
