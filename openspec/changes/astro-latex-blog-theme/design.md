# Design

## Context

Directorio vacío salvo `openspec/`. Entorno: Node 26, Astro 7.5.1 en npm. Requisitos en `specs/` (ver proposal.md para la motivación). El sitio es estático, sin backend. Parte de las funcionalidades se inspiran en AstroPaper (Astro ^7.4, Pagefind, Satori), reimplementadas sin Tailwind.

## Goals / Non-Goals

**Goals:**
- Proyecto Astro que se pueda clonar como template y personalizar desde un solo fichero de configuración.
- JavaScript de cliente mínimo y opcional: modo oscuro (inline, < 1 KB), botón copiar, botón volver y la interfaz de Pagefind solo en `/search/`. Todo el contenido se lee sin JS.
- CSS propio y legible, sin framework CSS, para que el aspecto LaTeX sea fácil de ajustar.

**Non-Goals:**
- Paquete npm / integración de Astro instalable (puede venir después).
- Sitio multilingüe con rutas por idioma: solo un idioma por sitio.
- Comentarios, referencias cruzadas `\ref` entre entornos, bibliografía BibTeX, *callouts* tipo GitHub.
- Publicación programada automática: los posts programados aparecen en la siguiente build; programar builds periódicas (cron del hosting) queda a cargo del usuario y se documenta.

## Decisions

**Scaffold con `create astro` (plantilla minimal, TS strict).** Da la estructura estándar y la versión actual de Astro. Alternativa: escribir `package.json` a mano; descartado porque la plantilla oficial sigue las convenciones vigentes.

**Configuración en `src/config.ts`.** Exporta `SITE` (`url`, `title`, `author`, `description`, `locale: 'es' | 'en'`, `timezone`, `ogImage`, `googleVerification?`), `POSTS` (`perPage`, `perIndex`), `FEATURES` (`search`, `archives`, `dynamicOgImage`, `editPost: { enabled, url }`, `backButton`, `toc`, `themeToggle`), `SOCIALS[]` y `SHARE_LINKS[]`. Todo tipado con `satisfies`. `astro.config.mjs` importa `SITE.url` para `site`. Las rutas opcionales (`/archives/`, `/search/`, PNG OG) devuelven `[]` en `getStaticPaths` o no se generan cuando su flag está apagado; el sitemap filtra esas URLs con `filter`.

**Content Layer con `glob()` en `src/content.config.ts`.** Patrón `**/[^_]*.{md,mdx}` (subcarpetas sí, `_` no); el `id` incluye la ruta, que se usa como slug. Esquema `posts`: `title`, `description?`, `pubDate`, `updatedDate?`, `author = SITE.author`, `tags: string[] = []`, `featured?`, `draft = false`, `hideToc?`, `hideEditPost?`, `ogImage?` (ruta de `public/` o URL absoluta, probadas antes que `image()`, que fallaría con ellas; o imagen local), `canonicalURL?`, `timezone?`. `pages`: `title`, `description?`, `order?`, `ogImage?`, `canonicalURL?`. Zod da los errores por fichero y campo.

**Fechas del frontmatter: `frontmatterDateToInstant()` en `src/lib/dates.ts`.** El parser YAML convierte en `Date` (UTC) las fechas completas pero deja como texto las que no tienen segundos (`2026-08-03T18:30`); ambas se interpretan como hora de reloj en la zona del post o del sitio, y un texto con desfase explícito se respeta. Limitación: un desfase sin comillas lo convierte YAML antes del esquema y no se puede distinguir; se documenta usar `timezone`.

**Publicación: `isPublished(post)` en `src/lib/posts.ts`.** `import.meta.env.DEV || (!draft && pubDate <= now)`, interpretando `pubDate` sin zona con la zona del post o del sitio. Sobre ella: `getPublishedPosts()` (orden desc), `getFeatured()`, `getRecent(n)`, `getAllTags()`, `groupByYearMonth()`. Fechas y zonas con `Intl.DateTimeFormat` (`timeZone`) y un pequeño cálculo de desfase, sin dayjs, para no añadir dependencias.

