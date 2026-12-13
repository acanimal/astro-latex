import type { ImageMetadata } from "astro";
import { FEATURES, SITE } from "../config.ts";
import { withBase } from "./url.ts";

/** Path of the generated social image for a post. */
export function generatedOgPath(postId: string): string {
  return withBase(`/og/posts/${postId}.png`);
}

/** Route of the social image for a book cover or one of its chapters. */
export function bookOgRoute(bookId: string, chapterSlug?: string): string {
  return chapterSlug ? `books/${bookId}/${chapterSlug}` : `books/${bookId}`;
}

/** Default site social image (custom or generated). */
export function defaultOgImage(): string {
  return withBase(SITE.ogImage ?? "/og/default.png");
}

/**
 * Social image for a post: the one in its frontmatter, the generated one if
 * dynamic images are enabled, or the site default.
 */
export function postOgImage(
  postId: string,
  ogImage?: ImageMetadata | string,
): string {
  if (ogImage)
    return typeof ogImage === "string" ? withBase(ogImage) : ogImage.src;
  return FEATURES.dynamicOgImage ? generatedOgPath(postId) : defaultOgImage();
}

/**
 * Social image for a book cover (without `chapterSlug`) or a chapter: the one
 * in its frontmatter, the generated one if dynamic images are enabled, or the
 * site default.
 */
export function bookOgImage(
  bookId: string,
  chapterSlug?: string,
  ogImage?: ImageMetadata | string,
): string {
  if (ogImage)
    return typeof ogImage === "string" ? withBase(ogImage) : ogImage.src;
  return FEATURES.dynamicOgImage
    ? withBase(`/og/${bookOgRoute(bookId, chapterSlug)}.png`)
    : defaultOgImage();
}

/** Turns a path into an absolute site URL. */
export function absoluteUrl(
  pathOrUrl: string,
  site: URL | string = SITE.url,
): string {
  return new URL(pathOrUrl, site).toString();
}

/** Replaces `{url}` and `{title}` in a share link template. */
export function shareUrl(template: string, url: string, title: string): string {
  return template
    .replaceAll("{url}", encodeURIComponent(url))
    .replaceAll("{title}", encodeURIComponent(title));
}
