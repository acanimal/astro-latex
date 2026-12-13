# Proposal

## Why

Algunos contenidos no caben en un post: un curso, unos apuntes largos o una serie que se publica por entregas. En LaTeX eso es un `\documentclass{book}`, con capítulos numerados, prólogo, apéndices y una numeración que continúa de un capítulo a otro. Este cambio añade libros como un tipo de contenido propio, con portada, índice general y navegación entre capítulos. Los capítulos se pueden publicar uno a uno.

Depende de `add-document-classes`: reutiliza su componente de documento compartido, el rótulo de capítulo y la maquetación de capítulos de `report`. Hay que implementarlo y archivarlo después de ese cambio.

## What Changes

- Nueva colección de libros: una carpeta por libro en `src/content/books/<libro>/`, con un `index.md` para los metadatos y la portada, y un fichero por capítulo, ordenados por nombre de fichero.
- Rutas nuevas:
  - `/books/`: lista de libros publicados.
  - `/books/<libro>/`: portada, resumen, texto opcional e índice general.
  - `/books/<libro>/<capítulo>/`: un capítulo.
- Estructura de libro:
  - Prólogo y otras partes iniciales sin numerar (`matter: front`).
  - Capítulos numerados 1..N.
  - Apéndices A, B… (`matter: appendix`).
- Numeración estable: el número de un capítulo depende de su posición en el libro, no de cuántos están publicados. Las secciones y los teoremas se numeran N.1, N.2 (o A.1 en apéndices).
- Publicación por capítulo: cada capítulo tiene su `pubDate` y su `draft`, con las mismas reglas que los posts (programados y zona horaria). Un libro aparece en cuanto tiene un capítulo publicado.
- Navegación: anterior/siguiente entre capítulos publicados, enlace a la portada del libro en cada capítulo, y enlace "Libros" en la cabecera del sitio cuando existe algún libro publicado.
- Integración:
  - Cada capítulo publicado entra en el RSS, en la búsqueda y en el sitemap, con su imagen social.
  - Los libros no aparecen en la portada, `/posts/`, etiquetas ni archivo, salvo que `POSTS.chaptersInRecent: true` (desactivado por defecto) añada los capítulos publicados a "Recientes" de la portada.
- La opción `classoptions: [twocolumn]` en el `index.md` del libro se aplica a todos sus capítulos al imprimir.
- Contenido de ejemplo: un libro corto con prólogo, dos capítulos (uno programado) y un apéndice. Documentación en el README.

Fuera de alcance: partes (`\part`), imprimir o exportar el libro entero en una sola página o PDF, e índice alfabético o bibliografía.

## Capabilities

### New Capabilities
- `book-publishing`: libros como colección de capítulos: estructura, numeración, publicación por capítulo, portada e índice general, navegación, metadatos e integración con RSS, búsqueda y sitemap.

### Modified Capabilities
- `content-publishing`: el feed RSS y el sitemap incluyen los capítulos publicados.
- `site-search`: el índice incluye el cuerpo de los capítulos publicados.
- `latex-styling`: la cabecera del sitio enlaza a "Libros" cuando hay libros publicados.
- `site-configuration`: nueva opción para mostrar capítulos de libro en "Recientes" de la portada.
- `math-and-theorems`: numeración de entornos por capítulo y apéndice en los libros. Se escribe sobre la versión del requisito que deja `add-document-classes`.

## Impact

- Código: `src/config.ts` (`POSTS.chaptersInRecent`), `PostList.astro` y `src/pages/index.astro` (recientes con capítulos), `src/content.config.ts` (colecciones `books` y `chapters`), `src/lib/books.ts` (orden, numeración, publicación y vecinos), rutas nuevas en `src/pages/books/`, `Header.astro`, `rss.xml.ts`, `og/[...slug].png.ts`, `latex.css` (numeración por capítulo sembrada desde el layout, portada e índice general), `i18n.ts` (rótulos "Libros", "Apéndice" y los de navegación entre capítulos).
- Tests: funciones puras de `src/lib/books.ts` en `tests/`.
- Sin dependencias nuevas. No cambia nada para quien no cree libros: sin libros no hay rutas, enlace en la navegación ni entradas en el feed.
