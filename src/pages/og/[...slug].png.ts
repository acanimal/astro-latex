import type { APIRoute, GetStaticPaths } from "astro";
import { FEATURES, SITE } from "../../config.ts";
import { formatDate } from "../../i18n.ts";
import { getPublishedBooks, getPublishedPosts } from "../../lib/content.ts";
import { renderOgImage, type OgOptions } from "../../lib/og.ts";
import { bookOgRoute } from "../../lib/seo.ts";

export const getStaticPaths = (async () => {
  const paths: { params: { slug: string }; props: OgOptions }[] = [];

  // Default site image, unless a custom one is provided.
  if (!SITE.ogImage) {
    paths.push({
      params: { slug: "default" },
      props: {
        title: SITE.title,
        author: SITE.author,
        abstract: SITE.description,
      },
    });
  }

  if (FEATURES.dynamicOgImage) {
    for (const post of await getPublishedPosts()) {
      if (post.data.ogImage) continue;
      paths.push({
        params: { slug: `posts/${post.id}` },
        props: {
          title: post.data.title,
          author: post.data.author,
          date: formatDate(post.data.pubDate, post.data.timezone),
        },
      });
    }

    for (const { book, chapters } of await getPublishedBooks()) {
      if (!book.data.ogImage) {
        paths.push({
          params: { slug: bookOgRoute(book.id) },
          props: {
            title: book.data.title,
            author: book.data.author,
            abstract: book.data.subtitle ?? book.data.description,
          },
        });
      }
      for (const chapter of chapters) {
        if (chapter.data.ogImage) continue;
        paths.push({
          params: { slug: bookOgRoute(book.id, chapter.slug) },
          props: {
            book: book.data.title,
            title: chapter.data.title,
            author: chapter.data.author,
            date: formatDate(chapter.data.pubDate, chapter.data.timezone),
          },
        });
      }
    }
  }
  return paths;
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const png = await renderOgImage(props as OgOptions);
  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=31536000",
    },
  });
};
