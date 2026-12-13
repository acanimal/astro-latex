import { SITE, type Locale } from "./config.ts";
import { formatDateInZone } from "./lib/dates.ts";

/**
 * UI string catalog. To add a language, add its key to `Locale` in
 * `config.ts` and an entry here: type checking fails if any key is missing.
 */
const es = {
  "nav.label": "Navegación principal",
  "nav.posts": "Posts",
  "nav.books": "Libros",
  "nav.tags": "Etiquetas",
  "nav.archives": "Archivo",
  "nav.search": "Buscar",
  "nav.skip": "Saltar al contenido",
  "home.featured": "Destacados",
  "home.recent": "Recientes",
  "home.allPosts": "Todos los posts",
  "posts.title": "Posts",
  "books.title": "Libros",
  "books.chapters": "{n} capítulos",
  "book.toBook": "Volver al libro",
  "book.prev": "Anterior",
  "book.next": "Siguiente",
  "post.abstract": "Resumen",
  "post.contents": "Índice",
  "post.updated": "Actualizado el",
  "post.draft": "Borrador",
  "post.tags": "Etiquetas",
  "post.back": "Volver",
  "post.top": "Volver arriba",
  "post.source": "Ver fuente",
  "post.share": "Compartir",
  "post.footnotes": "Notas",
  "post.footnoteBack": "Volver a la referencia",
  "pagination.page": "Página {n} de {m}",
  "pagination.prev": "Anterior",
  "pagination.next": "Siguiente",
  "pagination.label": "Paginación",
  "tags.title": "Etiquetas",
  "tags.tagged": "Posts con la etiqueta «{tag}»",
  "archives.title": "Archivo",
  "search.title": "Buscar",
  "search.placeholder": "Buscar en los posts",
  "search.zero": "No hay resultados para «[SEARCH_TERM]».",
  "search.one": "[COUNT] resultado para «[SEARCH_TERM]»",
  "search.many": "[COUNT] resultados para «[SEARCH_TERM]»",
  "search.devNotice":
    "El índice de búsqueda se genera al compilar. Ejecuta «npm run build && npm run preview» para probar la búsqueda.",
  "search.noscript": "La búsqueda necesita JavaScript.",
  "search.searching": "Buscando «[SEARCH_TERM]»…",
  "search.clear": "Borrar",
  "search.loadMore": "Cargar más resultados",
  "search.label": "Buscar en este sitio",
  "search.altSearch":
    "No hay resultados para «[SEARCH_TERM]». Se muestran resultados para «[DIFFERENT_TERM]».",
  "search.suggestion":
    "No hay resultados para «[SEARCH_TERM]». Prueba con otra búsqueda.",
  "code.copy": "Copiar",
  "code.copied": "Copiado",
  "code.copyFailed": "Error al copiar",
  "theme.label": "Tema: {current}. Cambiar a {next}",
  "theme.auto": "automático",
  "theme.default": "por defecto",
  "theme.defaultNamed": "por defecto ({theme})",
  "theme.light": "claro",
  "theme.sepia": "sepia",
  "theme.dark": "oscuro",
  "notFound.title": "Página no encontrada",
  "notFound.body": "La página que buscas no existe o ha cambiado de lugar.",
  "notFound.home": "Volver a la portada",
  "footer.typeset": "Compuesto con Astro en Latin Modern.",
  "footer.socials": "Perfiles",
  "env.theorem": "Teorema",
  "env.lemma": "Lema",
  "env.corollary": "Corolario",
  "env.proposition": "Proposición",
  "env.definition": "Definición",
  "env.remark": "Observación",
  "env.example": "Ejemplo",
  "env.proof": "Demostración",
  "doc.chapter": "Capítulo",
  "doc.appendix": "Apéndice",
  "letter.opening": "Estimado lector:",
  "letter.closing": "Atentamente,",
} as const;

export type UIKey = keyof typeof es;

