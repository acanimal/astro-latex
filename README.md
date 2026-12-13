# astro-latex

An [Astro](https://astro.build) 7 theme for a personal blog that reads like a document typeset with LaTeX (`article` class by default):

- **Typography**: self-hosted Latin Modern, justified text with hyphenation, indented paragraphs and numbered sections.
- **Post header**: `\maketitle`-style title, abstract and a table of contents with dot leaders.
- **Running head**: a `fancyhdr`-style head over a rule as wide as the text, showing the post, book or chapter title where it applies; tags, archives and the theme chooser live in the footer.
- **Document classes**: each post or page can declare `article`, `report` (chapters and a title page) or `letter`, plus a `twocolumn` option for printing.
- **Books**: `book`-style collections of chapters with a preface, numbered chapters and appendices, a cover with a table of contents, and chapters published one at a time.
- **Math**: KaTeX formulas and Theorem, Lemma, Definition, Proof… environments with automatic numbering.
- **Prose**: `booktabs`-style tables, footnotes, and code blocks with file name, highlighted lines, diffs and a copy button.
- **Content**: posts and pages in Markdown/MDX, drafts, scheduled posts, featured posts, pagination, tags and an archive.
- **Static search** with Pagefind, RSS feed and sitemap.
- **SEO**: Open Graph/Twitter metadata, JSON-LD and generated social images that look like a LaTeX title page.
- **Light, sepia and dark themes**, following the system by default, without a flash; works without JavaScript.
- **Language**: UI in English (default) or Spanish.

Several features are inspired by [AstroPaper](https://github.com/satnaing/astro-paper).

## Documentation

The theme documents itself. **The astro-latex Manual** is a book typeset with the theme, published at `/books/manual/` when you run the site, with its sources in [`src/content/books/manual/`](src/content/books/manual/):

| Chapter                                                                               | Covers                                                                     |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------- |
| [Preface](src/content/books/manual/00-preface.md)                                     | What the theme is, quick start, removing the sample content                |
| [1. Configuration](src/content/books/manual/01-configuration.mdx)                     | Every option of `src/config.ts`                                            |
| [2. Writing posts and pages](src/content/books/manual/02-writing.mdx)                 | Frontmatter, drafts, scheduling, time zones, tags, URLs, pages             |
| [3. Document classes](src/content/books/manual/03-document-classes.mdx)               | `article`, `report`, `letter`, `twocolumn`                                 |
| [4. Math and theorems](src/content/books/manual/04-math-and-theorems.mdx)             | KaTeX, macros, theorem-like environments and their numbering               |
| [5. Typography and code](src/content/books/manual/05-typography-and-code.mdx)         | Prose elements, footnotes, code blocks                                     |
| [6. Books](src/content/books/manual/06-books.mdx)                                     | Books and chapters, front matter and appendices, publishing in instalments |
| [7. SEO, sharing, search and feeds](src/content/books/manual/07-seo-search-feeds.mdx) | Metadata, social images, RSS, sitemap, search, archive                     |
| [8. Customizing and deploying](src/content/books/manual/08-customizing.mdx)           | Styles, fonts, themes, languages, scripts, deployment                      |
| [A. Reference](src/content/books/manual/09-reference.mdx)                             | Every configuration key and frontmatter field in tables                    |

The sample posts show the features in use and link to the chapter that explains each one.

## Getting started

Requires Node 22.23 or later.

```sh
npm install
npm run dev        # development server at http://localhost:4321
npm run build      # type-checks, builds into dist/ and generates the search index
npm run preview    # serves dist/ for review
```

Other scripts:

| Script                 | What it does                                                                    |
| ---------------------- | ------------------------------------------------------------------------------- |
| `npm run check`        | Type checking (`astro check`)                                                   |
| `npm test`             | Tests for dates, publishing, books, document classes and documentation coverage |
| `npm run lint`         | ESLint with Astro and TypeScript support                                        |
| `npm run format`       | Formats with Prettier                                                           |
| `npm run format:check` | Checks formatting without changing anything                                     |

Then:

1. Edit `src/config.ts` with your URL, title, author, description, language and time zone.
2. Remove the sample content (see below).
3. Write your first post in `src/content/posts/`.

## Removing the sample content

The theme ships with sample content: the manual, a second example book, sample posts and an About page. To start your own site, delete all of it from the root of the project:

```sh
rm -rf src/content/books/* src/content/posts/* src/content/pages/*
```

The folders stay in place and the site still builds. The manual remains available in this repository.

## Structure

```text
src/
├── config.ts             ← site configuration (start here)
├── i18n.ts               ← UI strings (en/es)
├── content.config.ts     ← post, page, book and chapter schemas
├── content/
│   ├── posts/            ← posts (.md/.mdx), subfolders allowed
│   ├── books/            ← one folder per book: index.md + chapters
│   └── pages/            ← standalone pages (About…)
├── components/           ← header, footer, TOC, pagination…
│   └── mdx/              ← Theorem, Lemma, Proof, logos…
├── layouts/              ← Base (head and SEO) and Post
├── lib/                  ← dates, publishing, books, SEO, OG images, Shiki
├── optional-pages/       ← /archives and /search (added depending on the config)
├── pages/                ← routes
└── styles/               ← fonts.css and latex.css (the whole look)
public/fonts/             ← Latin Modern as WOFF2 + GUST license
src/assets/fonts/         ← Latin Modern as OTF for generating images
```

## Configuration at a glance

Everything is configured in `src/config.ts`. See [Chapter 1](src/content/books/manual/01-configuration.mdx) for the details of each option.

| Option                      | Default                 | Effect                                                  |
| --------------------------- | ----------------------- | ------------------------------------------------------- |
| `SITE.url`                  | `"https://example.com"` | Public URL, without a trailing slash                    |
| `SITE.title`                | sample                  | Site title                                              |
| `SITE.author`               | sample                  | Default author                                          |
| `SITE.description`          | sample                  | Home page abstract and default meta description         |
| `SITE.locale`               | `"en"`                  | UI and document language: `"en"` or `"es"`              |
| `SITE.timezone`             | `"Europe/Madrid"`       | IANA time zone for reading and showing dates            |
| `SITE.ogImage`              | `undefined`             | Default social image (generated when unset)             |
| `SITE.googleVerification`   | `undefined`             | Google Search Console code                              |
| `POSTS.perPage`             | `5`                     | Posts per page in `/posts/` and on tag pages            |
| `POSTS.perIndex`            | `4`                     | Entries in the home page "Recent" section               |
| `POSTS.documentClass`       | `"article"`             | Class of posts without `documentclass`                  |
| `POSTS.chaptersInRecent`    | `true`                  | Also list book chapters under "Recent"                  |
| `FEATURES.search`           | `true`                  | `/search/` page and Pagefind index                      |
| `FEATURES.archives`         | `true`                  | `/archives/` page                                       |
| `FEATURES.dynamicOgImage`   | `true`                  | Generated social images                                 |
| `FEATURES.editPost.enabled` | `false`                 | "View source" link, built from `FEATURES.editPost.url`  |
| `FEATURES.backButton`       | `true`                  | "Back" link at the top of each post                     |
| `FEATURES.toc`              | `true`                  | Table of contents in posts                              |
| `FEATURES.themeToggle`      | `true`                  | Theme chooser in the footer: auto, light, sepia, dark   |
| `FEATURES.defaultTheme`     | `"auto"`                | Theme before the reader chooses; `"auto"` = system      |
| `SOCIALS`                   | two examples            | Profiles in the footer                                  |
| `SHARE_LINKS`               | three examples          | Share links under each post, with `{url}` and `{title}` |

A disabled feature disappears completely: no routes, links, sitemap entries or assets.

## Writing at a glance

- **Posts**: `.md`/`.mdx` files in `src/content/posts/`, published at `/posts/<path>/`. Only `title` and `pubDate` are required. See [Chapter 2](src/content/books/manual/02-writing.mdx).
- **Pages**: files in `src/content/pages/`, published at `/<path>/` and linked from the navigation. See [Chapter 2](src/content/books/manual/02-writing.mdx).
- **Document classes**: `documentclass: article | report | letter` and `classoptions: [twocolumn]`. See [Chapter 3](src/content/books/manual/03-document-classes.mdx).
- **Math and theorems**: `$…$`, `$$…$$` and `<Theorem>`, `<Proof>`… in MDX. See [Chapter 4](src/content/books/manual/04-math-and-theorems.mdx).
- **Books**: a folder in `src/content/books/` with an `index.md` and one file per chapter. Set `featured: true` in `index.md` to list the book under "Featured" on the home page. See [Chapter 6](src/content/books/manual/06-books.mdx).

Every frontmatter field of posts, pages, books and chapters is listed in [Appendix A](src/content/books/manual/09-reference.mdx). `npm test` fails if an option is added to the code without being listed there.

## Deployment

The output is static: publish the `dist/` folder on any host (Netlify, Cloudflare Pages, GitHub Pages, Vercel…) with `npm run build` as the build command. Remember to change `SITE.url`. To publish scheduled posts on time, trigger a build periodically. See [Chapter 8](src/content/books/manual/08-customizing.mdx).

This repository deploys its own demo to GitHub Pages with [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`. To do the same in your fork, set _Settings → Pages → Source_ to **GitHub Actions**. Project pages are served under a subpath (`https://<user>.github.io/<repo>/`): the workflow passes it to the build through two environment variables, which you can also use on any other host:

- `SITE_URL` overrides `SITE.url` (e.g. `https://user.github.io`).
- `BASE_PATH` serves the site under a subpath (e.g. `/repo`); internal links, assets, the feed, the sitemap and search follow it.

## Licenses

- The theme: [MIT](LICENSE), © 2026 Antonio Santiago (@acanimal). You may use, modify and redistribute it freely, including in forks and derived themes, as long as you keep the copyright and license notice.
- Latin Modern: [GUST Font License](public/fonts/LICENSE), by GUST e-foundry, distributed on CTAN. The favicon is a Latin Modern glyph rendered by `scripts/favicon.ts`.
- KaTeX: MIT.
