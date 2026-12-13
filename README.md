# astro-latex

An [Astro](https://astro.build) 7 theme for a personal blog that reads like a document typeset with LaTeX (`article` class):

- **Typography**: self-hosted Latin Modern, justified text with hyphenation, indented paragraphs and numbered sections.
- **Post header**: `\maketitle`-style title, abstract and a table of contents with dot leaders.
- **Math**: KaTeX formulas and Theorem, Lemma, Definition, Proof… environments with automatic numbering.
- **Prose**: `booktabs`-style tables, footnotes, and code blocks with file name, highlighted lines, diffs and a copy button.
- **Content**: posts and pages in Markdown/MDX, drafts, scheduled posts, featured posts, pagination, tags and an archive.
- **Static search** with Pagefind, RSS feed and sitemap.
- **SEO**: Open Graph/Twitter metadata, JSON-LD and generated social images that look like a LaTeX title page.
- **Light/dark mode** without a flash; works without JavaScript.
- **Language**: UI in English (default) or Spanish.

Several features are inspired by [AstroPaper](https://github.com/satnaing/astro-paper).

## Getting started

Requires Node 22.23 or later.

```sh
npm install
npm run dev        # development server at http://localhost:4321
npm run build      # type-checks, builds into dist/ and generates the search index
npm run preview    # serves dist/ for review
```

Other scripts:

| Script                 | What it does                                      |
| ---------------------- | ------------------------------------------------- |
| `npm run check`        | Type checking (`astro check`)                     |
| `npm test`             | Tests for dates, publishing, tags and the archive |
| `npm run lint`         | ESLint with Astro and TypeScript support          |
| `npm run format`       | Formats with Prettier                             |
| `npm run format:check` | Checks formatting without changing anything       |

## Structure

```text
src/
├── config.ts             ← site configuration (start here)
├── i18n.ts               ← UI strings (es/en)
├── content.config.ts     ← post and page schemas
├── content/
│   ├── posts/            ← posts (.md/.mdx), subfolders allowed
│   └── pages/            ← standalone pages (About…)
├── components/           ← header, footer, TOC, pagination…
│   └── mdx/              ← Theorem, Lemma, Proof, logos…
├── layouts/              ← Base (head and SEO) and Post
├── lib/                  ← dates, publishing, SEO, OG images, Shiki
├── optional-pages/       ← /archives and /search (added depending on the config)
├── pages/                ← routes
└── styles/               ← fonts.css and latex.css (the whole look)
public/fonts/             ← Latin Modern as WOFF2 + GUST license
src/assets/fonts/         ← Latin Modern as OTF for generating images
```

## Configuration

Everything is customized in `src/config.ts`:

```ts
export const SITE = {
  url: "https://example.com", // public URL, without a trailing slash
  title: "Notes in Latin Modern",
  author: "Ada Lovelace", // default post author
  description: "…",
  locale: "en", // "en" | "es"
  timezone: "Europe/Madrid", // IANA time zone for dates
  ogImage: undefined, // default social image (path in public/ or URL)
  googleVerification: undefined, // Google Search Console code
};

export const POSTS = {
  perPage: 5, // posts per page in /posts/ and on tag pages
  perIndex: 4, // recent posts on the home page
};
```

### Feature flags

`FEATURES` turns features on or off. A disabled feature disappears completely: no routes, links, sitemap entries or assets.

| Option             | Default | Effect                                                                      |
| ------------------ | ------- | --------------------------------------------------------------------------- |
| `search`           | `true`  | `/search/` page and Pagefind index                                          |
| `archives`         | `true`  | `/archives/` page grouped by year and month                                 |
| `dynamicOgImage`   | `true`  | Generated social image for each post                                        |
| `editPost.enabled` | `false` | "View source" link; `editPost.url` is the base the file path is appended to |
| `backButton`       | `true`  | "Back" link at the top of each post                                         |
| `toc`              | `true`  | Table of contents in posts with two or more sections                        |
| `themeToggle`      | `true`  | Light/dark toggle (when off, the site follows the system preference)        |

Example edit link for GitHub:

```ts
editPost: { enabled: true, url: "https://github.com/user/blog/edit/main/" },
```

### Language

Set `SITE.locale` to `"es"` and rebuild: labels ("Índice", "Resumen", "Demostración"…), dates, search messages and footnotes switch to Spanish, and the document declares `<html lang="es">`, which also drives hyphenation.

To add another language:

1. Add it to the `Locale` type in `src/config.ts` (e.g. `"en" | "es" | "fr"`).
2. Add its catalog in `src/i18n.ts`. If any key is missing, `npm run check` fails and tells you which one.

## Writing posts

Create a `.md` or `.mdx` file in `src/content/posts/`. The URL is the file path without the extension: `posts/2026/fourier.md` is published at `/posts/2026/fourier/`. Files starting with `_` are ignored.

```yaml
---
title: A note on Fourier series # required
description: Shown as the abstract and in search engines.
pubDate: 2026-10-02 # required; 2026-10-02T18:30 also works
updatedDate: 2026-11-01
author: Ada Lovelace # defaults to SITE.author
tags: [math]
featured: false # true → "Featured" section on the home page
draft: false # true → only visible in development
timezone: America/Mexico_City # defaults to SITE.timezone
hideToc: false
hideEditPost: false
ogImage: ./cover.png # image next to the post, path in public/ or URL
canonicalURL: https://other.site/article # if the post was first published elsewhere
slug: another-name # changes the URL
---
```

- **Drafts** (`draft: true`): visible in `npm run dev` with a "Draft" badge and never published.
- **Scheduled posts**: a post with a future `pubDate` is treated as a draft until the first build after that date. To publish it automatically, schedule a periodic build on your host (for example, a daily _deploy hook_).
- **Dates and time zones**: dates are read as wall-clock time in the post's time zone (`timezone`) or the site's. Don't write offsets like `+02:00`: the YAML parser converts them before the theme can see them. Use `timezone` instead.
- **Numeric slugs**: a post can't be named `2.md`, because it would collide with the `/posts/2/` pagination page. The build fails with a clear message.

Pages (`src/content/pages/`) accept `title`, `description`, `order` (position in the navigation), `ogImage` and `canonicalURL`.

### Math

Formulas are typeset with KaTeX at build time, with no JavaScript in the browser:

```md
Euler's identity, $e^{i\pi} + 1 = 0$, inline, and as a block:

$$
\int_{-\infty}^{\infty} e^{-x^2}\,dx = \sqrt{\pi}
$$
```

A formula with an error is highlighted instead of breaking the build.

### Theorem environments (MDX)

In `.mdx` posts, `Theorem`, `Lemma`, `Corollary`, `Proposition`, `Definition`, `Remark`, `Example` and `Proof` are available without importing them, along with the `<TeX />` and `<LaTeX />` logos:

```mdx
<Definition>
  A natural number $p > 1$ is *prime* if its only divisors are $1$ and $p$.
</Definition>

<Theorem title="Euclid">There are infinitely many primes.</Theorem>

<Proof>
  If there were finitely many, $p_1, \dots, p_k$, the number $p_1 \cdots p_k +
  1$ would not be divisible by any of them.
</Proof>

Written with <LaTeX /> in mind.
```

Environments share a single counter per post ("Definition 1", "Theorem 2", "Lemma 3"…), like `\newtheorem{lemma}[theorem]`. Theorems, lemmas, corollaries and propositions are set in italics; definitions, remarks and examples in upright type. `<Proof>` ends with ∎ and accepts `title="…"`.

### Code

````md
```js title="greeting.js" {2}
function greeting(name) {
  return `Hello, ${name}`; // line highlighted by {2}
}
```

```ts
const a = 1; // [!code --]
const a = 2; // [!code ++]
```
````

Every block has a "Copy" button. Colors follow light/dark mode and meet AA contrast.

## SEO and social

- Every page includes title, description, canonical URL, Open Graph and Twitter Card. Posts add JSON-LD `BlogPosting`.
- **Social images**: with `dynamicOgImage`, each post without an `ogImage` gets a 1200×630 PNG generated at build time at `/og/posts/<slug>.png`, mimicking a `\maketitle` title page. If `SITE.ogImage` is not set, `/og/default.png` is also generated for the other pages.
- **Profiles** (`SOCIALS`): linked in the footer with `rel="me"`.
- **Sharing** (`SHARE_LINKS`): URL templates where `{url}` and `{title}` are replaced, already encoded. No third-party scripts are loaded:

```ts
export const SHARE_LINKS = [
  { name: "Email", url: "mailto:?subject={title}&body={url}" },
  {
    name: "Bluesky",
    url: "https://bsky.app/intent/compose?text={title}%20{url}",
  },
];
```

## Search

`npm run build` generates the Pagefind index after building (only if `FEATURES.search` is on). Only the body of published posts is indexed. There is no index in `npm run dev`: the `/search/` page shows a notice. Try search with `npm run build && npm run preview`. The query lives in the URL (`/search/?q=theorem`), so it can be shared.

## Customizing the look

All styling lives in `src/styles/latex.css`, with CSS variables at the top (`--paper`, `--ink`, `--link`, `--measure`…) for each mode. Code colors are in `src/lib/shiki-themes.ts`.

## Deployment

The output is static: publish the `dist/` folder on any host (Netlify, Cloudflare Pages, GitHub Pages, Vercel…) with `npm run build` as the build command. Remember to change `SITE.url`.

## Licenses

- Latin Modern: [GUST Font License](public/fonts/LICENSE), by GUST e-foundry, distributed on CTAN.
- KaTeX: MIT.
