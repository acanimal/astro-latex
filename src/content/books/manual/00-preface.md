---
title: Preface
description: What the astro-latex theme is, how to start a site with it, and how to remove the sample content.
pubDate: 2026-11-01
matter: front
---

_astro-latex_ is a theme for [Astro](https://astro.build) that turns a personal blog into something that reads like a document typeset with LaTeX. Text is set in Latin Modern, justified and hyphenated, with indented paragraphs and numbered sections. Formulas are typeset with KaTeX at build time, and theorem-like environments are numbered automatically. The whole site is static HTML that works without JavaScript.

The theme is more than a look. A post can choose a LaTeX document class (`article`, `report` or `letter`), long works can be published as books with numbered chapters, and the site has search, an RSS feed, a sitemap, generated social images and light, sepia and dark themes.

## How this manual is organized

Chapter 1 covers the configuration file, `src/config.ts`, which is the only file you have to edit to set up a site. Chapter 2 explains how to write posts and pages, and Chapter 3 the document classes they can use. Chapters 4 and 5 cover math, theorems, typography and code. Chapter 6 is about books, like this one. Chapter 7 covers what happens around your content: metadata, social images, feeds, search and the archive. Chapter 8 explains how to change the look, translate the interface and deploy the site.

Appendix A lists every configuration key and every frontmatter field in tables, with its type and default and the chapter that explains it.

The sample posts on this site show the features live. Each one links back to the chapter that documents it.

## Quick start

You need Node 22.23 or later.

```sh
npm install
npm run dev        # development server at http://localhost:4321
npm run build      # type-checks, builds into dist/ and generates the search index
npm run preview    # serves dist/ for review
```

Then open `src/config.ts` and set at least the site URL, title, author, description, language and time zone (see Chapter 1). Write your first post as a Markdown file in `src/content/posts/` (see Chapter 2).

## Removing the sample content

The theme ships with sample content: this manual, a second example book, a set of sample posts and an About page. When you start your own site, delete all of it with one command from the root of the project:

```sh
rm -rf src/content/books/* src/content/posts/* src/content/pages/*
```

The folders stay in place, and the site still builds with no content. The "Books" link disappears from the navigation until you publish a book of your own. Keep a copy of this manual somewhere if you want to read it offline: it is also in the theme's repository.
