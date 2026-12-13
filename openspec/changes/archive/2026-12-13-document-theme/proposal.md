# Proposal

## Why

The theme now has many features: three document classes and their options, books with numbered chapters, theorem environments, OG images, search, archives, i18n, dark mode and seven feature flags. But the only documentation is a 319-line README that skims each area. Many options are not documented anywhere, including several frontmatter fields, book-level `classoptions` and `draft`, `chaptersInRecent`, and `SHARE_LINKS` templates. A theme that imitates LaTeX documents is best explained by a document typeset with the theme itself. That also gives every feature a live example.

## What Changes

- Add a book, **"The astro-latex Manual"** (`src/content/books/manual/`). It has a preface, chapters on configuration, writing posts and pages, document classes, math and theorems, typography and code, books, SEO/sharing/search, and customization. A reference appendix lists every configuration key and every frontmatter field.
- Rework the existing sample posts into short **showcase posts**. Each one uses a feature in practice and links to the manual chapter that explains it. Explanatory prose that overlaps with the manual moves into the manual. Every document class and every class option gets at least one live example.
- Keep "A Short Book on Numbers" as a second, content-only book example.
- Trim `README.md` to an entry point: what the theme is, getting started, project structure, compact option tables, a link to the manual, and a new section on how to remove the sample content.
- Add a **documentation coverage test** that fails when a configuration key or frontmatter field is missing from the manual's reference appendix.

No runtime behavior of the theme changes.

## Capabilities

### New Capabilities
- `theme-documentation`: the theme ships its own manual as sample content. The manual documents every configuration option and frontmatter field, showcase posts demonstrate the features live, the README is the entry point and explains how to remove the samples, and an automated check keeps the reference complete.

### Modified Capabilities
<!-- None: no existing requirement changes. -->

## Impact

- **Content**: new `src/content/books/manual/`. Rewritten posts in `src/content/posts/`, possibly `src/content/pages/about.md`.
- **Docs**: `README.md` is restructured.
- **Tests**: new `tests/docs-coverage.test.ts`, run by the existing `npm test` (`node --test tests/`).
- **Code**: none expected. Small exports for testability only if parsing proves too brittle (see design).
- **Users of the theme**: more sample content ships by default, and the README explains how to delete it in one step.
