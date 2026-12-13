import { getCollection, type CollectionEntry } from "astro:content";
import { POSTS } from "../config.ts";
import {
  collectTags,
  featuredPosts,
  isPublished,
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
