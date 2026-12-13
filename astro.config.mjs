// @ts-check
import { defineConfig } from "astro/config";
import mdx from "@astrojs/mdx";
import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import {
  transformerMetaHighlight,
  transformerNotationDiff,
  transformerNotationHighlight,
} from "@shikijs/transformers";
import { FEATURES, SITE } from "./src/config.ts";
import { t } from "./src/i18n.ts";
import { rehypeBase } from "./src/lib/rehype-base.ts";
import { transformerTitle } from "./src/lib/shiki.ts";
import { latexDark, latexLight, latexSepia } from "./src/lib/shiki-themes.ts";

/** Adds `/archives/` and `/search/` only when enabled in the configuration. */
function optionalRoutes() {
  return {
    name: "astro-latex:optional-routes",
    hooks: {
      /** @param {{ injectRoute: (route: { pattern: string; entrypoint: string }) => void }} options */
      "astro:config:setup": ({ injectRoute }) => {
        if (FEATURES.archives) {
          injectRoute({
            pattern: "/archives",
            entrypoint: "./src/optional-pages/archives.astro",
          });
        }
        if (FEATURES.search) {
          injectRoute({
            pattern: "/search",
            entrypoint: "./src/optional-pages/search.astro",
          });
        }
      },
    },
  };
}

/**
 * `SITE_URL` and `BASE_PATH` override the site URL and serve it under a
 * subpath, e.g. for GitHub project pages (`https://user.github.io/repo/`).
 */
const site = process.env.SITE_URL || SITE.url;
const base = process.env.BASE_PATH || "/";

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: "ignore",
  integrations: [
    optionalRoutes(),
    mdx(),
    sitemap({
      // The search page has no content of its own for the sitemap.
      filter: (page) =>
        !new URL(page).pathname.startsWith(`${base.replace(/\/$/, "")}/search`),
    }),
  ],
  markdown: {
    // Astro 7 uses Sätteri by default; remark/rehype plugins need the unified processor.
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [
        [
          rehypeKatex,
          { throwOnError: false, strict: "ignore", errorColor: "#c41a1a" },
        ],
        [rehypeBase, { base }],
      ],
      remarkRehype: {
        footnoteLabel: t("post.footnotes"),
        footnoteBackLabel: t("post.footnoteBack"),
      },
    }),
    shikiConfig: {
      themes: { light: latexLight, dark: latexDark, sepia: latexSepia },
      defaultColor: false,
      transformers: [
        transformerMetaHighlight(),
        transformerNotationDiff(),
        transformerNotationHighlight(),
        transformerTitle(),
      ],
    },
  },
});
