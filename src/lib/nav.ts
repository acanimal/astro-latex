/**
 * Site navigation model, kept free of Astro APIs so it can be unit tested.
 * The primary links go in the running head (and under the home page title);
 * the secondary ones go in the footer.
 */

export interface NavLink {
  href: string;
  label: string;
}

export interface NavLabels {
  posts: string;
  books: string;
  tags: string;
  archives: string;
  search: string;
}

export interface PrimaryOptions {
  labels: NavLabels;
  /** Whether at least one book is published. */
  hasBooks: boolean;
  /** Content pages, already in display order. */
  pages: { id: string; title: string }[];
  search: boolean;
}

export interface SecondaryOptions {
  labels: NavLabels;
  archives: boolean;
}

/** Posts, books (if any), the content pages and search (if enabled). */
export function primaryLinks({
  labels,
  hasBooks,
  pages,
  search,
}: PrimaryOptions): NavLink[] {
  return [
    { href: "/posts/", label: labels.posts },
    ...(hasBooks ? [{ href: "/books/", label: labels.books }] : []),
    ...pages.map((p) => ({ href: `/${p.id}/`, label: p.title })),
    ...(search ? [{ href: "/search/", label: labels.search }] : []),
  ];
}

/** Tags and archives (if enabled), shown in the footer. */
export function secondaryLinks({
  labels,
  archives,
}: SecondaryOptions): NavLink[] {
  return [
    { href: "/tags/", label: labels.tags },
    ...(archives ? [{ href: "/archives/", label: labels.archives }] : []),
  ];
}

/**
 * Whether `href` is the current section for `pathname`: an exact match, or a
 * page below it (a post is under "/posts/"). "/" only matches itself.
 */
export function isCurrent(pathname: string, href: string): boolean {
  const path = pathname.replace(/\/?$/, "/");
  return path === href || (href !== "/" && path.startsWith(href));
}
