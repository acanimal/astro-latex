# Tasks

## 1. Modelo de datos y validación

- [x] 1.1 Añadir a `src/config.ts` el tipo `DocumentClass` y `POSTS.documentClass: "article"`, con su JSDoc en inglés; verificar con `npm run check` que asignar `"book"` da error de tipos
- [x] 1.2 Crear `src/lib/document-class.ts` con `DOCUMENT_CLASSES`, `CLASS_OPTIONS` y `documentClassIssues(data)` (twocolumn con letter, campos de carta fuera de letter; mensajes en inglés), y `tests/document-class.test.ts` con un caso válido por clase y uno por cada combinación inválida; verificar que `npm test` pasa
- [x] 1.3 En `src/content.config.ts`, mezclar el fragmento Zod común (`documentclass`, `classoptions`, `address`, `recipient`, `opening`, `closing`, `signature`) en `posts` y `pages`, añadir `date` opcional a `pages`, resolver el valor por defecto en posts y conectar `documentClassIssues` con `ctx.addIssue`; verificar con posts temporales que `documentclass: book`, `twocolumn` con letter y `opening` en article hacen fallar la build indicando fichero y campo, y que la build actual sigue pasando
- [x] 1.4 Añadir a `src/i18n.ts` las claves `doc.chapter`, `letter.opening` y `letter.closing` en `es` y `en`; verificar con `npm run check` que no faltan claves

## 2. Componente de documento compartido (article)

- [x] 2.1 Antes de refactorizar, guardar en el scratchpad el HTML generado de todos los posts de ejemplo y de `/about/` (`npm run build`)
- [x] 2.2 Crear `src/components/Document.astro` con la cabecera `maketitle`, el resumen, el TOC y el cuerpo `.prose.numbered.post-body`, más `data-class`, `data-options` y `--chapter-label` en `<article>`; hacer que `Post.astro` delegue en él y mover el script de copiar código a un sitio común; verificar con `diff` contra 2.1 que solo cambian los atributos nuevos
- [x] 2.3 En `src/pages/[...slug].astro`, usar `Document` cuando la página declara `documentclass` (autor del sitio, sin fecha) y mantener la rama actual cuando no; verificar que `/about/` es idéntica a 2.1 y que una página temporal con `article` muestra cabecera y secciones numeradas

## 3. Clase report

- [x] 3.1 En `Document.astro`, agrupar `maketitle` y resumen en `div.titlepage` cuando la clase es `report`; en `latex.css`, darle `min-height: 80vh` centrado en pantalla y `break-after: page` al imprimir, y añadir `break-before: page` al TOC impreso; verificar en el navegador y en la vista previa de impresión
- [x] 3.2 En `latex.css`, mostrar los `h2` de `report` como capítulo ("Capítulo N" con `var(--chapter-label)`, tamaño `\huge`, `break-before: page` al imprimir), excluyendo `.footnotes h2`; verificar en ambos idiomas que se lee "Chapter 1" / "Capítulo 1", que `###` sale como 1.1 y que las notas al pie no llevan rótulo
- [x] 3.3 En `latex.css`, reiniciar `thm` en cada `h2` de `report` y rotular `counter(sec) "." counter(thm)`; verificar que en el post de ejemplo salen "Theorem 1.1", "Definition 2.1" y "Lemma 2.2", y que un post `article` sigue mostrando 1, 2, 3
- [x] 3.4 Añadir el post de ejemplo `src/content/posts/report-example.mdx` (en inglés: resumen, dos o tres capítulos con secciones y teoremas, una nota al pie); verificar que la build lo publica y que el índice muestra capítulos en negrita y secciones con puntos guía

## 4. Clase letter

- [x] 4.1 Crear `src/components/Letterhead.astro` (remitente con `white-space: pre-line` y fecha a la derecha, destinatario a la izquierda, asunto como `h1` en negrita) e integrarlo en `Document.astro` junto con el saludo, la despedida y la firma con sus valores por defecto; sin resumen, TOC ni `.numbered`; verificar con una carta temporal sin `opening`, `closing` ni `signature` que salen "Dear reader,", "Yours sincerely," y el autor
- [x] 4.2 Añadir estilos de carta a `latex.css` (bloques alineados, espaciado de `letter.cls`, firma con margen superior) y comprobar en la página carta que la fecha sale de `date` o no sale; verificar en pantalla, en modo oscuro y en la vista previa de impresión
- [x] 4.3 Añadir el post de ejemplo `src/content/posts/letter-to-readers.md` (en inglés, con `address` multilínea y `recipient`); verificar que aparece en listados y RSS con su título y que en la página se ve como carta

## 5. Opción twocolumn al imprimir

- [x] 5.1 Añadir en `@media print` las reglas de `[data-options~="twocolumn"]`: columnas en `.post-body`, `pre-wrap` en código, tablas reducidas, KaTeX reducido y `break-inside: avoid` en teoremas, figuras y bloques de código; en `report` + `twocolumn`, `column-span: all` en los capítulos; verificar en Chromium y Firefox que el título, el resumen y el índice ocupan todo el ancho y que el código no desborda
- [x] 5.2 Añadir `classoptions: [twocolumn]` a `src/content/posts/math-and-theorems.mdx`; verificar que en pantalla no cambia nada y que impreso sale a dos columnas

## 6. Documentación e integración

- [x] 6.1 Documentar en el README (en inglés) `documentclass`, `classoptions`, los campos de carta, `POSTS.documentClass`, que las páginas sin clase no cambian, el rótulo "0.1" antes del primer capítulo y la recomendación de usar `aligned`/`multline` en `twocolumn`; verificar que los ejemplos del README coinciden con los posts de ejemplo
- [x] 6.2 Ejecutar `npm run lint`, `npm run format:check`, `npm test` y `npm run build`; verificar que todo pasa y que la búsqueda, el RSS y el sitemap incluyen los posts de ejemplo nuevos
