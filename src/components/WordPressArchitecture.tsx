import { Fragment, useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, CloudOff, RefreshCw } from "lucide-react";
import { ARCH_NODES, ARCH_NOTES } from "../data/content";
import { fetchPosts, isWordPressConfigured } from "../lib/wordpress/client";
import { MOCK_POST_COLLECTION } from "../lib/wordpress/mocks";
import type { WPPostCollection } from "../lib/wordpress/types";
import { Reveal, SectionHeading, SpotlightCard, Tag } from "./ui";

/* ------------------------------ flow connector ------------------------------ */

function Connector({ vertical }: { vertical?: boolean }) {
  return (
    <div
      className={`flex items-center justify-center text-ink-400 dark:text-ink-500 ${
        vertical ? "h-8 lg:hidden" : "hidden w-9 lg:flex"
      }`}
      aria-hidden="true"
    >
      <svg viewBox={vertical ? "0 0 12 34" : "0 0 36 12"} className={vertical ? "h-8 w-3" : "h-3 w-9"}>
        {vertical ? (
          <>
            <line x1="6" y1="0" x2="6" y2="26" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" className="animate-dash" />
            <path d="M1.5 26 6 33l4.5-7" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </>
        ) : (
          <>
            <line x1="0" y1="6" x2="28" y2="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 4" className="animate-dash" />
            <path d="M28 1.5 35 6l-7 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </>
        )}
      </svg>
    </div>
  );
}

const NODE_ACCENTS: Record<string, { border: string; icon: string; bar: string }> = {
  wp: { border: "hover:border-wp-500/40", icon: "bg-wp-500/[0.09] text-wp-600 dark:text-wp-300 border-wp-500/25", bar: "bg-wp-500" },
  neutral: { border: "hover:border-ink-400/40", icon: "bg-ink-500/[0.09] text-ink-600 dark:text-ink-200 border-ink-300 dark:border-ink-600", bar: "bg-ink-400" },
  emerald: { border: "hover:border-emerald-500/40", icon: "bg-emerald-500/[0.09] text-emerald-600 dark:text-emerald-400 border-emerald-500/25", bar: "bg-emerald-500" },
  ink: { border: "hover:border-ink-500/50", icon: "bg-ink-800/[0.09] text-ink-700 dark:text-ink-100 border-ink-300 dark:border-ink-600", bar: "bg-ink-700 dark:bg-ink-200" },
};

/* -------------------------------- posts feed -------------------------------- */

type FeedState =
  | { status: "loading" }
  | { status: "error"; collection: WPPostCollection }
  | { status: "ready"; collection: WPPostCollection };

