# Tasks

## 1. Navigation model

- [x] 1.1 Extract the link lists into a pure module (for example `src/lib/nav.ts`): `primaryLinks()` returns posts, books (only when a book is published), the content pages and search (when enabled); `secondaryLinks()` returns tags and archives (when enabled); `isCurrent(path, href)` moves there too. Add `tests/nav.test.ts` covering no books, archives/search disabled, page order and `isCurrent` on subpaths. Verify with `npm test`.
- [x] 1.2 Create `src/components/SiteNav.astro`, which renders the primary links from 1.1 with `aria-current` and a `variant` for the header (inline list) and the home page (centred, `·` separators). Give it its own `<nav aria-label>`. Verify `npm run check` passes.

## 2. Running head

- [x] 2.1 Add the optional `head` prop to `src/layouts/Base.astro` (`{ kind: "default" | "document" | "chapter", … }` or `false`) and pass it to `Header`. Render no header when it is `false`. Verify `npm run check` passes.
- [x] 2.2 Rework `src/components/Header.astro` per the design's Decisions 2–4:
  - **default:** site title on the left, `SiteNav` on the right.
  - **document:** an `aria-hidden` post or book title on the left, `SiteNav` on the right.
  - **chapter:** the book title, linked to the book, on the left and an `aria-hidden` chapter title on the right, with no nav.
  - **theme:** remove `ThemeToggle` from the header.
  - **check:** verify in the dev server that `/posts/`, a post and a chapter show the right marks.
- [x] 2.3 Pass the marks from `src/layouts/Post.astro` (post title), `src/pages/books/[book]/index.astro` (book title) and `src/pages/books/[book]/[chapter].astro` (book and chapter titles). Verify by opening `/posts/knuth-and-tex/` and a manual chapter.
- [x] 2.4 Restyle the head in `src/styles/latex.css`:
  - **layout:** a grid with `minmax(0, 1fr) auto` and ellipsis on the left mark, with both marks at about `0.85rem`.
  - **rule:** move the border onto `.site-header .page` so it matches the text block.
  - **states:** the current link gets a heavier underline, and hover gets a colour shift without an underline.
  - **narrow screens:** stack below about `36em`.
  - **check:** with `.claude/skills/impeccable/scripts/impeccable shot`, at 1100 px the head is one line and the rule matches the column. At 390 px and 320 px it stacks with no horizontal overflow, and a long post title truncates.

## 3. Home page masthead

- [x] 3.1 In `src/pages/index.astro`, pass `head={false}` and render `SiteNav` (home variant) right under `h1.page-title`, before the abstract. Verify at `/` that the site title appears once, the nav sits under it, and the skip link still focuses `main`.

## 4. Footer and theme chooser

- [x] 4.1 Extend `src/components/Footer.astro`:
  - **content:** a home link with the site title, plus the secondary links from 1.1 in a labelled `<nav>`.
  - **i18n:** add the label key to both locales in `src/i18n.ts`.
  - **check:** verify that the footer links tags, archives and `/` on every page, and that `/archives/` is absent when archives are disabled.
- [x] 4.2 Replace the cycling `ThemeToggle.astro` with a footer theme chooser, per the design's Decision 7:
  - **markup:** a `role="group"` with an accessible name and four buttons using `aria-pressed`. Keep the default-state naming (`auto`/`default` with `defaultNamed`). It stays hidden without JS.
  - **script:** keep `apply()` and storage, and drop `CYCLE`/`nextChoice`.
  - **i18n:** replace `theme.label` with a group label key in both locales.
  - **check:** each option applies directly and stays marked after a reload. The no-JS render hides the group. With `defaultTheme: "sepia"` the first option reads "default" and its name says sepia.
- [x] 4.3 Style the footer rows and the chooser in `src/styles/latex.css`:
  - **current option:** underlined like the current nav link.
  - **other options:** in `--muted`, keeping AA contrast.
  - **check:** run `npm test` (`tests/theme-contrast.test.ts`) and look at the footer in light, sepia and dark, checking that the focus ring is visible in each.

## 5. Documentation

- [x] 5.1 Update the manual chapters that describe the header, navigation or theme toggle (`01-configuration.mdx`, `08-customizing.mdx`, `09-reference.mdx`, and `02-writing.mdx` / `07-seo-search-feeds.mdx` where they mention header links):
  - **content:** cover the running head, the footer location of tags, archives and the theme chooser, and the advice to keep header pages few.
  - **check:** verify `npm test` (docs coverage) passes and the chapters render.
- [x] 5.2 Update `README.md` wherever it mentions the header, navigation or theme toggle. Verify that nothing in it still describes the old toggle (search for "toggle" and "header").

## 6. Integration checks

- [x] 6.1 Run `npm run lint`, `npm run format:check`, `npm test` and `npm run build`, and verify all pass.
- [x] 6.2 Rerun the Impeccable critique on `src/components/Header.astro` and verify that F1–F5 and F7 are resolved and the score improves on 20/32.

## Workflow follow-up

- Run `/opsx:verify` and then archive the change with `/opsx:archive`.
