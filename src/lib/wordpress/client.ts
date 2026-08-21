/**
 * Headless WordPress client.
 *
 * Set either pair of variables in `.env.local` to go live:
 *
 *   # WordPress REST API (works out of the box on any WP site)
 *   VITE_WORDPRESS_URL=https://your-wordpress-site.com
 *   VITE_WORDPRESS_API_URL=https://your-wordpress-site.com/wp-json/wp/v2
 *
 *   # or WPGraphQL (requires the WPGraphQL plugin)
 *   VITE_WORDPRESS_GRAPHQL_URL=https://your-wordpress-site.com/graphql
 *
 * `NEXT_PUBLIC_*` equivalents are honoured too, so the same folder drops
 * straight into a Next.js App Router project.
 *
 * If nothing is configured (or the site is unreachable) callers should
 * fall back to the mocks in `./mocks` — the portfolio never breaks.
 */

import type {
  WPAuthor,
  WPCategory,
  WPMedia,
  WPPage,
  WPPost,
  WPPostCollection,
  WPRestMedia,
  WPRestPost,
  WPRestTerm,
  WPRestUser,
  WPGraphQLPostsResponse,
} from "./types";

type Env = Record<string, string | undefined>;
const env: Env = (import.meta.env ?? {}) as Env;

export const WORDPRESS_URL =
  env.VITE_WORDPRESS_URL ?? env.NEXT_PUBLIC_WORDPRESS_URL ?? null;

export const WORDPRESS_API_URL =
  env.VITE_WORDPRESS_API_URL ??
  env.NEXT_PUBLIC_WORDPRESS_API_URL ??
  (WORDPRESS_URL ? `${WORDPRESS_URL.replace(/\/$/, "")}/wp-json/wp/v2` : null);

export const WORDPRESS_GRAPHQL_URL =
  env.VITE_WORDPRESS_GRAPHQL_URL ?? env.NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL ?? null;

export const isWordPressConfigured = Boolean(WORDPRESS_API_URL || WORDPRESS_GRAPHQL_URL);

const REQUEST_TIMEOUT = 6000;

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
  try {
    const res = await fetch(url, { ...init, signal: controller.signal });
    if (!res.ok) throw new Error(`WordPress responded with ${res.status}`);
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&hellip;/g, "…")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#8217;|&rsquo;/g, "’")
    .replace(/\s+/g, " ")
    .trim();
}

/* ------------------------------ GraphQL path ------------------------------ */

const POSTS_QUERY = `
  query LatestPosts($first: Int!) {
    posts(first: $first, where: { orderby: { field: DATE, order: DESC } }) {
      nodes {
        databaseId
        slug
        date
        link
        title
        excerpt
        author { node { databaseId name slug } }
        categories { nodes { databaseId name slug } }
        featuredImage { node { databaseId sourceUrl altText } }
      }
    }
  }
`;

async function fetchPostsViaGraphQL(perPage: number): Promise<WPPost[]> {
  if (!WORDPRESS_GRAPHQL_URL) throw new Error("WPGraphQL URL not configured");
  const body = await request<WPGraphQLPostsResponse>(WORDPRESS_GRAPHQL_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: POSTS_QUERY, variables: { first: perPage } }),
  });
  if (body.errors?.length) throw new Error(body.errors[0].message);
  return (body.data?.posts?.nodes ?? []).map((node) => ({
    id: node.databaseId,
    slug: node.slug,
    title: stripHtml(node.title ?? node.slug),
    excerpt: stripHtml(node.excerpt ?? ""),
    date: node.date,
    link: node.link,
    author: node.author?.node
      ? { id: node.author.node.databaseId, name: node.author.node.name, slug: node.author.node.slug, avatarUrl: null }
      : null,
    categories: (node.categories?.nodes ?? []).map((c) => ({ id: c.databaseId, name: c.name, slug: c.slug, count: 0 })),
    featuredImage: node.featuredImage?.node
      ? { id: node.featuredImage.node.databaseId, sourceUrl: node.featuredImage.node.sourceUrl, altText: node.featuredImage.node.altText ?? "" }
      : null,
  }));
}

/* -------------------------------- REST path -------------------------------- */

