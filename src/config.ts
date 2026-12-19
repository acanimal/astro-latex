/**
 * Site configuration. This is the only file you need to edit to customize
 * the theme.
 */

export type Locale = "en" | "es";

/**
 * LaTeX document classes a post or page can declare with `documentclass`.
 * `book` is not one of them: books are a collection of their own in
 * `src/content/books/`.
 */
export type DocumentClass = "article" | "report" | "letter";

export interface SiteConfig {
  /** Public site URL, without a trailing slash. */
  url: string;
  title: string;
  author: string;
  description: string;
  /** Language of the UI and the document. */
  locale: Locale;
  /** IANA time zone used to interpret and display dates. */
  timezone: string;
  /** Default social image (path inside `public/` or absolute URL). */
  ogImage?: string;
  /** Google Search Console verification code. */
  googleVerification?: string;
}

export interface PostsConfig {
  /** Posts per page in `/posts/` and on tag pages. */
  perPage: number;
  /** Number of recent posts shown on the home page. */
  perIndex: number;
  /** Document class used by posts that don't declare `documentclass`. */
  documentClass: DocumentClass;
  /** Also list published book chapters in the home page "Recent" section. */
  chaptersInRecent: boolean;
}

export interface FeaturesConfig {
  search: boolean;
  archives: boolean;
  dynamicOgImage: boolean;
  /** "View source" link: `url` is the base the file path is appended to. */
  editPost: { enabled: boolean; url: string };
  backButton: boolean;
  toc: boolean;
  themeToggle: boolean;
  /**
   * Theme for readers who have not chosen one. "auto" follows the system
   * preference (light or dark); any other value is used regardless of it.
   */
  defaultTheme: "auto" | "light" | "sepia" | "dark";
}

export interface SocialLink {
  name: string;
  url: string;
}

export interface ShareLink {
  name: string;
  /** URL template: `{url}` and `{title}` are replaced, already encoded. */
  url: string;
}

export const SITE = {
  url: "https://www.acuriousanimal.com/astro-latex",
  title: "Astro-LaTeX",
  author: "Ada Lovelace",
  description:
    "A personal blog that looks like a document typeset with LaTeX: math, code and prose.",
  locale: "en",
  timezone: "Europe/Madrid",
  ogImage: undefined,
  googleVerification: undefined,
} satisfies SiteConfig as SiteConfig;

export const POSTS = {
  perPage: 5,
  perIndex: 4,
  documentClass: "article",
  chaptersInRecent: true,
} satisfies PostsConfig as PostsConfig;

export const FEATURES = {
  search: true,
  archives: true,
  dynamicOgImage: true,
  editPost: {
    enabled: false,
    url: "https://github.com/user/blog/edit/main/",
  },
  backButton: true,
  toc: true,
  themeToggle: true,
  defaultTheme: "auto",
} satisfies FeaturesConfig;

export const SOCIALS: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/acanimal/astro-latex" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/acanimal" },
  { name: "X", url: "https://www.x.com/acanimal" },
  { name: "Mastodon", url: "https://mastodon.social/@acanimal" },
];

export const SHARE_LINKS: ShareLink[] = [
  { name: "Email", url: "mailto:?subject={title}&body={url}" },
  {
    name: "Bluesky",
    url: "https://bsky.app/intent/compose?text={title}%20{url}",
  },
  {
    name: "Mastodon",
    url: "https://mastodonshare.com/?text={title}&url={url}",
  },
];
