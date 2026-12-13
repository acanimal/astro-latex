/**
 * Pure book logic (no Astro dependencies) so it can be tested with
 * `node --test`: reading order, stable chapter numbering, publishing,
 * neighbours and the checks that span several files. See `content.ts` for the
 * functions that read the collections.
 */
import { isPublished, isUnpublished } from "./posts.ts";

export type Matter = "front" | "main" | "appendix";

export const MATTERS: readonly Matter[] = ["front", "main", "appendix"];

/** More appendices would need labels after "Z". */
export const MAX_APPENDICES = 26;

export interface BookLike {
  /** Folder name, e.g. `numbers`. */
  id: string;
  data?: { draft?: boolean };
}

export interface ChapterLike {
  /** Book folder and file name, e.g. `numbers/01-primes`. */
  id: string;
  filePath?: string;
  data: {
    title: string;
    matter: Matter;
    slug?: string;
    pubDate: Date;
    draft: boolean;
  };
}

/** A chapter in reading order with its public slug and its label. */
export type Structured<T extends ChapterLike> = T & {
  book: string;
  slug: string;
  /** `null` for front matter, "1".."N" for chapters, "A".."Z" for appendices. */
  label: string | null;
};

/** Book a chapter belongs to (the first segment of its id). */
export function bookOf(chapter: Pick<ChapterLike, "id">): string {
  return chapter.id.split("/")[0]!;
}

/** Public slug: `slug` from the frontmatter, or the file name without its ordering prefix. */
export function chapterSlug(chapter: ChapterLike): string {
  if (chapter.data.slug) return chapter.data.slug;
  const name = chapter.id.split("/").at(-1)!;
  return name.replace(/^\d+[-_]/, "") || name;
}

/**
 * The chapters of one book in reading order (front, main, appendix, each
 * group by id) with their labels. Labels are computed over all chapters,
 * published or not, so a number never changes when an earlier chapter is
 * published.
 */
export function bookStructure<T extends ChapterLike>(
  chapters: T[],
): Structured<T>[] {
  const result: Structured<T>[] = [];
  for (const matter of MATTERS) {
    const group = chapters
      .filter((c) => c.data.matter === matter)
      .sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
    group.forEach((chapter, i) => {
      const label =
        matter === "front"
          ? null
          : matter === "main"
            ? String(i + 1)
            : String.fromCharCode(65 + i);
      result.push({
        ...chapter,
        book: bookOf(chapter),
        slug: chapterSlug(chapter),
        label,
      });
    });
  }
  return result;
}

/** Visible chapters in reading order, keeping the labels of the full structure. */
export function publishedStructure<T extends ChapterLike>(
  chapters: T[],
  now: Date = new Date(),
  includeUnpublished = false,
): Structured<T>[] {
  return bookStructure(chapters).filter((c) =>
    isPublished(c, now, includeUnpublished),
  );
}

/**
 * A book with `draft: true` makes all its chapters drafts, so they are
 * hidden in production and marked as drafts in development like any other
 * unpublished chapter. Chapters of a published book are returned unchanged.
 */
export function inheritBookDraft<T extends ChapterLike>(
  book: BookLike,
  chapters: T[],
): T[] {
  if (!book.data?.draft) return chapters;
  return chapters.map((c) => ({ ...c, data: { ...c.data, draft: true } }));
}

/**
 * A book is unpublished when it has no published chapter: it is a draft
 * itself (see `inheritBookDraft`) or all its chapters are drafts or scheduled.
 */
export function isBookUnpublished(
  chapters: ChapterLike[],
  now: Date = new Date(),
): boolean {
  return chapters.every((c) => isUnpublished(c, now));
}

/** Previous and next chapter of `id` in a list in reading order. */
export function neighbors<T extends { id: string }>(
  chapters: T[],
  id: string,
): { prev?: T; next?: T } {
  const i = chapters.findIndex((c) => c.id === id);
  if (i === -1) return {};
  return { prev: chapters[i - 1], next: chapters[i + 1] };
}

/** The chapter with the most recent publication date, or `undefined` if there are none. */
export function latestChapter<T extends ChapterLike>(
  chapters: T[],
): T | undefined {
  let latest: T | undefined;
  for (const c of chapters) {
    if (!latest || c.data.pubDate.getTime() > latest.data.pubDate.getTime()) {
      latest = c;
    }
  }
  return latest;
}

/** Publication date of the most recent chapter, or `undefined` if there are none. */
export function lastPublished(chapters: ChapterLike[]): Date | undefined {
  return latestChapter(chapters)?.data.pubDate;
}

const fileOf = (c: ChapterLike) => c.filePath ?? c.id;

/**
 * Checks a single schema cannot express because they span files: chapters in
 * a folder without `index.md`, two chapters of a book with the same slug, and
 * more appendices than letters. Throws an `Error` describing the problem.
 */
export function validateBooks(books: BookLike[], chapters: ChapterLike[]) {
  const bookIds = new Set(books.map((b) => b.id));
  const byBook = new Map<string, ChapterLike[]>();
  for (const chapter of chapters) {
    const book = bookOf(chapter);
    if (!bookIds.has(book)) {
      throw new Error(
        `The folder "src/content/books/${book}/" has chapters (${fileOf(chapter)}) but no index.md (or index.mdx) defining the book.`,
      );
    }
    byBook.set(book, [...(byBook.get(book) ?? []), chapter]);
  }

  for (const [book, list] of byBook) {
    const seen = new Map<string, ChapterLike>();
    for (const chapter of list) {
      const slug = chapterSlug(chapter);
      const other = seen.get(slug);
      if (other) {
        throw new Error(
          `Two chapters of the book "${book}" produce the slug "${slug}": ${fileOf(other)} and ${fileOf(chapter)}. Rename one of them or set \`slug\` in its frontmatter.`,
        );
      }
      seen.set(slug, chapter);
    }

    const appendices = list.filter((c) => c.data.matter === "appendix").length;
    if (appendices > MAX_APPENDICES) {
      throw new Error(
        `The book "${book}" has ${appendices} appendices; at most ${MAX_APPENDICES} (A to Z) are supported.`,
      );
    }
  }
}
