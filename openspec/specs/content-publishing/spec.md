# content-publishing Specification

## Purpose

Publicar posts y páginas de un blog personal a partir de ficheros Markdown/MDX, con etiquetas, borradores, posts programados, listados paginados, archivo, feed RSS y sitemap.

## Requirements

### Requirement: Posts desde ficheros de contenido
El sitio SHALL generar una página por cada post publicado definido como fichero Markdown o MDX en la carpeta de posts, accesible en `/posts/<slug>/`, con título, fecha de publicación, autor, descripción y etiquetas tomadas del frontmatter.

#### Scenario: Post publicado
- **WHEN** existe `src/content/posts/hola-mundo.mdx` con `title`, `pubDate` pasada y `draft: false`
- **THEN** la build genera `/posts/hola-mundo/` mostrando su título, fecha y contenido

#### Scenario: Fecha de actualización
- **WHEN** un post define `updatedDate`
- **THEN** su página muestra también la fecha de última actualización

### Requirement: Subcarpetas y ficheros ignorados
Los posts SHALL poder organizarse en subcarpetas, que pasan a formar parte de su URL; los ficheros cuyo nombre empieza por `_` MUST ignorarse por completo.

#### Scenario: Post en subcarpeta
- **WHEN** existe `src/content/posts/2026/fourier.md`
- **THEN** se publica en `/posts/2026/fourier/`

#### Scenario: Fichero con guion bajo
- **WHEN** existe `src/content/posts/_notas.md`
- **THEN** no se genera ninguna página ni aparece en listados, ni siquiera en desarrollo

### Requirement: Validación del frontmatter
La build MUST fallar con un mensaje que indique el fichero y el campo cuando el frontmatter de un post o página no cumple el esquema (campos obligatorios ausentes o tipos incorrectos).

#### Scenario: Falta el título
- **WHEN** un post no define `title`
- **THEN** la build falla indicando el fichero y el campo `title`

### Requirement: Borradores
Los posts con `draft: true` SHALL excluirse de la build de producción (páginas, listados, etiquetas, archivo, búsqueda, RSS y sitemap) y MUST mostrarse en el servidor de desarrollo marcados como borrador.

#### Scenario: Borrador en producción
- **WHEN** se ejecuta la build de producción con un post `draft: true`
- **THEN** no se genera su página ni aparece en ningún listado, feed o sitemap

#### Scenario: Borrador en desarrollo
- **WHEN** se ejecuta el servidor de desarrollo
- **THEN** el borrador es accesible y se marca visiblemente como borrador

#### Scenario: Uniform draft mark
- **WHEN** an unpublished (draft or scheduled) entry is listed or linked in the dev server (post lists, tag pages, archives, book contents, chapter navigation)
- **THEN** it shows the same inline "(draft)" mark after its title, and its own page shows the boxed draft badge in the title block

### Requirement: Posts programados
Un post cuya `pubDate` es posterior al momento de la build SHALL tratarse en producción igual que un borrador; se publicará en la primera build posterior a esa fecha. La fecha se interpreta en la zona horaria del post o, si no la define, en la del sitio.

#### Scenario: Fecha futura
- **WHEN** se construye el sitio el 2026-12-12 con un post de `pubDate: 2026-12-20`
- **THEN** el post no aparece en ninguna página, listado, feed ni sitemap

#### Scenario: Zona horaria del post
- **WHEN** el sitio usa `UTC`, un post define `timezone: America/Mexico_City` y `pubDate: 2026-12-12T09:00`
- **THEN** el post se publica a partir de las 15:00 UTC y su fecha se muestra en esa zona horaria

### Requirement: Páginas independientes
El sitio SHALL generar una página por cada fichero de la carpeta de páginas, accesible en `/<slug>/`, y enlazar en la navegación principal las páginas ordenadas por su campo `order`.

#### Scenario: Página "Acerca de"
- **WHEN** existe `src/content/pages/about.md` con `title: Acerca de` y `order: 1`
- **THEN** se genera `/about/` y aparece un enlace "Acerca de" en la navegación

### Requirement: Portada con destacados y recientes
La portada SHALL mostrar primero los posts publicados con `featured: true` en una sección "Destacados" y después los N elementos publicados más recientes no destacados (N configurable): posts y, si la configuración lo activa, capítulos de libro. Cada uno con título enlazado y fecha, y un enlace a la lista completa de posts. Una sección sin elementos MUST omitirse.

