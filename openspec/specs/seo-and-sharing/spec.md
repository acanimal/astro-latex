# seo-and-sharing Specification

## Purpose

Hacer que posts y páginas se muestren bien en buscadores y al compartirse en redes, con imágenes sociales que parecen la portada de un documento LaTeX.

## Requirements

### Requirement: Metadatos de cada página
Cada página SHALL incluir título, descripción, URL canónica absoluta, idioma y metadatos Open Graph y Twitter Card; la descripción del sitio MUST usarse cuando la página no define una propia.

#### Scenario: Post con descripción
- **WHEN** se visita un post con `title` y `description`
- **THEN** el HTML incluye `<title>`, `meta description`, `og:title`, `og:description`, `og:url`, `og:image` y `twitter:card` con esos valores

### Requirement: URL canónica personalizada
Un post o página con `canonicalURL` SHALL usarla como URL canónica en lugar de la suya.

#### Scenario: Post republicado
- **WHEN** un post define `canonicalURL: https://otro.sitio/articulo`
- **THEN** `<link rel="canonical">` apunta a `https://otro.sitio/articulo`

### Requirement: Autor por post
Cada post SHALL tener un autor, tomado de su campo `author` o, si no lo define, del autor del sitio, y mostrarlo en la cabecera del post y en sus metadatos.

#### Scenario: Autor invitado
- **WHEN** un post define `author: Ada Lovelace`
- **THEN** la cabecera y los metadatos muestran "Ada Lovelace"

### Requirement: Imagen social estilo portada LaTeX
Cuando las imágenes dinámicas están activadas, cada post publicado sin `ogImage` propia SHALL tener una imagen PNG de 1200×630 generada en la build que imita una portada `\maketitle`: título, autor y fecha centrados en Latin Modern sobre fondo de papel, con el nombre del sitio. Un `ogImage` definido en el post MUST tener prioridad.

#### Scenario: Imagen generada
- **WHEN** se construye un post sin `ogImage`
- **THEN** existe su PNG de 1200×630 con el título del post y `og:image` apunta a ella con URL absoluta

#### Scenario: Imagen propia
- **WHEN** un post define `ogImage`
- **THEN** `og:image` apunta a esa imagen y no se usa la generada

#### Scenario: Imágenes dinámicas desactivadas
- **WHEN** las imágenes dinámicas están desactivadas y un post no tiene `ogImage`
- **THEN** `og:image` apunta a la imagen por defecto del sitio

### Requirement: Datos estructurados
Cada post SHALL incluir datos estructurados JSON-LD de tipo `BlogPosting` con título, descripción, autor, fecha de publicación, fecha de modificación si existe, imagen y URL.

#### Scenario: JSON-LD válido
- **WHEN** se valida un post con una herramienta de datos estructurados
- **THEN** se reconoce un `BlogPosting` sin errores

### Requirement: Verificación de buscadores
Si se configura un código de verificación de Google Search Console, todas las páginas SHALL incluir la etiqueta `google-site-verification` con ese valor; si no, MUST omitirse.

#### Scenario: Código configurado
- **WHEN** el código de verificación es `abc123`
- **THEN** cada página incluye `<meta name="google-site-verification" content="abc123">`

### Requirement: Perfiles sociales
Los perfiles sociales configurados SHALL mostrarse en el pie de todas las páginas como enlaces discretos con nombre accesible, abriendo cada perfil con `rel="me"`.

#### Scenario: Perfiles en el pie
- **WHEN** se configuran perfiles de GitHub y Mastodon
- **THEN** el pie muestra ambos enlaces con `rel="me"` y un nombre accesible

### Requirement: Compartir un post
Cada post SHALL mostrar al final enlaces para compartirlo en los servicios configurados, con la URL y el título del post ya incluidos, y MUST no cargar scripts ni recursos de esos servicios.

#### Scenario: Compartir por correo y Bluesky
- **WHEN** se configuran "correo" y "Bluesky" como servicios
- **THEN** el post muestra dos enlaces cuyas URLs contienen la URL codificada del post, y la página no hace peticiones a esos servicios
