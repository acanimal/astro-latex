# Tasks

## 1. Opción de configuración

- [x] 1.1 Añadir a `FeaturesConfig` en `src/config.ts` `defaultTheme: "auto" | "light" | "sepia" | "dark"` con un comentario JSDoc en inglés, y `defaultTheme: "auto"` en `FEATURES`. Verificar:
  - `npm run check` pasa;
  - con un valor temporal `"blue"`, `npm run check` falla. Restaurar después.
- [x] 1.2 Documentar `defaultTheme` en `09-reference.mdx` (tipo, `"auto"`, efecto, capítulos 1 y 8) y en `01-configuration.mdx` (ejemplo de `FEATURES` y párrafo de la opción), y añadir la fila al README. Verificar que `npm test` pasa, incluida la cobertura de documentación, que falla si falta la entrada en el apéndice.

## 2. Resolución del tema por defecto

- [x] 2.1 En `src/layouts/Base.astro`, renderizar `data-theme={FEATURES.defaultTheme}` en `<html>` solo si no es `"auto"`, y hacer que el script previo al pintado resuelva la elección `auto` con el tema por defecto interpolado con `JSON.stringify` (decisiones 2 a 4). Verificar en el navegador con `defaultTheme: "sepia"`:
  - sin nada guardado se ve sepia, con el sistema claro y con el oscuro;
  - con `dark` guardado se ve oscuro, sin destello;
  - con JavaScript desactivado se ve sepia;
  - con `themeToggle: false` se ve sepia.

  Verificar también que con `"auto"` el HTML de `<html>` es idéntico al actual.
- [x] 2.2 En `src/components/ThemeToggle.astro`:
  - pasar `data-default-theme` al botón y resolver `apply("auto")` con él;
  - limitar el listener de `prefers-color-scheme` al caso `auto` con el tema por defecto `"auto"`;
  - con un tema por defecto fijo, etiquetar el paso por defecto con `theme.default` y el nombre accesible con `theme.defaultNamed` (decisión 5).

  Añadir esas dos claves en `es` y `en` en `src/i18n.ts`. Verificar en el navegador con `defaultTheme: "sepia"`:
  - el selector empieza en «default»;
  - el nombre accesible dice "Theme: default (sepia). Switch to light";
  - el ciclo es default → light → sepia → dark → default;
  - volver a default borra `localStorage.theme`;
  - un cambio del sistema no afecta a la página.

  Con `"auto"`, verificar que el comportamiento y las etiquetas son los de antes.

## 3. Documentación del comportamiento

- [x] 3.1 Actualizar la sección «Light, sepia and dark themes» de `08-customizing.mdx`:
  - el tema por defecto configurable;
  - el paso «default» del selector;
  - la diferencia entre volver a «default» (sigue al sitio si el autor cambia el tema) y elegir explícitamente ese tema;
  - el comportamiento sin JavaScript.

  Verificar que el capítulo se ve bien en el servidor de desarrollo.

## 4. Integración

- [x] 4.1 Restaurar `defaultTheme: "auto"` en `src/config.ts` si se cambió para probar, y verificar que `npm run lint`, `npm run format:check` (salvo ficheros ajenos e ignorados por git), `npm test` y `npm run build` pasan

## Workflow follow-up

- Al archivar, actualizar el requisito «Funcionalidades activables» de `openspec/specs/site-configuration/spec.md` si se quiere que mencione el tema por defecto junto al selector.
