# Design

## Context

Motivación y alcance: ver `proposal.md`. Requisitos: ver `specs/book-publishing/spec.md` y los deltas.

Este cambio se construye sobre `add-document-classes`, que debe estar implementado antes:

- Reutiliza `src/components/Document.astro`, la variable `--chapter-label`, el rótulo i18n `doc.chapter` y la lógica de impresión `twocolumn`.
- El delta de `math-and-theorems` reescribe el requisito tal como lo deja ese cambio. Si se archivara este antes, el texto seguiría siendo correcto, pero conviene respetar el orden.

Estado actual relevante:

- Las colecciones se definen con el loader `glob` y un `generateId` común que convierte la ruta en un id en kebab-case (`src/content.config.ts`). `isPublished()` (`src/lib/posts.ts`) trabaja sobre la interfaz mínima `PostLike` (`draft`, `pubDate`).
- Las rutas opcionales (`/archives`, `/search`) se inyectan en `astro.config.mjs` según `FEATURES`. Eso se decide en tiempo de configuración, sin ver el contenido.
- `rss.xml.ts`, `og/[...slug].png.ts`, `Header.astro` y el JSON-LD `BlogPosting` (`Base.astro`) solo conocen posts y páginas. `OgOptions` admite `title`, `author`, `date` y `abstract`.
- Pagefind indexa solo los elementos con `data-pagefind-body`.

## Goals / Non-Goals

**Goals:**
- Toda la lógica de libros (orden, numeración, publicación, vecinos, validaciones entre ficheros) en funciones puras de `src/lib/books.ts`, testeables sin Astro.
- Que sin libros el sitio construido sea idéntico al actual: sin rutas, sin enlace en la navegación y sin entradas en el feed.
- Numerar capítulos, secciones y teoremas sin JavaScript en cliente.

**Non-Goals:**
- Índice local en cada capítulo: el índice general del libro cumple esa función.
- Zona horaria a nivel de libro: cada capítulo usa la suya o la del sitio, como los posts.
- Etiquetas en libros o capítulos.

## Decisions

### 1. Dos colecciones: `books` y `chapters`

- `books`: `glob({ pattern: "*/index.{md,mdx}", base: "./src/content/books" })`, con id igual al nombre de la carpeta. Esquema: `title`, `subtitle?`, `author` (por defecto `SITE.author`), `description?`, `ogImage?`, `classoptions` (solo `twocolumn`, con el enum de `add-document-classes`).
- `chapters`: `glob({ pattern: ["*/[^_]*.{md,mdx}", "!*/index.{md,mdx}"], … })`. El id conserva el nombre completo de fichero (`numeros/01-primos`) para que sea único y para que el orden sea el del nombre. Esquema: el de un post menos `tags`, `featured` y `documentclass`, más `matter` (`front` | `main` | `appendix`, por defecto `main`) y `slug?`. La misma transformación de fechas y zona horaria que los posts.
- El slug público se calcula en `books.ts`: `slug` del frontmatter, o el nombre sin el prefijo `^\d+[-_]`.
- *Por qué dos colecciones*: un esquema Zod no puede variar según el nombre de fichero, y portada y capítulos tienen campos distintos.
- *Alternativa descartada*: una sola colección con un discriminante `type`. Obliga a declararlo en cada fichero y complica las validaciones.

### 2. Validaciones entre ficheros en `books.ts`

Zod valida cada fichero por separado. Lo que cruza ficheros lo comprueba `validateBooks(books, chapters)`, que lanza un `Error` con mensaje en inglés:

- Capítulos cuya carpeta no tiene `index`.
- Slugs duplicados dentro de un libro (nombra los dos ficheros).

Se llama desde el helper de carga (`getBooks()` en `src/lib/content.ts`) que usan todas las rutas, así que cualquier build con contenido inválido falla.

### 3. Numeración estable y orden de lectura

`bookStructure(chapters)` devuelve los capítulos en orden de lectura (front → main → appendix, y por id dentro de cada grupo). A cada uno le asigna `label`: `null` en front, `"1"`, `"2"`… en main y `"A"`, `"B"`… en appendix. Se calcula sobre **todos** los capítulos y solo después se filtran los publicados con `isPublished()`. Así un número no cambia cuando se publica un capítulo anterior.

Más de 26 apéndices: se rechaza en la validación. Es un límite razonable y evita decidir cómo seguir después de "Z".

### 4. Numeración CSS sembrada desde el layout

Dentro de un capítulo, el título del capítulo es el `h1` de la página, así que los `##` son secciones N.1. El layout pone en `<article data-class="book" data-matter="main">` la variable `--chapter-num: "2"` (string CSS escapado con `JSON.stringify`, válido también para "A"):

```css
[data-class="book"] .numbered h2::before { content: var(--chapter-num) "." counter(sec); }
[data-class="book"] .numbered h3::before { content: var(--chapter-num) "." counter(sec) "." counter(subsec); }
[data-class="book"] .numbered h4::before { content: none; }           /* secnumdepth = 2 */
[data-class="book"] .thm-num::before    { content: var(--chapter-num) "." counter(thm); }
[data-matter="front"] .numbered :is(h2, h3)::before { content: none; }
[data-matter="front"] .thm-num::before  { content: counter(thm); }
```

