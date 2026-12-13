# Proposal

## Why

Queremos un tema (template) para la última versión de Astro (7.x) pensado para un blog personal con posts y páginas, que dé la sensación de leer un documento compuesto con LaTeX (clase `article`): tipografía Computer/Latin Modern, texto justificado, secciones numeradas, fórmulas matemáticas y entornos tipo teorema. El directorio está vacío, así que es un proyecto nuevo desde cero.

## What Changes

- Crear un proyecto Astro 7 nuevo (TypeScript strict) que funcione como tema reutilizable.
- Colecciones de contenido `posts` y `pages` (Markdown y MDX) con frontmatter validado; subcarpetas y ficheros `_` ignorados; borradores y posts programados con zona horaria; portada con destacados y recientes; listados paginados; archivo por año/mes; etiquetas; enlace "Ver fuente" al repositorio; feed RSS y sitemap.
- Búsqueda estática de texto completo con Pagefind en `/search/`.
- SEO y compartir: metadatos Open Graph/Twitter, URL canónica, autor por post, JSON-LD, verificación de Google, perfiles sociales y enlaces para compartir sin scripts de terceros, e imágenes sociales generadas en build que imitan una portada `\maketitle`.
- Configuración única con interruptores para activar o desactivar búsqueda, archivo, imágenes dinámicas, enlace a la fuente, botón volver, índice y selector de modo.
- Bloques de código con nombre de fichero, líneas resaltadas, diff y botón copiar; ayudas de navegación (saltar al contenido, volver, volver arriba, foco visible).
- Herramientas de desarrollo: ESLint + Prettier con soporte Astro y `astro check` dentro de la build.
- Hoja de estilos con la estética LaTeX: Latin Modern autoalojada, medida de texto de `article`, justificado con guiones, sangría de párrafo, secciones numeradas, cabecera estilo `\maketitle`, resumen (*abstract*), índice con puntos guía, tablas estilo `booktabs`, código en Latin Modern Mono, notas al pie.
- Matemáticas con KaTeX renderizadas en build (`$...$` y `$$...$$`).
- Componentes MDX para entornos LaTeX: Teorema, Lema, Corolario, Proposición, Definición, Observación, Ejemplo (numeración automática compartida) y Demostración con ∎.
- Modo claro/oscuro que respeta la preferencia del sistema, se recuerda entre visitas y no parpadea al cargar.
- Textos de la interfaz centralizados en un único módulo: español por defecto, inglés incluido, seleccionable desde la configuración del sitio.
- Contenido de ejemplo (varios posts, uno destacado, uno programado, uno en subcarpeta, una página "Acerca de") y README de uso.

Varias de estas ideas proceden del análisis del tema AstroPaper, adaptadas a la estética LaTeX; se descartan Tailwind y los *callouts* tipo GitHub (se solapan con los entornos de teorema).

## Capabilities

### New Capabilities
- `content-publishing`: posts y páginas desde colecciones de contenido, borradores y programados, portada, paginación, archivo, etiquetas, enlace a la fuente, RSS y sitemap.
- `latex-styling`: aspecto tipográfico y de maquetación que imita un documento LaTeX `article` (fuentes, párrafos, numeración de secciones, título, resumen, índice, tablas, código, notas) y ayudas de navegación.
- `site-search`: búsqueda de texto completo en los posts publicados sin servidor.
- `seo-and-sharing`: metadatos, URL canónica, autor, datos estructurados, imágenes sociales `\maketitle`, perfiles sociales y enlaces para compartir.
- `site-configuration`: fichero de configuración único e interruptores de funcionalidades.
- `math-and-theorems`: renderizado de fórmulas con KaTeX y entornos tipo teorema/demostración para MDX.
- `color-scheme`: modos claro y oscuro con persistencia y sin parpadeo.
- `ui-localization`: textos de la interfaz y formato de fechas según el idioma configurado (es/en).

### Modified Capabilities
<!-- Ninguna: proyecto nuevo sin specs existentes. -->

## Impact

- Código nuevo: todo el proyecto (`astro.config.mjs`, `src/`, `public/fonts/`, `package.json`, README).
- Dependencias: `astro@^7`, `@astrojs/mdx`, `@astrojs/rss`, `@astrojs/sitemap`, `remark-math`, `rehype-katex`, `katex`, `@astrojs/markdown-remark`, `pagefind`, `@pagefind/default-ui`, `satori`, `sharp`, `@shikijs/transformers`; de desarrollo: `@astrojs/check`, `@types/hast`, `typescript-eslint`, `eslint`, `eslint-plugin-astro`, `prettier`, `prettier-plugin-astro`.
- Recursos: Latin Modern en WOFF2 para la web y en OTF para generar imágenes (licencia GUST Font License).
- Sin APIs externas. JavaScript de cliente limitado a: script del modo oscuro, interfaz de búsqueda (solo en `/search/`), botón copiar código y botón volver.
