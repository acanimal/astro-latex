# astro-latex

An [Astro](https://astro.build) 7 theme for a personal blog that reads like a document typeset with LaTeX (`article` class by default):

- **Typography**: self-hosted Latin Modern, justified text with hyphenation, indented paragraphs and numbered sections.
- **Post header**: `\maketitle`-style title, abstract and a table of contents with dot leaders.
- **Document classes**: each post or page can declare `article`, `report` (chapters and a title page) or `letter`, plus a `twocolumn` option for printing.
- **Books**: `book`-style collections of chapters with a preface, numbered chapters and appendices, a cover with a table of contents, and chapters published one at a time.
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

| Script                 | What it does                                                                 |
| ---------------------- | ---------------------------------------------------------------------------- |
| `npm run check`        | Type checking (`astro check`)                                                |
| `npm test`             | Tests for dates, publishing, tags, the archive and document class validation |
| `npm run lint`         | ESLint with Astro and TypeScript support                                     |
| `npm run format`       | Formats with Prettier                                                        |
| `npm run format:check` | Checks formatting without changing anything                                  |

## Structure

```text
src/
├── config.ts             ← site configuration (start here)
├── i18n.ts               ← UI strings (es/en)
├── content.config.ts     ← post and page schemas
├── content/
│   ├── posts/            ← posts (.md/.mdx), subfolders allowed
│   ├── books/            ← one folder per book: index.md + chapters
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
  documentClass: "article", // class of posts without `documentclass`
  chaptersInRecent: false, // also list book chapters under "Recent"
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
documentclass: article # article | report | letter; defaults to POSTS.documentClass
classoptions: [twocolumn] # only twocolumn for now; not available with letter
---
```

- **Drafts** (`draft: true`): visible in `npm run dev` with a "Draft" badge and never published.
- **Scheduled posts**: a post with a future `pubDate` is treated as a draft until the first build after that date. To publish it automatically, schedule a periodic build on your host (for example, a daily _deploy hook_).
- **Dates and time zones**: dates are read as wall-clock time in the post's time zone (`timezone`) or the site's. Don't write offsets like `+02:00`: the YAML parser converts them before the theme can see them. Use `timezone` instead.
- **Numeric slugs**: a post can't be named `2.md`, because it would collide with the `/posts/2/` pagination page. The build fails with a clear message.

Pages (`src/content/pages/`) accept `title`, `description`, `order` (position in the navigation), `ogImage` and `canonicalURL`. They also accept `documentclass`, `classoptions`, the letter fields and `date` (the date of a letter); see below.

### Document classes

Like `\documentclass[options]{class}` in LaTeX, every post or page can choose its layout in the frontmatter:

| Class     | Layout                                                                                                                          |
| --------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `article` | Centered `\maketitle`, abstract, contents and numbered sections (1, 1.1, 1.1.1). The default for posts.                         |
| `report`  | A title page with the abstract, then every `##` is a chapter ("Chapter 1") with sections 1.1 and 1.1.1.                         |
| `letter`  | Sender's address and date on the right, recipient on the left, the title as the subject, an opening, a closing and a signature. |

Posts without `documentclass` use `POSTS.documentClass` from `src/config.ts`. **Pages without `documentclass` keep their plain look** (simple title, unnumbered sections); a page with a class is typeset like a document of that class, by `SITE.author` and without a date.

**report**: theorem-like environments are numbered per chapter ("Theorem 1.1", "Definition 2.1", "Lemma 2.2"). As in LaTeX, an environment placed before the first chapter is labelled "0.1". When printed, the title page, the contents and every chapter start on a new page. See `src/content/posts/report-example.mdx`.

**letter**: no abstract, contents or section numbers. It accepts these fields, which are only valid with `documentclass: letter`:

```yaml
---
title: A letter to the readers of this blog # shown as the subject
pubDate: 2026-12-12 # the date of the letter (pages use the optional `date`)
documentclass: letter
address: | # sender, line breaks are kept
  Notes in Latin Modern
  12 Typesetting Lane
  London
recipient: | # optional
  To everyone who reads
  these notes
opening: Dear readers, # defaults to "Dear reader,"
closing: With my best regards, # defaults to "Yours sincerely,"
# signature: Ada Lovelace # optional, defaults to the author
---
```

See `src/content/posts/letter-to-readers.md`.

**`classoptions: [twocolumn]`** only affects printing: the body is set in two columns while the title, abstract and contents keep the full width. On screen the post is still a single column. Code wraps inside the column and tables and display formulas are scaled down; KaTeX cannot break a display formula, so in two-column posts split long formulas with `aligned` or `multline`. The option is not available for `letter`. See `src/content/posts/two-column-article.mdx` (and `math-and-theorems.mdx`, which also uses it).

The build fails with a message naming the file and the field for an unknown class or option, `twocolumn` with `letter`, or a letter field in another class.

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

Environments share a single counter per post ("Definition 1", "Theorem 2", "Lemma 3"…), like `\newtheorem{lemma}[theorem]`. In a `report` the counter restarts in every chapter ("Theorem 1.1"). Theorems, lemmas, corollaries and propositions are set in italics; definitions, remarks and examples in upright type. `<Proof>` ends with ∎ and accepts `title="…"`.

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

## Books

A book is a folder in `src/content/books/` with an `index.md` (or `.mdx`) describing it and one Markdown/MDX file per chapter. Files starting with `_` are ignored. This is the example that ships with the theme:

```text
src/content/books/a-short-book/
├── index.md             ← title, subtitle, description; its body goes on the cover
├── 00-preface.md        ← matter: front
├── 01-primes.mdx        ← Chapter 1
├── 02-congruences.mdx   ← Chapter 2 (scheduled)
└── 09-tables.mdx        ← matter: appendix → Appendix A
```

```yaml
# index.md
---
title: A Short Book on Numbers
subtitle: Primes, congruences and a few tables # optional
author: Ada Lovelace # optional, defaults to SITE.author
description: An example of a book. # optional, shown as the abstract
classoptions: [twocolumn] # optional, applies to every chapter when printing
---
```

```yaml
# 01-primes.mdx
---
title: Prime numbers
description: Definitions, Euclid's theorem and how primes are distributed.
pubDate: 2026-12-05
matter: main # front | main (default) | appendix
slug: primes # optional, see below
draft: false
---
```

Chapters accept the same fields as posts except `tags`, `featured` and `documentclass`.

- **Routes**: `/books/` lists the published books (most recently updated first), `/books/<book>/` is the cover (`\maketitle`, abstract, the body of `index.md` and the table of contents) and `/books/<book>/<slug>/` is a chapter, with links back to the cover and to the previous and next chapters. A "Books" link appears in the header only when there is a published book.
- **Order**: chapters are sorted by file name, so the numeric prefix sets the order (two files with the same prefix are sorted alphabetically). Reading order is all `front` chapters, then `main`, then `appendix`.
- **URLs**: the slug is the file name without its numeric prefix (`01-primes.mdx` → `primes`). Renaming a file to reorder it changes its URL; set `slug` in the frontmatter to keep URLs stable.
- **Numbering**: `main` chapters are numbered 1, 2, 3… and appendices A, B, C… (at most 26). `front` chapters have no number. Inside a chapter, `##` is numbered N.1, `###` N.1.1, `####` has no number, and theorem-like environments are numbered N.1, N.2… (just 1, 2… in front matter).
- **Publishing**: each chapter has its own `pubDate` and `draft`, with the same rules as posts (scheduled dates and time zones). Numbers are computed over all chapters, published or not, so a chapter keeps its number when an earlier one is published later. A book appears once it has a published chapter; in `npm run dev` every chapter is shown.
- **Everywhere else**: published chapters go into the RSS feed (as "<book>: <chapter>"), the search index, the sitemap, and get a social image. Books and chapters do not appear on the home page, in `/posts/`, on tag pages or in the archive. To list published chapters in the home page "Recent" section too (titled "<book>: <chapter>", mixed with posts by date), set `POSTS.chaptersInRecent: true` in `src/config.ts`; they still never appear under "Featured".
- **Printing**: `classoptions: [twocolumn]` in `index.md` sets the body of every chapter in two columns; the chapter heading keeps the full width.

The build fails with a message naming the file for chapters in a folder without `index.md`, two chapters of a book with the same slug, more than 26 appendices, a missing `title` or `pubDate`, or an invalid `matter`.

## SEO and social

- Every page includes title, description, canonical URL, Open Graph and Twitter Card. Posts add JSON-LD `BlogPosting`, book chapters `Chapter` (part of a `Book`) and book covers `Book`.
- **Social images**: with `dynamicOgImage`, each post without an `ogImage` gets a 1200×630 PNG generated at build time at `/og/posts/<slug>.png` (book covers and chapters at `/og/books/<book>[/<chapter>].png`, with the book title above the chapter's), mimicking a `\maketitle` title page. If `SITE.ogImage` is not set, `/og/default.png` is also generated for the other pages.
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

`npm run build` generates the Pagefind index after building (only if `FEATURES.search` is on). Only the body of published posts and book chapters is indexed (a chapter shows up as "<chapter> · <book>"); book covers and listings are left out. There is no index in `npm run dev`: the `/search/` page shows a notice. Try search with `npm run build && npm run preview`. The query lives in the URL (`/search/?q=theorem`), so it can be shared.

## Customizing the look

All styling lives in `src/styles/latex.css`, with CSS variables at the top (`--paper`, `--ink`, `--link`, `--measure`…) for each mode. Code colors are in `src/lib/shiki-themes.ts`.

## Deployment

The output is static: publish the `dist/` folder on any host (Netlify, Cloudflare Pages, GitHub Pages, Vercel…) with `npm run build` as the build command. Remember to change `SITE.url`.

## Licenses

- Latin Modern: [GUST Font License](public/fonts/LICENSE), by GUST e-foundry, distributed on CTAN.
- KaTeX: MIT.
