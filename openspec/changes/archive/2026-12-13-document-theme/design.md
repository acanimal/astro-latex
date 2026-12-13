# Design

## Context

See proposal.md (Why). Current state relevant to the approach:

- Options live in `src/config.ts` (`SITE`, `POSTS`, `FEATURES` with the nested `editPost`, `SOCIALS`, `SHARE_LINKS`). Frontmatter schemas live in `src/content.config.ts`: posts, pages, books and chapters, built from the shared `publicationFields` and `documentClassFields`. The class option list is `CLASS_OPTIONS` in `src/lib/document-class.ts` (currently only `twocolumn`).
- Books are folders under `src/content/books/<book>/` with an `index.md(x)` and chapters ordered by file name and grouped by `matter`. The navigation already hides "Books" when there are none (`hasBooks` in `Header.astro`).
- Tests use Node's built-in runner (`npm test` → `node --test tests/`) and import TypeScript sources directly. `src/content.config.ts` imports `astro:content` and `astro/loaders`, so a plain Node test cannot import it.
- Sample content today has 11 posts (including `2026/fourier-series.md`, `draft.md`, `scheduled.md`), one page (`about.md`) and the book `a-short-book`.

## Goals / Non-Goals

**Goals:**
- One authoritative, readable manual. Every option is explained once in its chapter and indexed again in the reference appendix.
- Docs that demonstrate themselves: features appear live wherever possible.
- A cheap guard against the reference going out of date.

**Non-Goals:**
- No runtime or styling changes to the theme. No new components just for the docs.
- No Spanish translation of the manual. The UI locale stays configurable.
- No separate docs site, docs branch or generated API docs.

## Decisions

### D1. The manual is a regular book in the content collection
It goes in `src/content/books/manual/` with this layout:

| File | matter | Content |
|---|---|---|
| `index.md` | | title, subtitle, description |
| `00-preface.md` | front | what the theme is, quick start, how to remove samples |
| `01-configuration.mdx` | main | `SITE`, `POSTS`, `FEATURES`, `SOCIALS`, `SHARE_LINKS` |
| `02-writing.mdx` | main | posts and pages: every field, folders and slugs, `_` files, drafts, scheduling, time zones, tags, featured, TOC |
| `03-document-classes.mdx` | main | article, report, letter, `classoptions`, letter fields, validation errors |
| `04-math-and-theorems.mdx` | main | KaTeX, macros, theorem-like environments, proofs, numbering |
| `05-typography-and-code.mdx` | main | prose conventions, footnotes, code blocks, Shiki transformers (title, highlight, diff) |
| `06-books.mdx` | main | book and chapter fields, `matter`, numbering, scheduled chapters, book-level `draft`/`classoptions`, `chaptersInRecent` |
| `07-seo-search-feeds.mdx` | main | metadata, canonical, JSON-LD, OG images (dynamic and custom), RSS, sitemap, search, archives |
| `08-customizing.mdx` | main | `latex.css`, color scheme and toggle, fonts, i18n (`src/i18n.ts`), optional pages, deployment |
| `09-reference.mdx` | appendix | tables of every option (appendix A) |

Why: it reuses the book features (numbering, TOC, chapter nav, appendix lettering) and is itself the best example of them. Alternatives considered: a series of tagged posts, which has no reading order and no numbering, and a `docs` collection, which would mean new code and break the no-code goal.

All chapters share one `pubDate` on or before today, so they are published immediately. Scheduling is shown by "A Short Book on Numbers" and `scheduled.md` instead.

### D2. Explain in chapters, index in the appendix
Each chapter explains options in prose, with examples. Appendix A has one table per scope: site config, posts config, features, socials/share links, post frontmatter, page frontmatter, book frontmatter, chapter frontmatter. Columns are option, type, default, required, chapter. Every option name is written as inline code (`` `name` ``), which is what the coverage test looks for.

### D3. Showcase posts map to features

| Post | Demonstrates | Links to |
|---|---|---|
| `welcome.mdx` (featured) | tour, entry point to the manual | preface |
| `math-and-theorems.mdx` | KaTeX and all environments | ch. 4 |
| `typography-and-code.md` | footnotes, lists, code features | ch. 5 |
| `useful-macros.md`, `knuth-and-tex.md`, `2026/fourier-series.md` | "real blog" essays: tags, folders, TOC | ch. 2 |
| `report-example.mdx` | `report` class | ch. 3 |
| `two-column-article.mdx` | `twocolumn` | ch. 3 |
| `letter-to-readers.md` | `letter` class and its fields | ch. 3 |
| `draft.md`, `scheduled.md` | draft and scheduled visibility | ch. 2 |

Overlapping explanations move into the chapters. The posts keep a short intro, the live demo and a "Read more in the manual" link. Essays stay mostly as they are, so the site still reads like a blog. Links use absolute site paths (`/books/manual/<chapter-slug>/`).

### D4. Coverage test parses the sources, not the runtime
`tests/docs-coverage.test.ts`:
- **Config keys**: import `SITE`, `POSTS` and `FEATURES` from `src/config.ts`, which is plain TS with no Astro imports, and take their keys, adding `editPost.enabled` and `editPost.url`. Add `name` and `url` for socials and share links. Keys whose default is `undefined` (`ogImage`, `googleVerification`) still appear because the object literal declares them. The test also reads the `SiteConfig`/`PostsConfig`/`FeaturesConfig` interfaces by regex so that optional keys left out of the literal are not missed.
- **Frontmatter fields**: read `src/content.config.ts` as text and extract every `<name>: z.` property inside the object schemas, and every key of `publicationFields` and `documentClassFields`.
- Assert each name appears as `` `name` `` in `09-reference.mdx`. Report all missing names in one failure message.

Why: it needs no Astro runtime in the test and no production code changes. Alternative: move the field objects into an importable module. That is cleaner, but it touches the schema code for test convenience only. Use it as a fallback if regex extraction proves brittle (tasks note this).

### D5. Removing samples is just deleting files
Removing the samples means deleting `src/content/books/*`, the sample posts and `src/content/pages/about.md`. The README gives the exact `rm` command. The site must build with no books and no pages, so this gets verified once during implementation.

## Risks / Trade-offs

- [Cloning the theme ships a lot of sample text] → a single documented removal command (D5). The manual stays readable on the public demo site.
- [Regex extraction misses a field written in a new style] → the test also asserts it found a non-trivial minimum number of fields, so a silent parse failure cannot pass. Fallback per D4.
- [The coverage test only checks that a name is mentioned, not that it is described well] → accepted. The review in tasks covers quality.
- [Spec drift: `site-configuration` says the home page shows no chapters by default, but `src/config.ts` sets `chaptersInRecent: true`] → the manual documents the actual code default. Flag the mismatch to the user rather than change behavior in this docs-only change.
- [Internal links break if chapter slugs change] → the build plus a manual link check during verification.
