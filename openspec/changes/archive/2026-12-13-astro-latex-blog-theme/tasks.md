# Tasks

## 1. Scaffold, dependencias y herramientas

- [x] 1.1 Crear el proyecto Astro 7 en el directorio actual (plantilla minimal, TypeScript strict, sin git) conservando `openspec/` y `.claude/`; verificar que `npm run build` termina sin errores
- [x] 1.2 Instalar `@astrojs/mdx`, `@astrojs/sitemap`, `@astrojs/rss`, `remark-math`, `rehype-katex`, `katex`, `pagefind`, `@pagefind/default-ui`, `satori`, `sharp`, `@shikijs/transformers` y de desarrollo `@astrojs/check`, `eslint`, `eslint-plugin-astro`, `typescript-eslint`, `prettier`, `prettier-plugin-astro`; verificar que `npm ls` no muestra dependencias rotas
- [x] 1.3 Configurar ESLint (flat config) y Prettier con scripts `lint`, `format` y `format:check`; verificar que `npm run lint` y `npm run format:check` pasan sobre el scaffold
- [x] 1.4 Configurar `astro.config.mjs` con MDX, sitemap, remark-math/rehype-katex (`throwOnError: false`) y Shiki dual `min-light`/`min-dark`; verificar que `npm run build` sigue pasando

## 2. Configuración e i18n

- [x] 2.1 Crear `src/config.ts` con `SITE`, `POSTS`, `FEATURES`, `SOCIALS` y `SHARE_LINKS` tipados y usar `SITE.url` como `site` en `astro.config.mjs`; verificar con `npx astro check` que un tipo incorrecto en `POSTS.perPage` da error
- [x] 2.2 Crear `src/i18n.ts` con catálogos `es`/`en` tipados (incluidos rótulos de paginación, búsqueda, archivo, compartir, volver, copiar) y helpers `t()` y `formatDate(date, timezone)`; verificar con `npx astro check` que borrar una clave de `en` produce error de tipos
- [x] 2.3 Documentar en el README la configuración, los interruptores y cómo cambiar o añadir idioma; verificar que con `locale: 'en'` la build muestra los rótulos en inglés y `<html lang="en">`

## 3. Colecciones de contenido y publicación

- [x] 3.1 Definir colecciones `posts` y `pages` en `src/content.config.ts` con patrón `**/[^_]*.{md,mdx}` y los esquemas del diseño (incluido el rechazo de slugs numéricos); verificar que un post sin `title` o con slug `3` hace fallar la build indicando fichero y campo
- [x] 3.2 Crear `src/lib/posts.ts` con `isPublished()` (borradores, fecha futura y zona horaria), `getPublishedPosts()`, `getFeatured()`, `getRecent()`, `getAllTags()` y `groupByYearMonth()`; añadir tests unitarios con `node --test` sobre fechas, zonas y agrupación y verificar que pasan
- [x] 3.3 Añadir contenido de ejemplo: bienvenida (destacado), post de matemáticas con teoremas, post con tabla/código/notas, post en subcarpeta `2026/`, un borrador, un post programado, un fichero `_notas.md` y `pages/about.md`; verificar que la build genera solo las rutas publicadas

## 4. Fuentes y estilos LaTeX

- [x] 4.1 Añadir Latin Modern Roman (regular, italic, bold, bold italic, caps) y Mono en WOFF2 a `public/fonts/` con `LICENSE` (GUST), y las OTF correspondientes en `src/assets/fonts/` para Satori; declarar `@font-face`; verificar en la pestaña de red del navegador que todas las fuentes vienen del mismo origen
- [x] 4.2 Escribir `src/styles/latex.css`: variables de color, medida, justificado con guiones, sangría, encabezados numerados, booktabs, citas, listas, notas al pie, "saltar al contenido", `:focus-visible` y justificado desactivado en pantallas estrechas; verificar visualmente en el post con tabla/código/notas y navegando con Tab
- [x] 4.3 Crear `Base.astro` (head, CSS de KaTeX, `lang`, enlace "saltar al contenido"), `Header.astro` (versalitas + navegación con páginas ordenadas por `order` y enlaces a archivo/búsqueda según flags) y `Footer.astro` (perfiles sociales con `rel="me"`); verificar que la navegación muestra "Acerca de" y los enlaces desaparecen al apagar sus flags
- [x] 4.4 Crear `TexLogo.astro` (TeX/LaTeX con texto accesible); verificar que se ve en un post MDX y que el árbol de accesibilidad lee "LaTeX"

## 5. Rutas, layouts y listados

