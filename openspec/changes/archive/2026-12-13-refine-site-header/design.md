# Design

## Context

Every page renders `Header.astro` and `Footer.astro` through `src/layouts/Base.astro`.

- **Callers of `Base`:**
  - Posts go through `src/layouts/Post.astro`.
  - Book chapters (`src/pages/books/[book]/[chapter].astro`) and list pages call `Base` directly.
- **Header markup:** `Header.astro` builds the link list (posts, books, tags, archives, pages, search) and appends `ThemeToggle.astro` as the last `<li>`.
- **Header styles:** they live in `src/styles/latex.css` (`.site-header` … `.theme-toggle`). The border sits on the full-width `<header>`, while content sits in `.page` (max `--measure` + gutters, about 760 px).
- **Measured widths:** the title is 290 px, the nav 564 px and the gap 20 px, so the flex row always wraps.

See proposal.md for the motivation and the specs for the required behaviour.

## Goals / Non-Goals

**Goals:**
- Keep one header component that renders three variants: default running head, post and chapter. The home page renders none.
- Keep the head on one line at desktop widths without depending on fragile measurements.
- Reuse the existing theme logic (choice storage, `data-theme`/`data-theme-choice`, the no-flash inline script and default-theme naming). Only the control changes.

**Non-Goals:**
- Page-number-like counters or other `fancyhdr` ornaments.
- Changing the footer's social links or RSS.
- A mobile disclosure ("hamburger") menu.

## Decisions

### 1. Pass running-head marks through `Base`

`Base` gains an optional `head` prop with three possible values:

- `{ kind: "default" }`, which is the default.
- `{ kind: "document", title }`, for a post or a book page.
- `{ kind: "chapter", book: { title, href }, title }`.
- `false`, which suppresses the head.

`Post.astro`, `books/[book]/index.astro` and `[chapter].astro` pass their marks, and `index.astro` passes `false`. `Header.astro` renders the marks from this prop.

*Alternative considered:* infer the variant from `Astro.url.pathname` inside `Header`. It was rejected because it couples the header to URL shapes, and the post title is not available there without extra content queries.

### 2. Composition: grid, `\small` marks, rule on the text block

- **Layout:** `.site-header .page` becomes a two-column grid (`minmax(0, 1fr) auto`) on a common baseline.
  - The left mark can shrink, with `text-overflow: ellipsis` and `white-space: nowrap`, which is what truncates long post titles.
  - The nav keeps its natural width.
- **Rule:** the border moves from `.site-header` to `.site-header .page` (or a pseudo-element inside it), so it spans `--measure` exactly.
- **Size:** both marks are set about `0.85rem` (`\small`).
- **Colour:** the left mark is ink and the nav is ink too, but at regular weight with a lighter tracking. The current link is marked with a heavier underline (about `0.1em`) and the hover state with a colour shift to `--link`, without an underline. This satisfies "Enlace actual distinguible".
- **Narrow screens:** below a container breakpoint (about `36em`, where the single line no longer fits with four items), the grid collapses to one column, so the stacking is deliberate and left-aligned on the text column.

*Alternative considered:* flex with `space-between`. It was rejected because it is what fails today: wrapping produces an undesigned layout.

### 3. Document head: post or book title left, nav right

The left mark names the document the reader is in: the post title on a post, the book title on a book page. Both are set in italic.


- The post title is plain text, not a link, and carries `aria-hidden="true"`, because the document `h1` already announces it. This avoids reading it twice.
- The home link moves to the footer (Decision 5), so posts still reach `/` without relying on the browser.

### 4. Chapter head: book title left, chapter title right, no nav

- This mirrors `\leftmark`/`\rightmark` in `book`. The book title stays on the left, as on the book page, and links to it.
- The chapter title is `aria-hidden` for the same reason as the post title.
- Chapter pages keep their existing chapter navigation, the book TOC links and the footer (which carries the secondary nav and the home link), so they lose no reachability except a direct jump to `/posts/` or search.

### 5. Home: menu under `\maketitle`

- `index.astro` renders the same nav list component right after `h1.page-title`, centred, with `·` separators and its own `<nav aria-label>`.
- To keep the markup in one place, the link list moves to a small shared component (or function) used by both `Header` and the home page, for example a `SiteNav.astro`.

### 6. Footer: secondary nav, home link and theme chooser

`Footer.astro` gains three rows inside `.page`:

1. A home link with the site title, plus the secondary nav: tags, and archives when `FEATURES.archives` is on.
2. The theme chooser (`FEATURES.themeToggle`).
3. The existing socials/RSS and colophon lines, unchanged.

### 7. Theme chooser: a group of toggle buttons

- **Markup:** a `role="group"` with an accessible name ("Theme"/"Tema") holding four `<button>`s. Each one has `aria-pressed` on the current choice.
- **Visual marking:** the current button is underlined like the current nav link, and the others are in `--muted`.
- **Default state:**
  - Its visible label stays "auto", or "default" with a fixed default.
  - Its accessible name says which theme it is (the existing `theme.defaultNamed`).
- **Script:** the `ThemeToggle.astro` script is kept but simplified. The `apply()` and storage logic stay; `CYCLE`/`nextChoice` go, and each button applies its own choice.
- **No JS:** the group stays `hidden` without JS, as today.
- **i18n:** `theme.label` (the "current … switch to …" template) is replaced by a group label key, while the `theme.*` names are kept.

*Alternative considered:* a `<select>`, rejected because it looks like a form control and breaks the document look. Radio inputs work, but they need visually hidden inputs and custom styling for the same result. Toggle buttons with `aria-pressed` are simpler and are announced correctly.

## Risks / Trade-offs

- **The nav can grow past one line.** Each published page adds a menu item. With many pages the right mark overflows the single line.
  - *Mitigation:* the grid gives the nav priority, so the left mark truncates first. Below the breakpoint everything stacks. The manual will advise keeping header pages few, and pages stay in the menu (no automatic overflow to the footer).
- **Posts lose the site-title link in the head.**
  - *Mitigation:* the footer home link (Decision 6). The browser back button and the post's existing "Back" link also remain.
- **Readers who used the header toggle must look for it in the footer.**
  - *Mitigation:* accepted. The choice is made rarely and the stored preference is unchanged, because the storage key and values stay the same.
- **Some tests may need updating.** Tests or manual content that mention the toggle cycle or header tags/archives links need updating. A grep found no tests asserting on `.theme-toggle` or `.site-nav`, but the manual's chapters on configuration and customization describe the toggle.

## Migration Plan

No data migration is needed: `localStorage["theme"]` keeps its values.

The breaking changes are visual and structural:

- The header no longer links tags/archives.
- The theme control moves.

Note both in the README/manual. Rollback is a plain revert.