#### Scenario: Con destacados
- **WHEN** hay un post destacado y seis normales, con N = 4
- **THEN** la portada muestra "Destacados" con un post, "Recientes" con los cuatro más nuevos y un enlace a `/posts/`

#### Scenario: Sin destacados
- **WHEN** ningún post tiene `featured: true`
- **THEN** la sección "Destacados" no aparece

#### Scenario: Capítulos mezclados
- **WHEN** la opción de capítulos en recientes está activada, N = 4 y hay tres posts y dos capítulos publicados
- **THEN** "Recientes" muestra los cuatro más nuevos entre posts y capítulos, ordenados por fecha

### Requirement: Listados paginados
La lista completa de posts (`/posts/`) y cada página de etiqueta SHALL ordenarse por fecha de publicación descendente y paginarse con un número de posts por página configurable; las páginas siguientes viven en `/posts/2/`, `/posts/3/`… y cada página muestra "Página n de m" con enlaces a la anterior y la siguiente.

#### Scenario: Segunda página
- **WHEN** hay 12 posts publicados y 5 por página
- **THEN** existen `/posts/`, `/posts/2/` y `/posts/3/`, y la segunda muestra "Página 2 de 3" con enlaces anterior y siguiente

#### Scenario: Una sola página
- **WHEN** hay menos posts que el tamaño de página
- **THEN** no se muestran controles de paginación

### Requirement: Archivo cronológico
Cuando el archivo está activado, el sitio SHALL publicar `/archives/` con todos los posts publicados agrupados por año y, dentro de cada año, por mes, en orden descendente.

#### Scenario: Agrupación
- **WHEN** hay posts en marzo de 2025, enero de 2026 y junio de 2026
- **THEN** `/archives/` muestra 2026 (junio, enero) y después 2025 (marzo), cada post con su día y título enlazado

### Requirement: Etiquetas
El sitio SHALL generar `/tags/` con todas las etiquetas y su número de posts, y `/tags/<etiqueta>/` con los posts publicados que la llevan; cada post MUST enlazar a las páginas de sus etiquetas.

#### Scenario: Página de etiqueta
- **WHEN** dos posts publicados llevan la etiqueta `matematicas`
- **THEN** `/tags/matematicas/` lista ambos posts y `/tags/` muestra `matematicas (2)`

### Requirement: Enlace a la fuente del post
Cuando la edición está activada con la URL base del repositorio, cada post SHALL mostrar al final un enlace "Ver fuente" al fichero del post en el repositorio, salvo que el post defina `hideEditPost: true`.

#### Scenario: Edición activada
- **WHEN** la URL base es `https://github.com/u/blog/edit/main/` y se visita `/posts/2026/fourier/`
- **THEN** el post enlaza a `https://github.com/u/blog/edit/main/src/content/posts/2026/fourier.md`

#### Scenario: Ocultar en un post
- **WHEN** un post define `hideEditPost: true`
- **THEN** no muestra el enlace

### Requirement: Feed RSS
El sitio SHALL publicar `/rss.xml` con los posts publicados y los capítulos de libro publicados, incluyendo título, enlace absoluto, fecha y descripción, ordenados del más reciente al más antiguo. El título de un capítulo en el feed es "<libro>: <capítulo>".

#### Scenario: Feed válido
- **WHEN** se solicita `/rss.xml` tras la build
- **THEN** se obtiene un RSS 2.0 válido con una entrada por post publicado y otra por capítulo publicado

#### Scenario: Capítulo en el feed
- **WHEN** se publica el capítulo "Primos" del libro "Números"
- **THEN** el feed incluye la entrada "Números: Primos" enlazada a `/books/numeros/primos/`

### Requirement: Sitemap
El sitio SHALL publicar un sitemap XML con las URLs absolutas de portada, posts publicados, páginas, listados, archivo, etiquetas y, si hay libros publicados, `/books/`, la portada de cada libro y sus capítulos publicados.

#### Scenario: Sitemap generado
- **WHEN** se ejecuta la build con la URL del sitio configurada
- **THEN** existe `/sitemap-index.xml` que referencia todas las páginas públicas y ningún borrador ni post o capítulo programado

### Requirement: Página 404
El sitio SHALL servir una página de error 404 con la misma estética y un enlace a la portada.

#### Scenario: URL inexistente
- **WHEN** se visita una ruta que no existe
- **THEN** se muestra la página 404 con un enlace a la portada