- [x] 5.1 Crear `Post.astro` con cabecera `\maketitle` (autor por post), resumen, fecha de actualización en su zona horaria, etiquetas, marca de borrador, "Volver", "Volver arriba", enlace "Ver fuente" según flag/`hideEditPost` y enlaces de compartir; y `TOC.astro` según flag, `hideToc` y número de secciones; verificar cada caso en los posts de ejemplo
- [x] 5.2 Crear `posts/[...slug].astro` (incluidas subcarpetas), `[...slug].astro` para páginas y `404.astro`; verificar `/posts/2026/<post>/` y que una ruta inexistente muestra la 404 en `npm run preview`
- [x] 5.3 Crear `index.astro` con "Destacados" y "Recientes" (`POSTS.perIndex`) y enlace a `/posts/`; `posts/[...page].astro` y `tags/[tag]/[...page].astro` con `paginate()` y `Pagination.astro` ("Página n de m"); verificar con `perPage` pequeño que existen `/posts/2/` y los enlaces anterior/siguiente
- [x] 5.4 Crear `tags/index.astro` y `archives.astro` (agrupado por año y mes, solo si el flag está activo); verificar recuentos, orden y que con `archives: false` no existe `/archives/`
- [x] 5.5 Crear `rss.xml.ts` y configurar el `filter` del sitemap según flags; verificar que `dist/rss.xml` es RSS 2.0 válido con URLs absolutas y que ni RSS ni sitemap incluyen borradores, programados ni rutas desactivadas

## 6. SEO y compartir

- [x] 6.1 Implementar en `Base.astro` metadatos OG/Twitter, `rel=canonical` (con `canonicalURL`), `google-site-verification` condicional y JSON-LD `BlogPosting` en posts; verificar el HTML generado de un post y validar el JSON-LD con una herramienta de datos estructurados
- [x] 6.2 Crear el endpoint `og/[...slug].png.ts` con Satori + Sharp y la plantilla `\maketitle`, más la imagen por defecto; respetar `ogImage` y el flag `dynamicOgImage`; verificar que `dist/og/` contiene PNG de 1200×630 legibles y que `og:image` apunta a la imagen correcta en cada caso
- [x] 6.3 Documentar en el README el frontmatter de SEO, `SOCIALS` y `SHARE_LINKS`; verificar que los enlaces de compartir del post de ejemplo contienen la URL codificada y que la página no hace peticiones a terceros

## 7. Búsqueda

- [x] 7.1 Añadir `pagefind --site dist` al script `build` (tras `astro check && astro build`) y marcar el cuerpo del post con `data-pagefind-body`; verificar que `dist/pagefind/` existe y no indexa borradores ni listados
- [x] 7.2 Crear `search.astro` con `@pagefind/default-ui`, sincronización de `?q=`, estilos del tema y aviso en desarrollo, solo si el flag está activo; verificar en `npm run preview` una búsqueda con resultados, otra sin resultados, `/search/?q=teorema` y el modo oscuro

## 8. Matemáticas y entornos de teorema

- [x] 8.1 Comprobar fórmulas en línea, en bloque y una errónea en el post de matemáticas; verificar que la build no falla y que la errónea se muestra marcada
- [x] 8.2 Crear `Theorem.astro` (+ atajos) con contador CSS compartido por post, título opcional y cursiva/redonda según tipo, y `Proof.astro` con ∎; registrarlos en `<Content components>`; verificar la secuencia "Definición 1, Teorema 2, Lema 3" y el ∎ a la derecha
- [x] 8.3 Documentar en el README la sintaxis matemática y los entornos MDX; verificar que el ejemplo del README compila copiado a un post

## 9. Bloques de código

- [x] 9.1 Configurar los transformers de Shiki (meta highlight, notación diff/highlight) y un transformer de `title="..."`; verificar en el post de ejemplo el rótulo, la línea resaltada y el diff en ambos modos
- [x] 9.2 Añadir el botón "Copiar" accesible con script mínimo, oculto sin JS; verificar que copia el contenido, anuncia "Copiado" y no aparece con JS desactivado

## 10. Modo oscuro

- [x] 10.1 Añadir script inline anti-parpadeo, variables CSS oscuras (con fallback `prefers-color-scheme` sin JS) y `ThemeToggle.astro` según el flag `themeToggle`; verificar que la elección persiste, no hay destello y con el flag apagado se sigue al sistema sin selector
- [x] 10.2 Verificar contraste AA en ambos modos para texto, enlaces, código, tablas, fórmulas, búsqueda e imágenes de la interfaz (Lighthouse o inspector de contraste) y ajustar colores si hace falta

## 11. Integración final

- [x] 11.1 Completar el README (instalación, estructura, frontmatter, personalización, despliegue y builds programadas para posts con fecha futura); verificar que los comandos documentados funcionan tal cual
- [x] 11.2 Ejecutar `npm run lint`, `npm run format:check` y `npm run build` sin errores, y recorrer en `npm run preview` portada, listados paginados, posts, página, etiquetas, archivo, búsqueda, RSS, sitemap, imágenes OG, 404 y ambos modos
- [x] 11.3 Construir con todos los interruptores apagados y verificar que no quedan rutas, enlaces ni recursos de las funcionalidades desactivadas
