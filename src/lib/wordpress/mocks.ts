import type { WPPost, WPPostCollection } from "./types";

/**
 * Local stand-ins used when no WordPress endpoint is configured (or it is
 * temporarily unreachable). Shape matches the live client exactly, so
 * swapping in real data is a one-line change in the consuming component.
 */
export const MOCK_POSTS: WPPost[] = [
  {
    id: 101,
    slug: "headless-wordpress-nextjs-in-practice",
    title: "Headless WordPress + Next.js in practice",
    excerpt:
      "Static generation, preview mode and the content-model decisions that make a headless build painless for editors.",
    date: "2025-11-18T09:00:00",
    link: "#",
    author: { id: 1, name: "Daniel Reyes", slug: "daniel", avatarUrl: null },
    categories: [{ id: 3, name: "Headless CMS", slug: "headless-cms", count: 6 }],
    featuredImage: null,
  },
  {
    id: 102,
    slug: "designing-rest-apis-with-laravel",
    title: "Designing REST APIs with Laravel that frontends enjoy",
    excerpt:
      "Consistent resources, predictable errors and pagination patterns I reuse across Laravel and Inertia.js projects.",
    date: "2025-09-02T09:00:00",
    link: "#",
    author: { id: 1, name: "Daniel Reyes", slug: "daniel", avatarUrl: null },
    categories: [{ id: 5, name: "Backend", slug: "backend", count: 9 }],
    featuredImage: null,
  },
  {
    id: 103,
    slug: "spring-boot-mysql-banking-core",
    title: "Modeling a banking core with Spring Boot & MySQL",
    excerpt:
      "Transactions, idempotency and audit trails — the boring details that make a fintech system trustworthy.",
    date: "2025-06-21T09:00:00",
    link: "#",
    author: { id: 1, name: "Daniel Reyes", slug: "daniel", avatarUrl: null },
    categories: [{ id: 7, name: "Fintech", slug: "fintech", count: 4 }],
    featuredImage: null,
  },
];

export const MOCK_POST_COLLECTION: WPPostCollection = {
  posts: MOCK_POSTS,
  source: "local-mock",
};
