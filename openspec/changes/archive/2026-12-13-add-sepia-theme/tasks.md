# Tasks

## 1. Paleta sepia y contraste

- [x] 1.1 Añadir a `src/styles/latex.css` el bloque `:root[data-theme="sepia"]` con las variables y valores de la decisión 3 del diseño y `color-scheme: light`, junto a los bloques oscuros y con comentario en inglés; actualizar el comentario de cabecera del fichero para que hable de tres temas; verificar en `npm run dev` que, con `document.documentElement.dataset.theme = "sepia"` desde la consola, la página, la búsqueda y un error de KaTeX usan los colores sepia
- [x] 1.2 Crear `tests/theme-contrast.test.ts` (nombres de test en inglés) que lea los bloques de variables de claro, oscuro y sepia de `latex.css` y compruebe contraste ≥ 4.5 de `--ink`, `--muted`, `--link` y `--error` sobre `--paper` y `--code-bg`; verificar que `npm test` pasa y que falla si se cambia temporalmente `--muted` de sepia a un valor de bajo contraste

## 2. Tema de código sepia

- [x] 2.1 Añadir `latexSepia` con `makeTheme("latex-sepia", "light", …)` en `src/lib/shiki-themes.ts`, con la paleta de la decisión 4, y registrarlo en `astro.config.mjs` como `themes: { light, dark, sepia }`; verificar con `npm run build` que el HTML de `typography-and-code` contiene `--shiki-sepia`
- [x] 2.2 Añadir en `latex.css` las reglas `:root[data-theme="sepia"] .astro-code` y `… span` con `--shiki-sepia`, `--shiki-sepia-font-style` y `--shiki-sepia-font-weight`; verificar en el navegador, en sepia, que el post de código muestra comentarios en cursiva, palabras clave en negrita y líneas resaltadas y de diff legibles
- [x] 2.3 Ampliar `tests/theme-contrast.test.ts` para comprobar que cada color de los tres temas de Shiki tiene contraste ≥ 4.5 con su fondo de código y con `--mark`, `--diff-add` y `--diff-remove` del tema CSS correspondiente; verificar que `npm test` pasa

## 3. Estado automático y selector cíclico

- [x] 3.1 Cambiar el script previo al pintado de `src/layouts/Base.astro` para aceptar `light`, `sepia` y `dark`, fijar `data-theme` (tema resuelto) y `data-theme-choice` (`auto` sin clave o con valor desconocido); verificar recargando con cada valor guardado y con la clave borrada que no hay destello y que los atributos son correctos
- [x] 3.2 Añadir en `src/i18n.ts`, en `es` y `en`, las claves `theme.auto`, `theme.sepia` y `theme.label` (plantilla con `{current}` y `{next}`), y quitar `theme.toggle` si queda sin uso; verificar con `npm run check`
- [x] 3.3 Reescribir `src/components/ThemeToggle.astro` según las decisiones 5 y 6: orden `auto → light → sepia → dark`, etiqueta visible con el estado actual, `aria-label` y `title` montados en cliente a partir de la plantilla `theme.label` pasada en un atributo `data-*`, sin `aria-pressed`; guardar o borrar `localStorage.theme` y escuchar `prefers-color-scheme` solo en automático. Verificar en el navegador:
  - con el teclado se recorren los cuatro estados;
  - cada elección explícita persiste al recargar y al cambiar de página;
  - al volver a automático se borra la clave;
  - en automático, emular el cambio de esquema en DevTools cambia la página sin recargar.
- [x] 3.4 Verificar sin JavaScript (desactivado en DevTools) que el sitio sigue la preferencia del sistema y el selector no aparece, y con `FEATURES.themeToggle: false` que no hay selector ni script previo y el sitio sigue al sistema; restaurar la configuración

## 4. Documentación

- [x] 4.1 Actualizar `src/content/books/manual/08-customizing.mdx`:
  - en "The look", explicar que los valores sepia están en un bloque propio y cuántos sitios hay que tocar por variable;
  - en "Code colors", mencionar `latexSepia`;
  - renombrar "Light and dark mode" para cubrir los tres temas, el estado automático y el ciclo del selector, y explicar en pocos pasos cómo añadir otro tema (variables, tema de Shiki, entrada en el ciclo).

  Actualizar la descripción del frontmatter y verificar que el capítulo se ve bien en `npm run dev`.
- [x] 4.2 Actualizar la descripción de `themeToggle` en `01-configuration.mdx` y `09-reference.mdx`, la mención de colores de código en `05-typography-and-code.mdx`, y en `README.md` la línea de características, la fila de `FEATURES.themeToggle` y la del capítulo 8; verificar que `npm test` (cobertura de documentación) pasa y que `grep -n "light and dark\|Light/dark" README.md src/content/books/manual` no deja menciones desactualizadas

## 5. Integración

- [x] 5.1 Ejecutar `npm run lint`, `npm run format:check`, `npm test` y `npm run build`, y verificar que todos pasan
- [x] 5.2 Con `astro dev --background`, revisar en sepia un post de código, uno de fórmulas y teoremas, un capítulo del manual y la búsqueda abierta, y ajustar la paleta si hace falta (manteniendo verde `tests/theme-contrast.test.ts`); detener con `astro dev stop`

## Workflow follow-up

- Al archivar, actualizar el `## Purpose` de `openspec/specs/color-scheme/spec.md` para que hable de los temas claro, sepia y oscuro en lugar de «variantes clara y oscura».