function formatDate(iso: string) {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function PostsFeed() {
  const [state, setState] = useState<FeedState>({ status: "loading" });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setState({ status: "loading" });
    fetchPosts({ perPage: 3 })
      .then((collection) => {
        if (!cancelled) setState({ status: "ready", collection });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error", collection: MOCK_POST_COLLECTION });
      });
    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  return (
    <Reveal delay={0.1}>
      <div className="rounded-2xl border border-ink-200 bg-white/70 p-6 sm:p-8 dark:border-ink-800 dark:bg-ink-900/70">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-ink-900 dark:text-ink-50">
              Latest from WordPress
            </h3>
            <p className="mt-0.5 text-sm text-ink-500 dark:text-ink-300">
              Posts fetched through the typed API layer in <code className="font-mono text-[12px] text-emerald-600 dark:text-emerald-400">lib/wordpress</code>.
            </p>
          </div>
          {state.status === "loading" ? (
            <Tag>Fetching…</Tag>
          ) : state.status === "ready" ? (
            <Tag tone="emerald">
              Live · {state.collection.source === "wordpress-graphql" ? "WPGraphQL" : "REST API"}
            </Tag>
          ) : (
            <button
              type="button"
              onClick={() => setReloadKey((k) => k + 1)}
              className="group inline-flex items-center gap-2"
              title="Retry fetching from WordPress"
            >
              <Tag tone="wp">Demo content · WordPress offline</Tag>
              <RefreshCw className="h-3.5 w-3.5 text-ink-400 transition-transform duration-300 group-hover:rotate-90" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {state.status === "loading"
            ? [0, 1, 2].map((i) => (
                <div key={i} className="animate-pulse rounded-xl border border-ink-200 p-5 dark:border-ink-800" aria-hidden="true">
                  <span className="block h-4 w-20 rounded bg-ink-200/80 dark:bg-ink-800" />
                  <span className="mt-4 block h-3.5 w-full rounded bg-ink-200/80 dark:bg-ink-800" />
                  <span className="mt-2 block h-3.5 w-3/4 rounded bg-ink-200/80 dark:bg-ink-800" />
                  <span className="mt-4 block h-3 w-24 rounded bg-ink-200/60 dark:bg-ink-800" />
                </div>
              ))
            : state.collection.posts.map((post) => (
                <SpotlightCard
                  key={post.id}
                  className="group flex h-full flex-col rounded-xl border border-ink-200 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-wp-500/40 dark:border-ink-800 dark:bg-ink-900"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Tag tone="wp">{post.categories[0]?.name ?? "Writing"}</Tag>
                    <time dateTime={post.date} className="font-mono text-[10.5px] text-ink-400">
                      {formatDate(post.date)}
                    </time>
                  </div>
                  <h4 className="mt-3.5 font-display text-[15.5px] leading-snug font-semibold tracking-tight text-ink-900 dark:text-ink-50">
                    {post.title}
                  </h4>
                  <p className="mt-2 line-clamp-3 text-[13px] leading-relaxed text-ink-500 dark:text-ink-300">{post.excerpt}</p>
                  <div className="mt-4 flex items-center justify-between border-t border-ink-200 pt-3.5 lg:mt-auto dark:border-ink-800">
                    <span className="text-xs text-ink-400">{post.author?.name ?? "Daniel Reyes"}</span>
                    <a
                      href={post.link}
                      onClick={(e) => {
                        if (post.link === "#") e.preventDefault();
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-wp-600 transition-colors hover:text-wp-500 dark:text-wp-300 dark:hover:text-wp-200"
                      aria-label={`Read: ${post.title}`}
                    >
                      Read
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                    </a>
                  </div>
                </SpotlightCard>
              ))}
        </div>

        {state.status === "error" ? (
          <p className="mt-5 flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3 text-[13px] text-amber-800 dark:text-amber-300">
            <CloudOff className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              WordPress isn't configured{isWordPressConfigured ? " or is unreachable right now" : ""} — showing local mock
              posts. Set <code className="font-mono text-[12px]">VITE_WORDPRESS_API_URL</code> (or{" "}
              <code className="font-mono text-[12px]">VITE_WORDPRESS_GRAPHQL_URL</code>) in <code className="font-mono text-[12px]">.env.local</code>{" "}
              to pull live content. The layout never breaks.
            </span>
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}

/* --------------------------------- section --------------------------------- */

export default function WordPressArchitecture() {
  return (
    <section
      id="wordpress-architecture"
      aria-labelledby="wordpress-architecture-title"
      className="scroll-mt-24 py-24 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          titleId="wordpress-architecture-title"
          eyebrow="05 · WordPress + Next.js"
          title="How the headless pipeline fits together."
          description="Editors stay in WordPress. Developers stay in TypeScript. The API keeps them honest."
          accent="wp"
        />

        {/* Pipeline */}
        <div className="mt-12 flex flex-col lg:grid lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-stretch">
          {ARCH_NODES.map((node, i) => {
            const Icon = node.icon;
            const accent = NODE_ACCENTS[node.accent];
            return (
              <Fragment key={node.title}>
                {i > 0 ? (
                  <>
                    <Connector />
                    <Connector vertical />
                  </>
                ) : null}
                <Reveal delay={i * 0.09} className="min-w-0">
                  <SpotlightCard
                    className={`group relative h-full overflow-hidden rounded-xl border border-ink-200 bg-white/70 p-5 transition-all duration-300 hover:-translate-y-1 dark:border-ink-800 dark:bg-ink-900/70 ${accent.border}`}
                  >
                    <span className={`absolute inset-x-0 top-0 h-0.5 ${accent.bar}`} aria-hidden="true" />
                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border ${accent.icon}`}>
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <p className="mt-4 font-mono text-[10px] tracking-[0.22em] text-ink-400 uppercase">Step {i + 1}</p>
                    <h3 className="mt-1.5 font-display text-[16px] font-semibold tracking-tight text-ink-900 dark:text-ink-50">
                      {node.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink-500 dark:text-ink-300">{node.detail}</p>
                  </SpotlightCard>
                </Reveal>
              </Fragment>
            );
          })}
        </div>

        {/* Notes */}
        <ul className="mt-10 grid gap-x-10 gap-y-3.5 sm:grid-cols-2">
          {ARCH_NOTES.map((note, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <li className="flex items-start gap-3 text-[14px] leading-relaxed text-ink-600 dark:text-ink-200">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" aria-hidden="true" />
                {note}
              </li>
            </Reveal>
          ))}
        </ul>

        {/* Live / mock posts */}
        <div className="mt-14">
          <PostsFeed />
        </div>
      </div>
    </section>
  );
}
