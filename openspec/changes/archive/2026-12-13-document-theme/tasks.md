# Tasks

## 1. Manual skeleton, reference appendix and coverage test

- [x] 1.1 Create `src/content/books/manual/index.md` (title "The astro-latex Manual", subtitle, description) and `00-preface.md` (matter: front) with what the theme is, a quick start, and how to remove the sample content. Verify `/books/manual/` builds and lists the preface.
- [x] 1.2 Write `tests/docs-coverage.test.ts` per design D4. It collects keys from `src/config.ts` (objects plus interfaces, `editPost.*`, socials/share `name`/`url`) and fields from `src/content.config.ts`, then asserts each appears as `` `name` `` in `09-reference.mdx`. It reports all missing names at once and asserts a minimum field count. Verify it fails while the appendix is missing.
- [x] 1.3 Write `09-reference.mdx` (matter: appendix) with one table per scope (option, type, default, required, chapter), per design D2. Verify `npm test` passes and the page renders as "Appendix A".

## 2. Manual chapters

Each chapter documents every option in its scope with type, default, effect and an example, and uses the feature live where possible. Verify each one with `npm run build` and by reading the page in the dev server.

- [x] 2.1 `01-configuration.mdx`: `SITE`, `POSTS`, `FEATURES` (including disabled-by-default `editPost` with an example), `SOCIALS`, `SHARE_LINKS` (`{url}`/`{title}` placeholders).
- [x] 2.2 `02-writing.mdx`: posts and pages collections, every field, folders and slugs (including the numeric-slug error), `_`-prefixed files, drafts, scheduling and time zones, tags, `featured`, `hideToc`, `ogImage` forms, page `order` and `date`.
- [x] 2.3 `03-document-classes.mdx`: `article`, `report`, `letter`, `POSTS.documentClass`, `classoptions` (`twocolumn`), letter-only fields and the build errors when misused.
- [x] 2.4 `04-math-and-theorems.mdx`: inline and display math, macros, all MDX environments (`Theorem`, `Lemma`, `Corollary`, `Proposition`, `Definition`, `Remark`, `Example`, `Proof`), titles, numbering, `<TeX />`/`<LaTeX />`.
- [x] 2.5 `05-typography-and-code.mdx`: prose conventions, footnotes, code blocks and Shiki features (title, line highlight, notation highlight/diff), light and dark code themes.
- [x] 2.6 `06-books.mdx`: book `index` fields (including book-level `classoptions` and `draft`), chapter fields, `matter` ordering and numbering (1, 2… / A, B…), scheduled chapters, chapter slugs, `chaptersInRecent`.
- [x] 2.7 `07-seo-search-feeds.mdx`: titles and descriptions, `canonicalURL`, JSON-LD, `ogImage` and `dynamicOgImage`, `googleVerification`, RSS, sitemap, search (Pagefind, `search` flag), archives, share links.
- [x] 2.8 `08-customizing.mdx`: `src/styles/latex.css`, color scheme and `themeToggle`, fonts in `public/fonts`, UI locale and `src/i18n.ts`, `backButton`, `toc`, optional pages, deployment.
- [x] 2.9 Re-run `npm test` and confirm the coverage test passes. Check that every option in appendix A is explained in the chapter it names.

## 3. Showcase posts

- [x] 3.1 Rewrite `welcome.mdx` as the tour and entry point to the manual (keep `featured: true`). Verify that it links to `/books/manual/` and the link resolves.
- [x] 3.2 Trim `math-and-theorems.mdx` and `typography-and-code.md` to live demos with links to chapters 4 and 5. Verify there is no explanatory duplication with those chapters.
- [x] 3.3 Make sure `report-example.mdx`, `two-column-article.mdx` and `letter-to-readers.md` each demonstrate their class or option and link to chapter 3. Verify that one published `article`, `report`, `letter` and `twocolumn` sample exist.
- [x] 3.4 Lightly update the essays (`useful-macros.md`, `knuth-and-tex.md`, `2026/fourier-series.md`), `draft.md` and `scheduled.md` with links to the relevant chapters. Verify the draft and scheduled posts behave as before (hidden in build, marked in dev).
- [x] 3.5 Review `src/content/pages/about.md` and "A Short Book on Numbers" for consistency with the manual. Verify the example book still builds with its scheduled chapter.

## 4. README

- [x] 4.1 Restructure `README.md`: intro, getting started, structure, compact option tables, link to the manual, and a "Removing the sample content" section with the exact command. Verify every section links to the right manual chapter.

## 5. Integration checks

- [x] 5.1 Run `npm run build` (astro check, build, search index) and `npm test`. Both pass.
- [x] 5.2 Start `astro dev --background` and check the manual's TOC, chapter numbering (1–8, appendix A), previous/next navigation, the links between posts and chapters, and that searching `perPage` finds the manual.
- [x] 5.3 In a scratch copy, follow the README removal instructions and add one post. Verify the site builds and the nav hides Books.
- [x] 5.4 Report to the user the `chaptersInRecent` mismatch between the `site-configuration` spec (no chapters by default) and `src/config.ts` (`true`), without changing behavior.

## Workflow follow-up

- Archive the change with `/opsx:archive` after review.
