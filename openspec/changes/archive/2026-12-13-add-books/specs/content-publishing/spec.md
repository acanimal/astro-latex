# Spec Delta

## MODIFIED Requirements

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
