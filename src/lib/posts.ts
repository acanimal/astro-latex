/**
 * Pure post logic (no Astro dependencies) so it can be tested with
 * `node --test`. See `content.ts` for the functions that read the collections.
 */
import { dayInZone, yearMonthInZone } from "./dates.ts";

/** The minimum an entry needs to be published or scheduled (posts, chapters). */
export interface PublishableLike {
  data: { pubDate: Date; draft: boolean };
}

export interface PostLike {
  id: string;
  data: {
    title: string;
    pubDate: Date;
    draft: boolean;
    featured: boolean;
    tags: string[];
    timezone: string;
  };
}

/**
 * A post is published if it is not a draft and its date has passed. In
 * development (`includeUnpublished`) all posts are shown.
 */
export function isPublished(
  post: PublishableLike,
  now: Date = new Date(),
  includeUnpublished = false,
): boolean {
  if (includeUnpublished) return true;
  return !post.data.draft && post.data.pubDate.getTime() <= now.getTime();
}

/** A post is not yet published (draft or scheduled). */
export function isUnpublished(
  post: PublishableLike,
  now: Date = new Date(),
): boolean {
  return !isPublished(post, now);
}

export function sortByDateDesc<T extends PostLike>(posts: T[]): T[] {
  return [...posts].sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
}

export function featuredPosts<T extends PostLike>(posts: T[]): T[] {
  return sortByDateDesc(posts.filter((p) => p.data.featured));
}

export function recentPosts<T extends PostLike>(posts: T[], n: number): T[] {
  return sortByDateDesc(posts.filter((p) => !p.data.featured)).slice(0, n);
}

/** Turns a tag into a URL segment. */
export function tagSlug(tag: string): string {
  return tag
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export interface TagInfo {
  slug: string;
  name: string;
  count: number;
}

/** Tags with their post count, sorted alphabetically. */
export function collectTags(posts: PostLike[]): TagInfo[] {
  const map = new Map<string, TagInfo>();
  for (const post of posts) {
    for (const name of new Set(post.data.tags)) {
      const slug = tagSlug(name);
      const info = map.get(slug) ?? { slug, name, count: 0 };
      info.count += 1;
      map.set(slug, info);
    }
  }
  return [...map.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export function postsWithTag<T extends PostLike>(
  posts: T[],
  slug: string,
): T[] {
  return sortByDateDesc(
    posts.filter((p) => p.data.tags.some((t) => tagSlug(t) === slug)),
  );
}

export interface ArchiveMonth<T> {
  month: number;
  posts: { post: T; day: number }[];
}
export interface ArchiveYear<T> {
  year: number;
  months: ArchiveMonth<T>[];
}

/** Groups by year and month (descending) using each post's time zone. */
export function groupByYearMonth<T extends PostLike>(
  posts: T[],
): ArchiveYear<T>[] {
  const years: ArchiveYear<T>[] = [];
  for (const post of sortByDateDesc(posts)) {
    const { year, month } = yearMonthInZone(
      post.data.pubDate,
      post.data.timezone,
    );
    const day = dayInZone(post.data.pubDate, post.data.timezone);
    let y = years.find((g) => g.year === year);
    if (!y) {
      y = { year, months: [] };
      years.push(y);
    }
    let m = y.months.find((g) => g.month === month);
    if (!m) {
      m = { month, posts: [] };
      y.months.push(m);
    }
    m.posts.push({ post, day });
  }
  return years;
}