async function fetchRestUsers(api: string): Promise<Map<number, WPAuthor>> {
  const users = await request<WPRestUser[]>(`${api}/users?per_page=100&_fields=id,name,slug,avatar_urls`).catch(
    () => [] as WPRestUser[],
  );
  return new Map(
    users.map((u) => [u.id, { id: u.id, name: u.name, slug: u.slug, avatarUrl: u.avatar_urls?.["96"] ?? null }]),
  );
}

async function fetchRestCategories(api: string): Promise<Map<number, WPCategory>> {
  const terms = await request<WPRestTerm[]>(`${api}/categories?per_page=100&_fields=id,name,slug,count`).catch(
    () => [] as WPRestTerm[],
  );
  return new Map(terms.map((t) => [t.id, { id: t.id, name: t.name, slug: t.slug, count: t.count }]));
}

async function fetchRestMedia(api: string, id: number): Promise<WPMedia | null> {
  if (!id) return null;
  const media = await request<WPRestMedia>(`${api}/media/${id}?_fields=id,source_url,alt_text`).catch(() => null);
  return media ? { id: media.id, sourceUrl: media.source_url, altText: media.alt_text } : null;
}

async function fetchPostsViaREST(perPage: number): Promise<WPPost[]> {
  if (!WORDPRESS_API_URL) throw new Error("WordPress REST URL not configured");
  const api = WORDPRESS_API_URL;
  const [rawPosts, authors, categories] = await Promise.all([
    request<WPRestPost[]>(`${api}/posts?per_page=${perPage}&_embed=false&_fields=id,slug,date,link,title,excerpt,author,categories,featured_media`),
    fetchRestUsers(api),
    fetchRestCategories(api),
  ]);

  return Promise.all(
    rawPosts.map(async (p) => ({
      id: p.id,
      slug: p.slug,
      title: stripHtml(p.title.rendered),
      excerpt: stripHtml(p.excerpt.rendered),
      date: p.date,
      link: p.link,
      author: authors.get(p.author) ?? null,
      categories: p.categories.map((id) => categories.get(id)).filter((c): c is WPCategory => Boolean(c)),
      featuredImage: await fetchRestMedia(api, p.featured_media),
    })),
  );
}

/* ------------------------------ public surface ----------------------------- */

/**
 * Latest posts, normalized. Tries WPGraphQL first (single round-trip),
 * then the REST API. Throws when nothing is configured or reachable —
 * callers fall back to mock data so the site never breaks.
 */
export async function fetchPosts({ perPage = 3 }: { perPage?: number } = {}): Promise<WPPostCollection> {
  if (WORDPRESS_GRAPHQL_URL) {
    return { posts: await fetchPostsViaGraphQL(perPage), source: "wordpress-graphql" };
  }
  if (WORDPRESS_API_URL) {
    return { posts: await fetchPostsViaREST(perPage), source: "wordpress-rest" };
  }
  throw new Error("WordPress is not configured — set VITE_WORDPRESS_API_URL or VITE_WORDPRESS_GRAPHQL_URL.");
}

/** All published pages (REST). */
export async function fetchPages(): Promise<WPPage[]> {
  if (!WORDPRESS_API_URL) throw new Error("WordPress is not configured");
  const pages = await request<Array<{ id: number; slug: string; date: string; title: { rendered: string }; content: { rendered: string } }>>(
    `${WORDPRESS_API_URL}/pages?per_page=50&_fields=id,slug,date,title,content`,
  );
  return pages.map((p) => ({
    id: p.id,
    slug: p.slug,
    title: stripHtml(p.title.rendered),
    content: p.content.rendered,
    date: p.date,
  }));
}

/** All categories (REST). */
export async function fetchCategories(): Promise<WPCategory[]> {
  if (!WORDPRESS_API_URL) throw new Error("WordPress is not configured");
  return request<WPCategory[]>(`${WORDPRESS_API_URL}/categories?per_page=100&_fields=id,name,slug,count`);
}

/**
 * Entries for any registered custom post type, e.g. fetchCustomPostType("case_studies").
 * The type must be registered with `show_in_rest => true` in WordPress.
 */
export async function fetchCustomPostType<T = WPRestPost>(slug: string, perPage = 20): Promise<T[]> {
  if (!WORDPRESS_API_URL) throw new Error("WordPress is not configured");
  return request<T[]>(`${WORDPRESS_API_URL}/${slug}?per_page=${perPage}`);
}