const ui = {
  es,
  en: {
    "nav.label": "Main navigation",
    "nav.posts": "Posts",
    "nav.books": "Books",
    "nav.tags": "Tags",
    "nav.archives": "Archives",
    "nav.search": "Search",
    "nav.skip": "Skip to content",
    "home.featured": "Featured",
    "home.recent": "Recent",
    "home.allPosts": "All posts",
    "posts.title": "Posts",
    "books.title": "Books",
    "books.chapters": "{n} chapters",
    "book.toBook": "Back to the book",
    "book.prev": "Previous",
    "book.next": "Next",
    "post.abstract": "Abstract",
    "post.contents": "Contents",
    "post.updated": "Updated on",
    "post.draft": "Draft",
    "post.tags": "Tags",
    "post.back": "Back",
    "post.top": "Back to top",
    "post.source": "View source",
    "post.share": "Share",
    "post.footnotes": "Notes",
    "post.footnoteBack": "Back to reference",
    "pagination.page": "Page {n} of {m}",
    "pagination.prev": "Previous",
    "pagination.next": "Next",
    "pagination.label": "Pagination",
    "tags.title": "Tags",
    "tags.tagged": "Posts tagged “{tag}”",
    "archives.title": "Archives",
    "search.title": "Search",
    "search.placeholder": "Search posts",
    "search.zero": "No results for “[SEARCH_TERM]”.",
    "search.one": "[COUNT] result for “[SEARCH_TERM]”",
    "search.many": "[COUNT] results for “[SEARCH_TERM]”",
    "search.devNotice":
      "The search index is generated at build time. Run “npm run build && npm run preview” to try search.",
    "search.noscript": "Search requires JavaScript.",
    "search.searching": "Searching for “[SEARCH_TERM]”…",
    "search.clear": "Clear",
    "search.loadMore": "Load more results",
    "search.label": "Search this site",
    "search.altSearch":
      "No results for “[SEARCH_TERM]”. Showing results for “[DIFFERENT_TERM]” instead.",
    "search.suggestion": "No results for “[SEARCH_TERM]”. Try another search.",
    "code.copy": "Copy",
    "code.copied": "Copied",
    "code.copyFailed": "Copy failed",
    "theme.label": "Theme: {current}. Switch to {next}",
    "theme.auto": "auto",
    "theme.default": "default",
    "theme.defaultNamed": "default ({theme})",
    "theme.light": "light",
    "theme.sepia": "sepia",
    "theme.dark": "dark",
    "notFound.title": "Page not found",
    "notFound.body":
      "The page you are looking for does not exist or has moved.",
    "notFound.home": "Back to the home page",
    "footer.typeset": "Typeset with Astro in Latin Modern.",
    "footer.socials": "Profiles",
    "env.theorem": "Theorem",
    "env.lemma": "Lemma",
    "env.corollary": "Corollary",
    "env.proposition": "Proposition",
    "env.definition": "Definition",
    "env.remark": "Remark",
    "env.example": "Example",
    "env.proof": "Proof",
    "doc.chapter": "Chapter",
    "doc.appendix": "Appendix",
    "letter.opening": "Dear reader,",
    "letter.closing": "Yours sincerely,",
  },
} satisfies Record<Locale, Record<UIKey, string>>;

/** Returns the UI string for the given key, with `{var}` placeholders replaced. */
export function t(
  key: UIKey,
  vars: Record<string, string | number> = {},
): string {
  const text: string = ui[SITE.locale][key];
  return text.replace(/\{(\w+)\}/g, (_, name: string) =>
    String(vars[name] ?? `{${name}}`),
  );
}

/** Long date in the site language, e.g. "12 de diciembre de 2026". */
export function formatDate(
  date: Date,
  timezone: string = SITE.timezone,
): string {
  return formatDateInZone(date, SITE.locale, timezone);
}

/** Month name in the site language. */
export function formatMonth(
  date: Date,
  timezone: string = SITE.timezone,
): string {
  return new Intl.DateTimeFormat(SITE.locale, {
    month: "long",
    timeZone: timezone,
  }).format(date);
}