**Paginación con `paginate()` de Astro.** `src/pages/posts/[...page].astro` y `src/pages/tags/[tag]/[...page].astro` con `pageSize: POSTS.perPage`. Componente `Pagination.astro` con "Página n de m". Conflicto de rutas: los posts viven en `posts/[...slug].astro`. Para evitar ambigüedad con los números de página, las páginas de la lista se generan en `posts/[...page]` solo para números y los posts nunca pueden tener slug numérico (validación en el esquema con `refine` sobre el id). Alternativa: mover la lista a `/blog/`; descartada para conservar `/posts/2/` como en la spec.

**Búsqueda con Pagefind.** Script `build`: `astro check && astro build && node scripts/search-index.ts`; el script lanza `pagefind --site dist` solo si `FEATURES.search` está activo, para que con la búsqueda apagada no se genere índice. El layout de post marca el cuerpo con `data-pagefind-body`, así que solo se indexan posts (los borradores y programados no llegan a `dist`). `/search/` carga `@pagefind/default-ui` y sincroniza `?q=` con la URL; el CSS sobrescribe las variables `--pagefind-ui-*` con las del tema. En `dev` el índice no existe: la página muestra un aviso (se puede probar con `npm run build && npm run preview`). Alternativa: índice JSON propio + Fuse.js; descartado porque Pagefind escala mejor y resalta fragmentos.

**Imágenes OG con Satori + Sharp.** Endpoint `src/pages/og/[...slug].png.ts` (estático) que renderiza una plantilla `\maketitle` (objeto JSX-like sin React) a SVG con Satori y a PNG con Sharp. Satori no lee WOFF2, así que se guardan las OTF de Latin Modern en `src/assets/fonts/` (no servidas) y se leen con `fs`. También se genera `og/default.png` para páginas sin imagen si no se aporta `public/og-default.png`. Alternativa: plantilla HTML + Playwright; descartada por pesada.

**SEO.** `Base.astro` recibe `title`, `description`, `canonicalURL`, `ogImage`, `author`, fechas y tipo; emite metadatos OG/Twitter, `rel=canonical`, `google-site-verification` condicional y JSON-LD `BlogPosting` en posts. Enlaces de compartir como plantillas de URL en `SHARE_LINKS` (`https://bsky.app/intent/compose?text={title}%20{url}`, `mailto:`…), sin scripts. Perfiles en `Footer.astro` con `rel="me"`; iconos SVG monocromos inline opcionales.

**Matemáticas: `remark-math` + `rehype-katex` en build, con `throwOnError: false`.** Astro 7 usa Sätteri como procesador Markdown por defecto; los plugins remark/rehype se registran con `markdown.processor: unified({...})` de `@astrojs/markdown-remark` (las opciones `markdown.remarkPlugins`/`rehypePlugins` están obsoletas). Salida HTML+MathML estática; la CSS de KaTeX se importa desde el paquete `katex` en el layout base, fijado a la misma versión que usa `rehype-katex` (si no coinciden, subíndices y superíndices se descolocan). Los comandos desconocidos se pintan con un `errorColor` propio que el CSS adapta a cada modo. Alternativa MathJax: más pesado. KaTeX ya usa fuentes Computer Modern, coherentes con Latin Modern.

**Entornos de teorema como componentes Astro + contadores CSS.** `Theorem.astro` con prop `kind` (`theorem|lemma|corollary|proposition|definition|remark|example`) y `title?`; atajos re-exportados desde `src/components/mdx/index.ts` y pasados a `<Content components={...} />`. Numeración con `counter-reset: thm` en `article` y `counter-increment: thm` en cada entorno (contador compartido y por post, sin estado en JS). `Proof.astro` añade ∎ con `float: right` en el último párrafo.

**Código: Shiki dual con temas propios `latex-light`/`latex-dark` (`src/lib/shiki-themes.ts`) + `@shikijs/transformers`.** Los temas `min-light`/`min-dark` no alcanzaban contraste AA (comentarios a 1,6:1); los propios imitan el paquete `listings` (palabras clave en negrita, comentarios en cursiva, pocos colores) y dan ≥ 4,5:1 sobre el fondo del código y las líneas resaltadas o de diff. `transformerMetaHighlight` (`{2}`), `transformerNotationDiff` (`[!code ++]`), `transformerNotationHighlight`, y un transformer propio para `title="..."` que añade un rótulo. Botón copiar: script pequeño en el layout de post que inserta un `<button>` en cada `pre` y usa `navigator.clipboard`; sin JS no existe.

