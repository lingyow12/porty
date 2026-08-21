/**
 * Typed contracts for WordPress content — shared by the REST client,
 * the WPGraphQL client and the local mock data.
 */

export interface WPAuthor {
  id: number;
  name: string;
  slug: string;
  avatarUrl: string | null;
}

export interface WPMedia {
  id: number;
  sourceUrl: string;
  altText: string;
}

export interface WPCategory {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface WPPost {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO string
  link: string;
  author: WPAuthor | null;
  categories: WPCategory[];
  featuredImage: WPMedia | null;
}

export interface WPPage {
  id: number;
  slug: string;
  title: string;
  content: string;
  date: string;
}

/** Normalized payload returned by every client in this folder. */
export interface WPPostCollection {
  posts: WPPost[];
  source: "wordpress-rest" | "wordpress-graphql" | "local-mock";
}

/* ------------------------- raw REST API shapes ------------------------- */

export interface WPRestRendered {
  rendered: string;
}

export interface WPRestPost {
  id: number;
  slug: string;
  date: string;
  link: string;
  title: WPRestRendered;
  excerpt: WPRestRendered;
  author: number;
  categories: number[];
  featured_media: number;
}

export interface WPRestTerm {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface WPRestUser {
  id: number;
  name: string;
  slug: string;
  avatar_urls?: Record<string, string>;
}

export interface WPRestMedia {
  id: number;
  source_url: string;
  alt_text: string;
}

/* ------------------------ raw GraphQL shapes ------------------------ */

export interface WPGraphQLNode {
  id: string;
  databaseId: number;
  slug: string;
  date: string;
  link: string;
  title: string | null;
  excerpt: string | null;
  author?: { node?: { databaseId: number; name: string; slug: string } | null } | null;
  categories?: { nodes?: { databaseId: number; name: string; slug: string }[] | null } | null;
  featuredImage?: { node?: { databaseId: number; sourceUrl: string; altText: string | null } | null } | null;
}

export interface WPGraphQLPostsResponse {
  data?: {
    posts?: {
      nodes?: WPGraphQLNode[];
    };
  };
  errors?: { message: string }[];
}
