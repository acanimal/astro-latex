import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { POSTS, SITE } from "./config.ts";
import { frontmatterDateToInstant } from "./lib/dates.ts";
import {
  CLASS_OPTIONS,
  DOCUMENT_CLASSES,
  documentClassIssues,
} from "./lib/document-class.ts";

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

/**
 * Fields shared by posts and pages: the LaTeX document class, its options and
 * the fields of the `letter` class. Cross-field rules live in
 * `documentClassIssues`.
 */
const documentClassFields = {
  documentclass: z.enum(DOCUMENT_CLASSES).optional(),
  classoptions: z.array(z.enum(CLASS_OPTIONS)).default([]),
  address: z.string().optional(),
  recipient: z.string().optional(),
  opening: z.string().optional(),
  closing: z.string().optional(),
  signature: z.string().optional(),
};

const INVALID_DATE = "Invalid date (use YYYY-MM-DD or YYYY-MM-DDTHH:MM)";

/** Valid IANA time zone, or `undefined` to use the site's. */
const timezoneField = z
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
  );

/** Publication fields shared by posts and book chapters. */
const publicationFields = {
  title: z.string(),
  description: z.string().optional(),
  pubDate: z.union([z.date(), z.string()]),
  updatedDate: z.union([z.date(), z.string()]).optional(),
  author: z.string().default(SITE.author),
  draft: z.boolean().default(false),
  hideEditPost: z.boolean().default(false),
  canonicalURL: z.url().optional(),
  timezone: timezoneField,
  slug: z.string().optional(),
};

/**
 * Reads `pubDate` and `updatedDate` as wall-clock time in the entry's (or the
 * site's) time zone, reporting invalid dates on their field.
 */
function resolveDates<
  T extends {
    pubDate: Date | string;
    updatedDate?: Date | string;
    timezone?: string;
  },
>(data: T, ctx: z.RefinementCtx) {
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
      ctx.addIssue({ code: "custom", path: [field], message: INVALID_DATE });
    }
  }
  return { timezone, pubDate, updatedDate };
}

const posts = defineCollection({
  loader: glob({ pattern: PATTERN, base: "./src/content/posts", generateId }),
  schema: ({ image }) =>
    z
      .object({
        ...publicationFields,
        tags: z.array(z.string()).default([]),
        featured: z.boolean().default(false),
        hideToc: z.boolean().default(false),
        ogImage: z.union([z.string().regex(PUBLIC_OR_URL), image()]).optional(),
        ...documentClassFields,
      })
      .transform((data, ctx) => {
        const dates = resolveDates(data, ctx);
        const documentclass = data.documentclass ?? POSTS.documentClass;
        for (const issue of documentClassIssues({ ...data, documentclass })) {
          ctx.addIssue({ code: "custom", ...issue });
        }
        return { ...data, ...dates, documentclass };
      }),
});

const pages = defineCollection({
  loader: glob({ pattern: PATTERN, base: "./src/content/pages", generateId }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string().optional(),
        order: z.number().optional(),
        /** Date of a letter, read in the site time zone. */
        date: z.union([z.date(), z.string()]).optional(),
        ogImage: z.union([z.string().regex(PUBLIC_OR_URL), image()]).optional(),
        canonicalURL: z.url().optional(),
        slug: z.string().optional(),
        ...documentClassFields,
      })
      .transform((data, ctx) => {
        // Without `documentclass` the page keeps its plain look.
        for (const issue of documentClassIssues(data)) {
          ctx.addIssue({ code: "custom", ...issue });
        }
        const date = data.date
          ? frontmatterDateToInstant(data.date, SITE.timezone)
          : undefined;
        if (date && Number.isNaN(date.getTime())) {
          ctx.addIssue({
            code: "custom",
            path: ["date"],
            message: INVALID_DATE,
          });
        }
        return { ...data, date };
      }),
});

const BOOKS_BASE = "./src/content/books";

/** A book's id is its folder name, in kebab-case. */
function bookId({ entry }: { entry: string }): string {
  return slugifySegment(entry.split("/")[0]!);
}

/**
 * A chapter's id keeps the full file name, ordering prefix included
 * (`numbers/01-primes`), so it is unique and sorts in reading order. Unlike
 * posts it ignores `slug`: the public slug is computed in `lib/books.ts`.
 */
function chapterId({ entry }: { entry: string }): string {
  return entry
    .replace(/\.mdx?$/, "")
    .split("/")
    .map(slugifySegment)
    .filter(Boolean)
    .join("/");
}

const books = defineCollection({
  loader: glob({
    pattern: "*/index.{md,mdx}",
    base: BOOKS_BASE,
    generateId: bookId,
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string().optional(),
      author: z.string().default(SITE.author),
      description: z.string().optional(),
      ogImage: z.union([z.string().regex(PUBLIC_OR_URL), image()]).optional(),
      /** Applied to every chapter of the book. */
      classoptions: z.array(z.enum(CLASS_OPTIONS)).default([]),
      /** Makes every chapter a draft, whatever its own `draft` says. */
      draft: z.boolean().default(false),
      /** Lists the book under "Featured" on the home page. */
      featured: z.boolean().default(false),
    }),
});

const chapters = defineCollection({
  loader: glob({
    pattern: ["*/[^_]*.{md,mdx}", "!*/index.{md,mdx}"],
    base: BOOKS_BASE,
    generateId: chapterId,
  }),
  schema: ({ image }) =>
    z
      .object({
        ...publicationFields,
        matter: z.enum(["front", "main", "appendix"]).default("main"),
        ogImage: z.union([z.string().regex(PUBLIC_OR_URL), image()]).optional(),
      })
      .transform((data, ctx) => ({ ...data, ...resolveDates(data, ctx) })),
});

export const collections = { posts, pages, books, chapters };
