# Tasks

## 1. Prerrequisito

- [x] 1.1 Comprobar que `add-document-classes` está implementado y archivado (`openspec list --json` sin ese cambio activo, y `Document.astro`, `doc.chapter` y las reglas `twocolumn` presentes en el código); verificar que `npm run build` pasa antes de empezar

## 2. Modelo de datos y lógica de libros

- [x] 2.1 Añadir las colecciones `books` y `chapters` a `src/content.config.ts` según el diseño (patrones glob, id con nombre completo de fichero, `matter`, `slug`, `classoptions` en libros, transformación de fechas compartida con posts); verificar que un capítulo sin `pubDate` o con `matter: middle` hace fallar la build indicando fichero y campo
- [x] 2.2 Crear `src/lib/books.ts` con `chapterSlug`, `bookStructure` (orden de lectura y rótulos 1..N / A..Z sobre todos los capítulos), `publishedStructure` (filtra con `isPublished`), `neighbors`, `lastPublished` y `validateBooks` (falta `index`, slugs duplicados, más de 26 apéndices), con mensajes en inglés; añadir `tests/books.test.ts` cubriendo orden front/main/appendix, numeración estable con un borrador intermedio, vecinos en los extremos, libro sin capítulos publicados y cada error de validación; verificar que `npm test` pasa
- [x] 2.3 Añadir a `src/lib/content.ts` `getBooks()` y `getPublishedBooks()` (con `validateBooks` y capítulos publicados en producción o todos en desarrollo); añadir las claves i18n del diseño en `es` y `en`; verificar con `npm run check`

## 3. Páginas de capítulo

- [x] 3.1 Extender `Document.astro` con el modo `book`: cabecera de capítulo ("Capítulo N" / "Apéndice X" o solo el título en front, más autor y fecha), `data-class="book"`, `data-matter`, `--chapter-num`, `--chapter-label` y `data-options` heredado del libro, sin resumen ni TOC; verificar con el libro de ejemplo que la cabecera se ve como un capítulo de `report`
- [x] 3.2 Añadir a `latex.css` la numeración de libro (`##`=N.1, `###`=N.1.1, `####` sin número, front sin número, teoremas N.k / k); verificar en el libro de ejemplo "2.1", "2.1.1", "Theorem 2.1", "A.1" y el prólogo sin números
- [x] 3.3 Crear `src/pages/books/[book]/[chapter].astro` con el enlace "Volver al libro", `ChapterNav.astro` (anterior/siguiente con rótulo y título) y el pie común de post (compartir, fuente, volver arriba); verificar que el primer capítulo no tiene "anterior", el último no tiene "siguiente" y el capítulo programado no genera página en `npm run build`

## 4. Portada del libro y lista de libros

- [x] 4.1 Crear `BookToc.astro` (capítulos `depth-2` con rótulo, secciones `depth-3` con N.k y puntos guía, front sin número) y `src/pages/books/[book]/index.astro` (maketitle con subtítulo, resumen, cuerpo de `index.md`, índice general); verificar que todas las entradas enlazan a anclas existentes
- [x] 4.2 Crear `src/pages/books/[...index].astro`, que genera `/books/` solo si hay libros publicados, con título, autor, descripción y "{n} capítulos" ordenados por último capítulo publicado; verificar que existe con el libro de ejemplo y que, moviendo temporalmente la carpeta del ejemplo fuera de `src/content/books/`, la build no genera `/books/`
- [x] 4.3 Añadir "Books"/"Libros" a `Header.astro` cuando hay libros publicados; verificar que aparece con el ejemplo y desaparece sin él

## 5. Integración: RSS, búsqueda, imágenes sociales y SEO

- [x] 5.1 Incluir los capítulos publicados en `rss.xml.ts` con título "<libro>: <capítulo>" y ordenar todo por fecha; verificar en `dist/rss.xml` que la entrada del capítulo publicado está y la del programado no
- [x] 5.2 Añadir `data-pagefind-body` y el título "<capítulo> · <libro>" a los capítulos, y dejar la portada fuera; verificar con `npm run build && npm run preview` que buscar una palabra del capítulo lo encuentra y que la portada no sale en los resultados
- [x] 5.3 Ampliar `OgOptions` con `book`, añadir las rutas OG de portada y capítulos en `og/[...slug].png.ts` y el helper en `seo.ts`; verificar que existen los PNG en `dist/og/books/…` con el título del libro visible
- [x] 5.4 Permitir que `Base.astro` reciba un `jsonLd` propio y pasar `Chapter` (con `isPartOf: Book`) desde los capítulos y `Book` desde la portada, más el título "<capítulo> · <libro>"; verificar el JSON-LD generado con un validador de datos estructurados y que los posts siguen emitiendo `BlogPosting`
- [x] 5.5 Añadir `POSTS.chaptersInRecent` (por defecto `false`) en `config.ts`, generalizar `PostList.astro` a elementos `{ href, title, date, timezone, draft, description? }` y crear `getRecentItems(n)` en `content.ts` para la portada; documentarlo en el README; verificar que con la opción desactivada la portada no cambia y que, activada, el capítulo publicado aparece en "Recientes" con el título "<libro>: <capítulo>" y el programado no

## 6. Contenido de ejemplo y documentación

- [x] 6.1 Añadir `src/content/books/a-short-book/` en inglés: `index.md` (subtítulo y descripción), `00-preface.md` (front), `01-…` y `02-…` (con secciones, teoremas y fórmulas; el segundo programado en el futuro) y `09-…` (appendix); verificar que la build publica la portada, el prólogo, el capítulo 1 y el apéndice, y no el capítulo 2
- [x] 6.2 Documentar en el README (en inglés) la estructura de carpetas, `matter`, el orden por prefijo, `slug` para URLs estables, la publicación por capítulo, la numeración estable, `twocolumn` en `index.md` y que los libros no aparecen en la portada ni en `/posts/`; verificar que el ejemplo del README coincide con `a-short-book`

## 7. Integración final

- [x] 7.1 Ejecutar `npm run lint`, `npm run format:check`, `npm test` y `npm run build`; verificar que todo pasa, que el sitemap incluye `/books/`, la portada y los capítulos publicados (y no el programado), y que la portada, `/posts/`, las etiquetas y el archivo no muestran capítulos
