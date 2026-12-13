# Proposal

## Why

El tema solo ofrece modo claro y oscuro. Para sesiones largas de lectura muchos lectores prefieren un fondo cálido y de menos deslumbramiento, como el modo sepia de los lectores de libros electrónicos. Este cambio añade un tercer tema, sepia, sin perder el comportamiento actual: seguir la preferencia del sistema, recordar la elección y no parpadear al cargar.

## What Changes

- Nuevo tema **sepia**: papel cálido y tinta marrón oscura, con la misma paleta de variables que los modos claro y oscuro y contraste WCAG AA en texto, enlaces, fórmulas, código, tablas y teoremas.
- Nuevo tema de código para sepia, en el mismo estilo `listings` que los temas de código claro y oscuro, con el fondo de código propio del tema.
- El selector de la cabecera pasa de alternar entre dos modos a **recorrer cuatro estados**: automático → claro → sepia → oscuro → automático. Su etiqueta muestra la elección actual y su nombre accesible indica también la siguiente.
- Nuevo estado **automático**: es el estado inicial de un lector sin preferencia guardada y sigue la preferencia del sistema (claro u oscuro), también si el sistema cambia con la página abierta. Al elegirlo se borra la preferencia guardada.
- Las elecciones explícitas (claro, sepia, oscuro) se recuerdan entre visitas y se aplican antes del primer fotograma.
- Sin JavaScript nada cambia: el sitio sigue la preferencia del sistema y el selector no aparece. Sepia solo se puede elegir con el selector.
- Textos de interfaz nuevos en inglés y español (`sepia`, `automático`, nombre accesible del selector).
- Documentación: el manual (capítulos de configuración y de personalización, apéndice de referencia) y el README describen los tres temas y cómo se definen.
- La opción de configuración `FEATURES.themeToggle` no cambia: sigue siendo un booleano que muestra u oculta el selector. No se añade una lista de temas configurable.

## Capabilities

### New Capabilities

_Ninguna._

### Modified Capabilities

- `color-scheme`: pasa de dos modos (claro y oscuro) a tres temas (claro, sepia y oscuro) más el estado automático; el selector recorre los cuatro estados; persistencia, ausencia de parpadeo y contraste AA se extienden a sepia.

## Impact

- `src/styles/latex.css`: bloque de variables para sepia y reglas de color de código para sepia.
- `src/lib/shiki-themes.ts` y `astro.config.mjs`: tercer tema de código registrado en Shiki.
- `src/layouts/Base.astro`: el script anterior al pintado acepta `sepia`.
- `src/components/ThemeToggle.astro`: selector de cuatro estados y seguimiento del sistema en modo automático.
- `src/i18n.ts`: claves nuevas en `es` y `en`.
- `src/content/books/manual/01-configuration.mdx`, `05-typography-and-code.mdx`, `08-customizing.mdx`, `09-reference.mdx` y `README.md`.
- Compatibilidad: una preferencia guardada `light` o `dark` sigue siendo válida; no hace falta migrarla.
