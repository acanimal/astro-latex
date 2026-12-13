# Proposal

## Why

The site header uses LaTeX materials (Latin Modern Caps, a 0.4pt rule) but it is composed like a generic blog navbar. An Impeccable critique scored it 20/32 and found four P1 issues:

- The title and the seven nav items never fit on one line, so `justify-content: space-between` never applies and the two stacked rows are an accident rather than a design.
- The rule spans the whole viewport instead of the text block.
- The home page shows the site title twice.
- The theme toggle reads as an eighth nav link ("AUTO").

A real document uses a running head (`fancyhdr`): it sits inside `\textwidth`, carries little and is suppressed on the `\maketitle` page. The header should behave like one.

## What Changes

- **Running head on inner pages.** It is a single line with the site title on the left and a reduced menu on the right, set `\small`. Its rule spans the text block only. Below a narrow breakpoint the title and menu stack on purpose.
- **Contextual running head**, like `\leftmark` and `\rightmark`:
  - On a post, the left mark is the post title, truncated with an ellipsis, and the right mark is the menu.
  - On a book chapter, the line is `site title | chapter title`, with no menu.
- **No running head on the home page.** The `\maketitle` block becomes the masthead and the menu sits under the title, so the site title appears only once.
- **Reduced menu.** It keeps posts, books (if any are published), the content pages and search. **BREAKING:** tags and archives leave the header and move to the footer.
- **Theme chooser moves to the footer** as a direct choice (default/auto · light · sepia · dark) with the current choice marked. **BREAKING:** the header theme toggle and its four-step cycle are removed.
- **Distinct states.** The current nav item is marked differently from a hovered item.

## Capabilities

### New Capabilities
<!-- None. -->

### Modified Capabilities
- `latex-styling`: "Estructura común del sitio" changes. The header becomes a running head that is contextual on posts and chapters and suppressed on the home page. The menu is reduced, tags and archives move to the footer, and the current item is distinct from hover.
- `color-scheme`: "Selector de modo persistente" changes from a cycling control in the header to a direct choice in the footer. The naming of the default state, persistence and the no-JS behaviour are kept.
- `site-configuration`: the "Cambiar el título" scenario is reworded, because the site title now shows in the running head of inner pages and as the home page title, not in a header on every page.

## Impact

- **Components**:
  - `src/components/Header.astro` is reworked.
  - `src/components/ThemeToggle.astro` is replaced by a footer chooser.
  - `src/components/Footer.astro` gains secondary navigation and the theme chooser.
- **Layouts and pages**:
  - `src/layouts/Base.astro` needs a way to pass the running-head marks and to suppress the head on the home page.
  - `src/layouts/Post.astro` and the book chapter page pass their marks.
  - `src/pages/index.astro` renders the menu under its title.
- **Styles**: the `.site-header`, `.site-nav`, `.theme-toggle` and `.site-footer` rules in `src/styles/latex.css`.
- **i18n**: new or renamed keys in `src/i18n.ts` for the theme group label and the footer navigation label.
- **Docs**: the manual chapters that describe the header, the theme toggle and navigation, and the README if it mentions them.
- **Tests**: existing tests that assert on header links or the toggle cycle.