**Estilos en `src/styles/latex.css` con variables CSS.** `--paper`, `--ink`, `--link`, `--rule`, `--measure: 38em`. Sangría con `p + p { text-indent: 1.5em }`, secciones con contadores en `.prose h2/h3/h4`, tablas booktabs, enlace "saltar al contenido" visualmente oculto hasta `:focus`, `:focus-visible` con contorno de 2px.

**Fuentes: Latin Modern en WOFF2 en `public/fonts/` con `@font-face` y `font-display: swap`.** Convertidas desde las OTF oficiales de GUST (las mismas que usa Satori), precargando regular e itálica. Licencia en `public/fonts/LICENSE`.

**Modo oscuro.** Script inline en `<head>` que lee `localStorage.theme` o `prefers-color-scheme` y pone `data-theme` en `<html>` antes del primer pintado. CSS: `:root[data-theme=dark]` más `@media (prefers-color-scheme: dark) { :root:not([data-theme]) {…} }` para el caso sin JS. El botón tiene `hidden` por defecto y el script lo muestra; con `themeToggle: false` no se renderiza y no se lee `localStorage`.

**TOC.** `render(post)` devuelve `headings`; `TOC.astro` filtra profundidades 2–4, se omite con `hideToc`, flag apagado o menos de dos secciones, y calcula la numeración coherente con los contadores CSS. Puntos guía con flexbox y un relleno punteado.

**Navegación.** "Volver": enlace a `/posts/` mejorado con JS a `history.back()` si `document.referrer` es del mismo origen. "Volver arriba": ancla `#top`, sin JS.

**Herramientas.** ESLint flat config (`eslint.config.js`, `defineConfig` de `eslint/config`) con `eslint-plugin-astro` y `typescript-eslint`; Prettier con `prettier-plugin-astro`, excluyendo los `.mdx` porque reflowa las fórmulas y las rompe. Scripts `lint`, `format`, `format:check` y `test` (`node --test`). Los comentarios del código y los nombres de los tests van en inglés.

**Integraciones.** `@astrojs/mdx`, `@astrojs/sitemap` (excluye `/search/`), `@astrojs/rss` (endpoint `src/pages/rss.xml.ts`). `/archives` y `/search` viven en `src/optional-pages/` y una integración propia las inyecta con `injectRoute` solo si su flag está activo, así que apagadas no existen ni llegan al sitemap.

## Risks / Trade-offs

- [Astro 7 puede haber cambiado APIs respecto a lo conocido (content layer, `render`, `paginate`, opciones de Shiki)] → consultar la documentación de Astro 7 y AstroPaper como referencia de uso actual; verificar con `astro check` y build.
- [Conflicto de rutas entre `/posts/2/` y posts] → slugs numéricos prohibidos por el esquema; error claro en build.
- [Pagefind no funciona en `astro dev`] → aviso en la página en desarrollo; documentarlo.
- [Satori soporta un subconjunto de CSS y necesita OTF/TTF] → plantilla sencilla con flexbox; fuentes OTF guardadas aparte.
- [Obtención y conversión de Latin Modern] → convertir las OTF oficiales con `fonttools`/`woff2_compress` y versionarlas; origen registrado en `LICENSE`.
- [Posts programados dependen de la hora de la build] → documentar el uso de builds programadas en el hosting.
- [Contadores CSS dependen del orden del DOM] → documentarlo; el caso habitual funciona.
- [`text-align: justify` en móviles estrechos crea ríos] → desactivar el justificado bajo ~30em.
- [KaTeX en modo oscuro] → KaTeX hereda `color`, basta con que `--ink` cambie.

## Migration Plan

No aplica: proyecto nuevo. Despliegue estático en cualquier hosting (`npm run build` → `dist/`).
