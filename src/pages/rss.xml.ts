import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { SITE } from "../config.ts";
import { getPublishedPosts } from "../lib/content.ts";
import { isPublished } from "../lib/posts.ts";

export async function GET(context: APIContext) {
  // Even in development, the feed only includes published posts.
  const posts = (await getPublishedPosts()).filter((post) => isPublished(post));
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site ?? SITE.url,
    customData: `<language>${SITE.locale}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/posts/${post.id}/`,
      author: post.data.author,
      categories: post.data.tags,
    })),
  });
}
