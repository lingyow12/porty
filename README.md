# Daniel Reyes — Full-Stack Developer Portfolio

A dark-by-default, one-page developer portfolio for a full-stack developer working with
**Next.js · Laravel · Spring Boot · Inertia.js · WordPress (headless) · TypeScript**.

## Stack

- React 18 + TypeScript + Vite
- Tailwind CSS v4
- Framer Motion (selective, reduced-motion aware)
- Lucide React icons
- Typed headless-WordPress layer (`src/lib/wordpress`) — REST API **or** WPGraphQL

## Getting started

```bash
npm install
npm run dev        # local development
npm run build      # production build → dist/
npm run typecheck  # strict TypeScript check
```

## Headless WordPress

Fetching logic is isolated in `src/lib/wordpress` (`client.ts`, `types.ts`, `mocks.ts`).
Without configuration the site renders local mock posts and never breaks.

```bash
cp .env.example .env.local
# then set VITE_WORDPRESS_API_URL or VITE_WORDPRESS_GRAPHQL_URL
```

Available typed functions: `fetchPosts`, `fetchPages`, `fetchCategories`,
`fetchCustomPostType` (any registered CPT with `show_in_rest`).

## Contact form

Frontend-only with full validation. Swap the body of `sendContactMessage` in
`src/lib/contact.ts` to wire up **Resend (via a `/api/contact` route), Formspree or EmailJS** —
the form only consumes `{ ok, message }`.

## Deploy to Vercel

1. Push the repo to GitHub and import it in Vercel.
2. Framework preset: **Vite** — build `npm run build`, output `dist`.
3. Add the WordPress env vars under *Settings → Environment Variables*.

### Porting to Next.js App Router

The tree maps 1:1: move `src/components` sections into `app/page.tsx`, keep
`src/lib/wordpress` and `src/data` as-is (the client already honours
`NEXT_PUBLIC_*` variables), and lift the metadata from `index.html` into
`app/layout.tsx`.