- *Alternativa descartada*: `counter-set` con un número entero. No sirve para letras de apéndice sin otro contador con `upper-alpha`. Un string es más simple y vale para los dos casos.
- La cabecera del capítulo reutiliza el estilo de capítulo de `report` ("Capítulo N" encima y el título en `\huge`). Para apéndices, el layout cambia `--chapter-label` a `t("doc.appendix")`.

### 5. Rutas condicionadas al contenido

- `src/pages/books/[...index].astro`: `getStaticPaths` devuelve `[{ params: { index: undefined } }]` solo si hay libros publicados, y `[]` si no. Así `/books/` no existe sin libros, cosa que no se puede decidir en `astro.config.mjs` porque allí no se ve el contenido.
- `src/pages/books/[book]/index.astro`: la portada. Usa el `maketitle` de `Document.astro` (título, subtítulo y autor, sin fecha), el resumen, el cuerpo renderizado de `index.md` y un nuevo `BookToc.astro`.
- `src/pages/books/[book]/[chapter].astro`: el capítulo, con `Document.astro` en modo `book`. El enlace "Volver" apunta a la portada del libro. Debajo van la navegación anterior/siguiente (`ChapterNav.astro`) y el pie común de los posts (compartir, ver fuente, volver arriba), extraído a un componente si `add-document-classes` no lo hizo ya.

### 6. Índice general con los encabezados de cada capítulo

`BookToc.astro` recibe los capítulos publicados con su `label` y los `headings` de cada uno (obtenidos con `render(chapter)` en `getStaticPaths` de la portada). Reutiliza las clases CSS de `.toc`: los capítulos como `depth-2` (en negrita y sin puntos guía), y sus `##` como `depth-3` con número `N.k` y puntos guía. Los capítulos front van sin número.

### 7. Integración con el resto del sitio

- **Cabecera**: `Header.astro` añade "Libros" (`nav.books`) después de "Posts" si `getPublishedBooks()` no está vacío.
- **RSS**: `rss.xml.ts` concatena los posts y los capítulos publicados (título `"<libro>: <capítulo>"`, enlace `/books/<libro>/<slug>/`) y ordena por fecha descendente.
- **Imágenes OG**: se añaden rutas `books/<libro>` y `books/<libro>/<slug>`. `OgOptions` gana un campo opcional `book` que se pinta sobre el título como en un `\maketitle` con subtítulo. `seo.ts` gana un helper para la ruta OG de capítulos y portadas.
- **JSON-LD**: `Base.astro` acepta un objeto `jsonLd` opcional que sustituye al `BlogPosting` por defecto. Los capítulos pasan `Chapter` con `isPartOf: Book`, y la portada pasa `Book`.
- **Búsqueda**: el cuerpo del capítulo lleva `data-pagefind-body` y `data-pagefind-meta="title:<capítulo> · <libro>"`. La portada no lo lleva, así que queda fuera del índice.
- **Sitemap**: no cambia. La integración incluye las rutas generadas, y los capítulos no publicados no se generan en producción.
- **Portada del blog, `/posts/`, etiquetas y archivo**: siguen leyendo solo la colección `posts`, con una excepción opcional:
- **Recientes (opcional)**: con `POSTS.chaptersInRecent: true` (por defecto `false`), "Recientes" de la portada mezcla posts no destacados y capítulos publicados. `PostList` pasa a recibir elementos `{ href, title, date, timezone, draft, description? }` en vez de `Post[]`, y `getRecentItems(n)` en `content.ts` une los posts no destacados con los capítulos de `getPublishedBooks()` (título `"<libro>: <capítulo>"`), ordena por fecha y toma los `n` primeros. "Destacados", `/posts/`, etiquetas y archivo no cambian.

### 8. `twocolumn` heredado

La portada del libro declara `classoptions`. El layout del capítulo lo copia a `data-options` del `<article>`, y las reglas de impresión de `add-document-classes` se aplican sin cambios. El `h1` del capítulo y su rótulo quedan fuera de `.post-body`, así que ocupan todo el ancho.

### 9. i18n

Claves nuevas en `es` y `en`: `nav.books`, `books.title`, `books.chapters` ("{n} capítulos"), `doc.appendix`, `book.toBook` ("Volver al libro"), `book.prev`, `book.next`.

## Risks / Trade-offs

- [`render()` de todos los capítulos en la portada (para el índice) encarece la build en libros grandes] → Astro cachea el render dentro de una misma build. Si hiciera falta, se usaría `headings` desde los metadatos del glob loader.
- [Dos capítulos con el mismo prefijo de orden (`01-a.md`, `01-b.md`) se ordenan alfabéticamente, lo que puede no ser lo esperado] → Se documenta en el README que el prefijo define el orden.
- [Una sección con un teorema anterior al primer `##` de un capítulo] → Se rotula N.1 sin problema: el contador `thm` es por capítulo, no por sección.
- [Renombrar un fichero para reordenar cambia su número, y su URL si no define `slug`] → Se documenta: para URLs estables, definir `slug`.
- [Si alguien archiva `add-books` antes que `add-document-classes`, el delta de `math-and-theorems` adelanta texto del otro cambio] → Las tareas incluyen comprobar que `add-document-classes` está archivado antes de empezar.

## Migration Plan

No hace falta migrar: el contenido existente no cambia. Para deshacerlo basta revertir el cambio y borrar `src/content/books/`.
