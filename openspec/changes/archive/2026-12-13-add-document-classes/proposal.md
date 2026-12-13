# Proposal

## Why

Hoy todo el sitio imita una única clase de LaTeX, `article`. Algunos textos piden otra forma. Un ensayo largo por capítulos se parece más a un `report`, y una página "Acerca de" o una nota a los lectores se parecen más a una carta (`letter`). Además, quien imprime un post no tiene forma de obtener el aspecto de paper a dos columnas (`\documentclass[twocolumn]{article}`). Este cambio permite que cada post o página declare su clase y sus opciones, igual que en LaTeX. También prepara el terreno para un cambio posterior que añadirá `book` como colección de capítulos.

## What Changes

- Nuevos campos de frontmatter `documentclass` (`article` | `report` | `letter`) y `classoptions` (por ahora solo `twocolumn`), válidos en posts y en páginas.
- Valor por defecto de la clase de los posts en la configuración del sitio (`article`). Los posts actuales se ven igual.
- Las páginas sin `documentclass` conservan su aspecto actual (título simple, secciones sin numerar). Con una clase declarada, adoptan la maquetación de esa clase.
- Clase `report`:
  - Portada que ocupa casi toda la pantalla, con el resumen.
  - Cada `##` se muestra como capítulo ("Capítulo N"), con secciones N.1 y N.1.1.
  - Teoremas numerados por capítulo e índice con los capítulos destacados.
  - Al imprimir, la portada va en su propia página y cada capítulo empieza en página nueva.
- Clase `letter`:
  - Bloque de remitente y fecha a la derecha, destinatario opcional y el título como asunto.
  - Saludo, despedida y firma (por defecto el autor).
  - Sin resumen, índice ni numeración de secciones.
- Opción `twocolumn`, que solo afecta a la impresión. El título, el resumen y el índice ocupan todo el ancho, y el cuerpo va en dos columnas. El código, las ecuaciones y las tablas se adaptan al ancho de la columna. No está disponible con `letter`.
- La build falla con un mensaje claro ante combinaciones inválidas: `twocolumn` con `letter`, o campos de carta en otra clase.
- Contenido de ejemplo: un post `report`, un post `letter` y un post existente con `twocolumn`. Documentación en el README.

Fuera de alcance: dos columnas en pantalla (descartado, porque sin páginas de altura fija obliga a volver a subir todo el post) y la clase `book` (cambio posterior).

## Capabilities

### New Capabilities
- `document-classes`: selección de clase y opciones por documento, y maquetación específica de `report`, `letter` y de la opción `twocolumn` al imprimir.

### Modified Capabilities
- `latex-styling`: los requisitos de encabezados numerados, cabecera de título e índice pasan a describir la clase `article` y remiten a `document-classes` para el resto de clases.
- `math-and-theorems`: la numeración de entornos es por post en `article` y `letter`, y por capítulo en `report` (N.1, N.2…).
- `site-configuration`: la configuración centralizada incluye la clase de documento por defecto de los posts.

## Impact

- Código: `src/content.config.ts` (esquemas de posts y páginas), `src/config.ts`, `src/layouts/Post.astro`, `src/pages/[...slug].astro`, `src/components/TOC.astro`, nuevos componentes para la cabecera de carta, `src/styles/latex.css` (contadores, report, letter, print), `src/i18n.ts` (rótulo de capítulo y fórmulas de cortesía por defecto).
- Tests: funciones puras nuevas (numeración del índice por clase, validación cruzada del frontmatter) con tests en `tests/`.
- Sin dependencias nuevas. Sin cambios en RSS, sitemap, búsqueda ni imágenes sociales.
- Compatibilidad: no rompe nada. Sin los campos nuevos, el resultado es idéntico al actual.
