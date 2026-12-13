import { getCollection, type CollectionEntry } from "astro:content";
import { POSTS } from "../config.ts";
import {
  bookOf,
  bookStructure,
  inheritBookDraft,
  isBookUnpublished,
  latestChapter,
  validateBooks,
  type Structured,
} from "./books.ts";
import {
  collectTags,
  featuredPosts,
  isPublished,
  isUnpublished,
  postsWithTag,
  recentPosts,
  sortByDateDesc,
} from "./posts.ts";

export type Post = CollectionEntry<"posts">;
export type Page = CollectionEntry<"pages">;

/** Visible posts: published ones in production, all of them in development. */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection("posts", (post) =>
    isPublished(post, new Date(), import.meta.env.DEV),
  );
  return sortByDateDesc(posts);
}

export async function getFeatured(): Promise<Post[]> {
  return featuredPosts(await getPublishedPosts());
}

export async function getRecent(n: number = POSTS.perIndex): Promise<Post[]> {
  return recentPosts(await getPublishedPosts(), n);
}

export async function getAllTags() {
  return collectTags(await getPublishedPosts());
}

export async function getPostsWithTag(slug: string): Promise<Post[]> {
  return postsWithTag(await getPublishedPosts(), slug);
}

/** Pages sorted by `order` (those without it go last, by title). */
export async function getPages(): Promise<Page[]> {
  const pages = await getCollection("pages");
  return pages.sort(
    (a, b) =>
      (a.data.order ?? Infinity) - (b.data.order ?? Infinity) ||
      a.data.title.localeCompare(b.data.title),
  );
}

export type Book = CollectionEntry<"books">;
export type Chapter = Structured<CollectionEntry<"chapters">>;

export interface BookWithChapters {
  book: Book;
  /** Chapters in reading order, with labels computed over the whole book. */
  chapters: Chapter[];
}

/** Every book with all its chapters, after the cross-file checks. */
export async function getBooks(): Promise<BookWithChapters[]> {
  const [books, chapters] = await Promise.all([
    getCollection("books"),
    getCollection("chapters"),
  ]);
  validateBooks(books, chapters);
  return books.map((book) => ({
    book,
    chapters: bookStructure(
      inheritBookDraft(
        book,
        chapters.filter((c) => bookOf(c) === book.id),
      ),
    ),
  }));
}

/**
 * Books with their visible chapters (published ones in production, all of
 * them in development), leaving out books with none.
 */
export async function getPublishedBooks(): Promise<BookWithChapters[]> {
  const now = new Date();
  return (await getBooks())
    .map(({ book, chapters }) => ({
      book,
      chapters: chapters.filter((c) =>
        isPublished(c, now, import.meta.env.DEV),
      ),
    }))
    .filter(({ chapters }) => chapters.length > 0);
}

/** An entry of a post list: a post or, on the home page, a book chapter. */
export interface ListItem {
  href: string;
  title: string;
  date: Date;
  timezone: string;
  draft: boolean;
  description?: string;
}

export function postItem(post: Post): ListItem {
  return {
    href: `/posts/${post.id}/`,
    title: post.data.title,
    date: post.data.pubDate,
    timezone: post.data.timezone,
    draft: isUnpublished(post),
    description: post.data.description,
  };
}

export function chapterItem(book: Book, chapter: Chapter): ListItem {
  return {
    href: `/books/${book.id}/${chapter.slug}/`,
    title: `${book.data.title}: ${chapter.data.title}`,
    date: chapter.data.pubDate,
    timezone: chapter.data.timezone,
    draft: isUnpublished(chapter),
    description: chapter.data.description,
  };
}

/**
 * A book as an entry of a post list: it links to its cover and is dated by its
 * most recent visible chapter. `chapters` must not be empty.
 */
export function bookItem(book: Book, chapters: Chapter[]): ListItem {
  const latest = latestChapter(chapters)!;
  return {
    href: `/books/${book.id}/`,
    title: book.data.title,
    date: latest.data.pubDate,
    timezone: latest.data.timezone,
    draft: isBookUnpublished(chapters),
    description: book.data.description,
  };
}

/**
 * The home page "Featured" section: featured posts and featured books with at
 * least one visible chapter, newest first.
 */
export async function getFeaturedItems(): Promise<ListItem[]> {
  const items = (await getFeatured()).map(postItem);
  for (const { book, chapters } of await getPublishedBooks()) {
    if (book.data.featured) items.push(bookItem(book, chapters));
  }
  return items.sort((a, b) => b.date.getTime() - a.date.getTime());
}

/**
 * The home page "Recent" section: the `n` most recent non-featured posts and,
 * with `POSTS.chaptersInRecent`, published book chapters, newest first.
 */
export async function getRecentItems(
  n: number = POSTS.perIndex,
): Promise<ListItem[]> {
  const items = (await getRecent(n)).map(postItem);
  if (POSTS.chaptersInRecent) {
    for (const { book, chapters } of await getPublishedBooks()) {
      items.push(...chapters.map((chapter) => chapterItem(book, chapter)));
    }
  }
  return items.sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, n);
}
