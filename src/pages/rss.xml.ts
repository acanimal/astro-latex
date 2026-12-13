import rss, { type RSSFeedItem } from "@astrojs/rss";
import type { APIContext } from "astro";
import { SITE } from "../config.ts";
import { getPublishedBooks, getPublishedPosts } from "../lib/content.ts";
import { isPublished } from "../lib/posts.ts";
import { withBase } from "../lib/url.ts";

export async function GET(context: APIContext) {
  // Even in development, the feed only includes published posts and chapters.
  const posts = (await getPublishedPosts()).filter((post) => isPublished(post));
  const postItems: RSSFeedItem[] = posts.map((post) => ({
    title: post.data.title,
    description: post.data.description,
    pubDate: post.data.pubDate,
    link: withBase(`/posts/${post.id}/`),
    author: post.data.author,
    categories: post.data.tags,
  }));

  const chapterItems: RSSFeedItem[] = (await getPublishedBooks()).flatMap(
    ({ book, chapters }) =>
      chapters
        .filter((chapter) => isPublished(chapter))
        .map((chapter) => ({
          title: `${book.data.title}: ${chapter.data.title}`,
          description: chapter.data.description,
          pubDate: chapter.data.pubDate,
          link: withBase(`/books/${book.id}/${chapter.slug}/`),
          author: chapter.data.author,
        })),
  );

  const items = [...postItems, ...chapterItems].sort(
    (a, b) => (b.pubDate?.getTime() ?? 0) - (a.pubDate?.getTime() ?? 0),
  );

  return rss({
    title: SITE.title,
    description: SITE.description,
    // The channel link points to the home page, under the base path if any.
    site: new URL(withBase("/"), context.site ?? SITE.url).toString(),
    customData: `<language>${SITE.locale}</language>`,
    items,
  });
}
