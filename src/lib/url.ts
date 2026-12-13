/**
 * Helpers for the site base path (Astro's `base`), so the theme works both at
 * the root of a domain and under a subpath such as GitHub project pages
 * (`https://user.github.io/repo/`). Kept free of Astro APIs other than
 * `import.meta.env` so they can be unit tested.
 */

/** Base path with a single trailing slash ("/" or "/repo/"). */
function normalizeBase(base: string): string {
  return `/${base.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");
}

/** The configured base path, "/" when there is none. */
export function basePath(): string {
  return normalizeBase(import.meta.env?.BASE_URL ?? "/");
}

/**
 * Prefixes a root-absolute path ("/posts/") with the base path. Anything else
 * (absolute URLs, protocol-relative URLs, `mailto:`, `#fragment`, relative
 * paths) is returned unchanged.
 */
export function withBase(path: string, base: string = basePath()): string {
  if (!path.startsWith("/") || path.startsWith("//")) return path;
  return normalizeBase(base) + path.slice(1);
}

/**
 * Removes the base path from a pathname, so it can be compared with
 * root-absolute routes ("/repo/posts/" → "/posts/").
 */
export function withoutBase(
  pathname: string,
  base: string = basePath(),
): string {
  const prefix = normalizeBase(base);
  if (prefix === "/") return pathname;
  if (pathname === prefix.slice(0, -1)) return "/";
  return pathname.startsWith(prefix)
    ? `/${pathname.slice(prefix.length)}`
    : pathname;
}
