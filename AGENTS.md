# AGENTS.md

Guidance for coding agents working on this repository.

## Project

`astro-latex` is an [Astro](https://astro.build) 7 theme for a static personal blog that reads like a document typeset with LaTeX. User documentation lives in the theme itself: **The astro-latex Manual**, a book in [`src/content/books/manual/`](src/content/books/manual/). The [README](README.md) has an overview. Requires Node 22.23 or later.

## Commands

| Command           | What it does                                                             |
| ----------------- | ------------------------------------------------------------------------ |
| `npm run dev`     | Dev server at http://localhost:4321                                      |
| `npm run build`   | `astro check`, `astro build` into `dist/` and the Pagefind index         |
| `npm run preview` | Serves `dist/`                                                           |
| `npm test`        | Unit tests (`node --test tests/`, TypeScript run natively by Node)       |
| `npm run check`   | Type checking                                                            |
| `npm run lint`    | ESLint                                                                   |
| `npm run format`  | Prettier (`format:check` to only check)                                  |
| `npm run favicon` | Regenerates the favicon from a Latin Modern glyph (`scripts/favicon.ts`) |

To run the dev server without blocking, use `astro dev --background` and manage it with `astro dev stop`, `astro dev status` and `astro dev logs`.

Before finishing a change, run `npm test`, `npm run check`, `npm run lint` and `npm run format:check`. CI runs `npm test` and `npm run build`.

## Layout

- `src/config.ts`: every site option (`SITE`, `POSTS`, `FEATURES`, `SOCIALS`, `SHARE_LINKS`).
- `src/i18n.ts`: UI strings in English and Spanish.
- `src/content.config.ts`: schemas for posts, pages, books and chapters.
- `src/content/`: sample posts, pages and books (including the manual).
- `src/lib/`: dates, publishing, books, document classes, URLs, SEO, OG images, Shiki. Pure logic, unit-tested.
- `src/components/` and `src/components/mdx/` (Theorem, Proof, logos…); `src/layouts/`; `src/pages/` (routes).
- `src/optional-pages/`: `/archives` and `/search`, injected by `astro.config.mjs` only when the feature is enabled.
- `src/styles/latex.css`: the whole look, including the light, sepia and dark palettes.
- `scripts/`: search index and favicon generation. `tests/`: Node test runner tests.
- `openspec/`: specs and change history.

## Rules

- Write code comments, JSDoc, CSS comments, test names, the README, other repository docs and developer-facing messages (schema errors, build logs) in **English**. Spanish exists only as an alternate UI locale.
- A new configuration key or frontmatter field must be documented in the manual's reference appendix (`src/content/books/manual/09-reference.mdx`), plus the relevant chapter and the README tables. `tests/docs-coverage.test.ts` fails otherwise.
- A new UI string goes into both locales in `src/i18n.ts`.
- Build internal links and asset URLs with `withBase()` from `src/lib/url.ts`. The site must work at a domain root and under a subpath (`BASE_PATH`, with `SITE_URL` overriding `SITE.url`), as on GitHub Pages.
- A disabled `FEATURES.*` option must leave no trace: no routes, links, sitemap entries or assets.
- Theme colors in `src/styles/latex.css` and `src/lib/shiki-themes.ts` must meet WCAG AA; `tests/theme-contrast.test.ts` checks them.
- The site must work without JavaScript, and theme selection must not flash.
- Keep code in `src/lib/` free of Astro runtime APIs (other than `import.meta.env`) so tests can import it directly with Node.
- Fonts are self-hosted Latin Modern; do not add external font or CDN requests.

## Specs (OpenSpec)

Capabilities are specified in `openspec/specs/`. Non-trivial features or behavior changes go through an OpenSpec change in `openspec/changes/` (`/opsx:propose`, then `/opsx:apply`, then `/opsx:archive`), and the specs must stay in sync with the code.

## Deployment

`.github/workflows/deploy.yml` builds and deploys the demo to GitHub Pages on every push to `main`.
