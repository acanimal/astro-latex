import type { ImageMetadata } from "astro";
import { FEATURES, SITE } from "../config.ts";

/** Path of the generated social image for a post. */
export function generatedOgPath(postId: string): string {
  return `/og/posts/${postId}.png`;
}

/** Default site social image (custom or generated). */
export function defaultOgImage(): string {
  return SITE.ogImage ?? "/og/default.png";
}

/**
 * Social image for a post: the one in its frontmatter, the generated one if
 * dynamic images are enabled, or the site default.
 */
export function postOgImage(
  postId: string,
  ogImage?: ImageMetadata | string,
): string {
  if (ogImage) return typeof ogImage === "string" ? ogImage : ogImage.src;
  return FEATURES.dynamicOgImage ? generatedOgPath(postId) : defaultOgImage();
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
