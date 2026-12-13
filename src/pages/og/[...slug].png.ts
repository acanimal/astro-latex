import type { APIRoute, GetStaticPaths } from "astro";
import { FEATURES, SITE } from "../../config.ts";
import { formatDate } from "../../i18n.ts";
import { getPublishedPosts } from "../../lib/content.ts";
import { renderOgImage, type OgOptions } from "../../lib/og.ts";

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
