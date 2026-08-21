/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_WORDPRESS_URL?: string;
  readonly VITE_WORDPRESS_API_URL?: string;
  readonly VITE_WORDPRESS_GRAPHQL_URL?: string;
  readonly NEXT_PUBLIC_WORDPRESS_URL?: string;
  readonly NEXT_PUBLIC_WORDPRESS_API_URL?: string;
  readonly NEXT_PUBLIC_WORDPRESS_GRAPHQL_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
