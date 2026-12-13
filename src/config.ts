/**
 * Site configuration. This is the only file you need to edit to customize
 * the theme.
 */

export type Locale = "es" | "en";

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
  url: "https://example.com",
  title: "Notas en Latin Modern",
  author: "Ada Lovelace",
  description:
    "Un blog personal con aspecto de documento compuesto con LaTeX: matemáticas, código y prosa.",
  locale: "es",
  timezone: "Europe/Madrid",
  ogImage: undefined,
  googleVerification: undefined,
} satisfies SiteConfig as SiteConfig;

export const POSTS = {
  perPage: 5,
  perIndex: 4,
} satisfies PostsConfig;

export const FEATURES = {
  search: true,
  archives: true,
  dynamicOgImage: true,
  editPost: {
    enabled: false,
    url: "https://github.com/usuario/blog/edit/main/",
  },
  backButton: true,
  toc: true,
  themeToggle: true,
} satisfies FeaturesConfig;

export const SOCIALS: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/usuario" },
  { name: "Mastodon", url: "https://mastodon.social/@usuario" },
];

export const SHARE_LINKS: ShareLink[] = [
  { name: "Correo", url: "mailto:?subject={title}&body={url}" },
  {
    name: "Bluesky",
    url: "https://bsky.app/intent/compose?text={title}%20{url}",
  },
  {
    name: "Mastodon",
    url: "https://mastodonshare.com/?text={title}&url={url}",
  },
];
