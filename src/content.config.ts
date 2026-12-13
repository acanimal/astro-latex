import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { SITE } from "./config.ts";
import { frontmatterDateToInstant } from "./lib/dates.ts";

/** Shared pattern: Markdown and MDX in subfolders, ignoring files that start with `_`. */
const PATTERN = "**/[^_]*.{md,mdx}";

function slugifySegment(segment: string): string {
  return segment
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * `ogImage` accepts an image next to the post (optimized by Astro), a path in
 * `public/` ("/og.png") or an absolute URL.
 */
const PUBLIC_OR_URL = /^(\/|https?:\/\/)/;

/** The id (and therefore the URL) is the file path without extension, in kebab-case. */
function generateId({
  entry,
  data,
}: {
  entry: string;
  data: Record<string, unknown>;
}): string {
  const raw =
    typeof data.slug === "string" ? data.slug : entry.replace(/\.mdx?$/, "");
  const id = raw.split("/").map(slugifySegment).filter(Boolean).join("/");
  if (/^\d+$/.test(id)) {
    throw new Error(
      `The post "${entry}" produces the numeric slug "${id}", which collides with the /posts/ pagination. Rename the file or set \`slug\` in the frontmatter.`,
    );
  }
  return id;
}

const posts = defineCollection({
  loader: glob({ pattern: PATTERN, base: "./src/content/posts", generateId }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string().optional(),
        pubDate: z.union([z.date(), z.string()]),
        updatedDate: z.union([z.date(), z.string()]).optional(),
        author: z.string().default(SITE.author),
        tags: z.array(z.string()).default([]),
        featured: z.boolean().default(false),
        draft: z.boolean().default(false),
        hideToc: z.boolean().default(false),
        hideEditPost: z.boolean().default(false),
        ogImage: z.union([z.string().regex(PUBLIC_OR_URL), image()]).optional(),
        canonicalURL: z.url().optional(),
        timezone: z
          .string()
          .optional()
          .transform((tz) => (tz ? tz : undefined))
          .refine(
            (tz) => {
              if (!tz) return true;
              try {
                new Intl.DateTimeFormat("en", { timeZone: tz });
                return true;
              } catch {
                return false;
              }
            },
            { message: 'Invalid IANA time zone (e.g. "Europe/Madrid")' },
          ),
        slug: z.string().optional(),
      })
      .transform((data, ctx) => {
        const timezone = data.timezone ?? SITE.timezone;
        const pubDate = frontmatterDateToInstant(data.pubDate, timezone);
        const updatedDate = data.updatedDate
          ? frontmatterDateToInstant(data.updatedDate, timezone)
          : undefined;
        for (const [field, date] of [
          ["pubDate", pubDate],
          ["updatedDate", updatedDate],
        ] as const) {
          if (date && Number.isNaN(date.getTime())) {
            ctx.addIssue({
              code: "custom",
              path: [field],
              message: "Invalid date (use YYYY-MM-DD or YYYY-MM-DDTHH:MM)",
            });
          }
        }
        return { ...data, timezone, pubDate, updatedDate };
      }),
});

const pages = defineCollection({
  loader: glob({ pattern: PATTERN, base: "./src/content/pages", generateId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string().optional(),
      order: z.number().optional(),
      ogImage: z.union([z.string().regex(PUBLIC_OR_URL), image()]).optional(),
      canonicalURL: z.url().optional(),
      slug: z.string().optional(),
    }),
});

export const collections = { posts, pages };
