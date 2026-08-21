import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_LINKS, SITE } from "../data/content";
import { useActiveSection, useScrolled, useTheme } from "../lib/hooks";
import { Monogram } from "./ui";

function ThemeToggle() {
  const [theme, toggle] = useTheme();
  const dark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="group inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 bg-white/60 text-ink-500 transition-all duration-200 hover:border-emerald-500/40 hover:text-emerald-600 dark:border-ink-700 dark:bg-ink-800/60 dark:text-ink-300 dark:hover:border-emerald-400/40 dark:hover:text-emerald-400"
    >
      <span className="relative block h-4 w-4">
        <Sun
          className={`absolute inset-0 transition-all duration-300 ${dark ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-50 opacity-0"}`}
          aria-hidden="true"
        />
        <Moon
          className={`absolute inset-0 transition-all duration-300 ${dark ? "rotate-90 scale-50 opacity-0" : "rotate-0 scale-100 opacity-100"}`}
          aria-hidden="true"
        />
      </span>
    </button>
  );
}

export default function Navbar() {
  const scrolled = useScrolled(14);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(NAV_LINKS.map((l) => l.id));
  const reduce = useReducedMotion();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-ink-200/70 bg-ink-50/85 backdrop-blur-md dark:border-ink-800/80 dark:bg-ink-950/80"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
          }}
          className="group flex items-center gap-3"
          aria-label="Daniel Reyes — back to top"
        >
          <Monogram />
          <span className="font-display text-[15px] font-semibold tracking-tight text-ink-900 dark:text-ink-50">
            daniel<span className="text-emerald-500">.</span>reyes
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-ink-900 dark:text-ink-50"
                    : "text-ink-500 hover:text-ink-800 dark:text-ink-300 dark:hover:text-ink-100"
                }`}
              >
                <span
                  className={`absolute top-1/2 left-0 h-1 w-1 -translate-y-1/2 rounded-full bg-emerald-500 transition-all duration-300 ${
                    isActive ? "scale-100 opacity-100" : "scale-0 opacity-0"
                  }`}
                  aria-hidden="true"
                />
                {link.label}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href={SITE.cvUrl}
            download
            className="hidden items-center gap-2 rounded-lg border border-ink-300/80 px-3.5 py-2 text-sm font-semibold text-ink-700 transition-all duration-200 hover:border-emerald-500/50 hover:text-emerald-600 sm:inline-flex dark:border-ink-600 dark:text-ink-200 dark:hover:border-emerald-400/50 dark:hover:text-emerald-400"
          >
            <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
            CV
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 text-ink-600 transition-colors md:hidden dark:border-ink-700 dark:text-ink-200"
          >
            {open ? <X className="h-4.5 w-4.5" aria-hidden="true" /> : <Menu className="h-4.5 w-4.5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="border-t border-ink-200/70 bg-ink-50/95 backdrop-blur-md md:hidden dark:border-ink-800 dark:bg-ink-950/95"
          >
            <div className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-[15px] font-medium transition-colors ${
                        active === link.id
                          ? "bg-emerald-500/[0.08] text-emerald-700 dark:text-emerald-400"
                          : "text-ink-600 hover:bg-ink-100 dark:text-ink-200 dark:hover:bg-ink-800"
                      }`}
                    >
                      {link.label}
                      <span className="font-mono text-[10px] tracking-widest text-ink-400 dark:text-ink-500">
                        {String(NAV_LINKS.indexOf(link) + 1).padStart(2, "0")}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={SITE.cvUrl}
                download
                onClick={() => setOpen(false)}
                className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-ink-950 transition-colors hover:bg-emerald-400"
              >
                <ArrowDownToLine className="h-4 w-4" aria-hidden="true" />
                Download CV
              </a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
