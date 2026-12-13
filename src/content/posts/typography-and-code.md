---
title: Tables, code, quotes and footnotes
description: A tour of the theme's prose elements, typeset in LaTeX style.
pubDate: 2026-11-10
updatedDate: 2026-12-05
tags: [typography, code]
---

Paragraphs are not separated by vertical space but by a first-line indent, except the one that follows a heading. This is the convention of almost every book, and of LaTeX.

This second paragraph, therefore, starts with an indent. The text is justified, and hyphenation depends on the language declared in the document.

## Tables

Tables follow the style of the `booktabs` package: no vertical lines and three horizontal rules.

| Class     | Typical use        | Base size |
| --------- | ------------------ | --------: |
| `article` | Articles and notes |     10 pt |
| `report`  | Long reports       |     10 pt |
| `book`    | Books              |     10 pt |
| `beamer`  | Presentations      |     11 pt |

## Code

Code blocks use Latin Modern Mono and support file names, highlighted lines and diff markers:

```js title="greeting.js" {2}
function greeting(name) {
  return `Hello, ${name}`;
}
```

```ts title="config.ts"
export const SITE = {
  title: "My blog", // [!code --]
  title: "Notes in Latin Modern", // [!code ++]
};
```

And inline code such as `\documentclass{article}`.

## Quotes and lists

> Typography exists to honor content.
>
> — Robert Bringhurst

A bulleted list:

- Latin Modern Roman for the text.
- Latin Modern Mono for code.
- KaTeX for formulas.

And a numbered one:

1. Write the post in Markdown.
2. Build the site.
3. Publish the `dist/` folder.

## Footnotes

Footnotes are numbered and appear at the end[^1], after a short rule, as in LaTeX[^knuth].

## Read more

Chapter 5 of the manual, [Typography and code](/books/manual/typography-and-code/), describes every element shown here and all the options of code blocks.

[^1]: This is the first footnote.

[^knuth]: Donald Knuth created TeX in 1978 because he did not like how the printer's proofs of his work looked.
