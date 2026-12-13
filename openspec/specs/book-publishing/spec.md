# book-publishing Specification

## Purpose

Publicar libros al estilo `\documentclass{book}`: colecciones ordenadas de capítulos con prólogo, capítulos numerados y apéndices, portada e índice general, numeración continua entre capítulos y publicación por entregas.

## Requirements

### Requirement: Libros desde carpetas de contenido
Cada carpeta `src/content/books/<libro>/` con un `index.md` o `index.mdx` SHALL definir un libro, cuyo frontmatter aporta título, subtítulo, autor, descripción e imagen social opcionales. El resto de ficheros Markdown/MDX de la carpeta son sus capítulos. Los ficheros que empiezan por `_` MUST ignorarse.

#### Scenario: Libro con capítulos
- **WHEN** existen `books/numeros/index.md`, `books/numeros/01-primos.md` y `books/numeros/02-congruencias.md`
- **THEN** se publica el libro `numeros` con dos capítulos

#### Scenario: Capítulo sin libro
- **WHEN** una carpeta de `books/` contiene capítulos pero no `index.md`
- **THEN** la build falla indicando la carpeta y que falta `index.md`

### Requirement: Orden y URL de los capítulos
Los capítulos SHALL ordenarse por nombre de fichero, y su URL es `/books/<libro>/<slug>/`, donde el slug es el nombre del fichero sin el prefijo numérico de orden, salvo que el capítulo defina `slug`.

#### Scenario: Prefijo de orden
- **WHEN** existen `01-primos.md` y `02-congruencias.md`
- **THEN** "primos" va antes que "congruencias", y se publican en `/books/numeros/primos/` y `/books/numeros/congruencias/`

### Requirement: Partes del libro
Cada capítulo SHALL pertenecer a una parte según su campo `matter`: `front` (prólogo, prefacio), `main` (por defecto) o `appendix`. En el orden de lectura van primero los de `front`, luego los de `main` y por último los de `appendix`, cada grupo ordenado por nombre de fichero.

#### Scenario: Orden de lectura
- **WHEN** un libro tiene `00-prologo.md` (front), `01-primos.md`, `02-congruencias.md` y `09-tablas.md` (appendix)
- **THEN** el orden de lectura es prólogo, primos, congruencias, tablas

### Requirement: Numeración estable de capítulos
Los capítulos `main` SHALL numerarse 1, 2, 3… y los `appendix` A, B, C… según su posición entre todos los capítulos de su parte, estén publicados o no. Los capítulos `front` no se numeran.

#### Scenario: Capítulo intermedio sin publicar
- **WHEN** el capítulo en segunda posición es un borrador y el tercero está publicado
- **THEN** el tercero se rotula "Capítulo 3" en producción

### Requirement: Página de capítulo
Un capítulo SHALL mostrarse con el rótulo "Capítulo N" o "Apéndice X" (en el idioma del sitio) sobre su título en tamaño grande, o solo con su título si es `front`. Debajo van autor y fecha de publicación, y después el contenido. Sus `##` se numeran N.1 (o X.1) y sus `###` N.1.1. Los `####` y todas las secciones de `front` van sin número.

#### Scenario: Secciones de un capítulo
- **WHEN** el capítulo 2 tiene `## Definición` y bajo ella `### Ejemplo`
- **THEN** se muestran "Capítulo 2", su título, "2.1 Definición" y "2.1.1 Ejemplo"

#### Scenario: Apéndice
- **WHEN** el primer apéndice tiene una sección
- **THEN** se rotula "Apéndice A" y la sección "A.1"

### Requirement: Publicación por capítulo
Cada capítulo SHALL tener `pubDate` y `draft` propios con las mismas reglas de borradores, programados y zona horaria que los posts. Un capítulo no publicado se excluye en producción de todas las páginas, índices, navegación, feed, búsqueda y sitemap. Un libro sin capítulos publicados se excluye por completo.

#### Scenario: Capítulo programado
- **WHEN** se construye el sitio antes de la `pubDate` de un capítulo
- **THEN** su página no existe y no aparece en el índice del libro ni en el RSS

#### Scenario: Libro sin capítulos publicados
- **WHEN** todos los capítulos de un libro son borradores
- **THEN** no existen `/books/<libro>/` ni sus capítulos, y el libro no aparece en `/books/`

#### Scenario: Unpublished chapter in development
- **WHEN** the dev server runs and a chapter is a draft or scheduled
- **THEN** its chapter page shows the draft badge, and the book's table of contents and the previous/next chapter links show the same inline draft mark as post lists

### Requirement: Portada e índice general
`/books/<libro>/` SHALL mostrar una portada al estilo `\maketitle` (título, subtítulo y autor), el resumen si hay descripción, el contenido de `index.md` si lo tiene y un índice general. El índice lista los capítulos publicados en orden de lectura, con su número y sus secciones `##` numeradas, cada entrada enlazada.

#### Scenario: Índice general
- **WHEN** un libro tiene un prólogo, dos capítulos publicados con secciones y un apéndice
- **THEN** el índice muestra el prólogo sin número, "1" y "2" con sus secciones 1.1, 2.1… y "A" con las suyas, todo enlazado

### Requirement: Lista de libros
`/books/` SHALL listar los libros publicados con título enlazado, autor, descripción y número de capítulos publicados, ordenados por la fecha del último capítulo publicado, del más reciente al más antiguo.

#### Scenario: Dos libros
- **WHEN** hay dos libros publicados y el último capítulo del segundo es más reciente
- **THEN** `/books/` muestra primero el segundo libro

### Requirement: Navegación entre capítulos
Cada página de capítulo SHALL enlazar a la portada de su libro al principio, y al final al capítulo publicado anterior y al siguiente en orden de lectura, con su rótulo y título. Los enlaces que no existan se omiten.

#### Scenario: Primer capítulo publicado
- **WHEN** se visita el primer capítulo publicado de un libro
- **THEN** hay enlace a la portada y al siguiente, pero no al anterior

### Requirement: Opciones de clase en libros
El `index.md` de un libro SHALL poder declarar `classoptions: [twocolumn]`, que se aplica a todos sus capítulos al imprimir con las reglas de dos columnas de `document-classes`. Los capítulos no declaran clase ni opciones.

#### Scenario: Libro a dos columnas
- **WHEN** un libro declara `twocolumn` y se imprime uno de sus capítulos
- **THEN** el título del capítulo ocupa todo el ancho y el cuerpo va en dos columnas

### Requirement: Validación del frontmatter de libros
La build MUST fallar con un mensaje que indique el fichero y el campo cuando el frontmatter de un libro o capítulo no cumple el esquema: falta `title` o `pubDate` en un capítulo, `matter` no válido o dos capítulos de un libro con el mismo slug.

#### Scenario: Slug duplicado
- **WHEN** dos capítulos del mismo libro producen el slug `primos`
- **THEN** la build falla indicando los dos ficheros

### Requirement: Metadatos y compartir de capítulos
Cada capítulo publicado SHALL tener los metadatos y enlaces para compartir de un post: título "<capítulo> · <libro>", descripción, URL canónica, autor, Open Graph, imagen social generada (con el título del libro) salvo `ogImage` propia, y datos estructurados JSON-LD de tipo `Chapter` vinculados a un `Book`.

#### Scenario: Imagen social de capítulo
- **WHEN** las imágenes dinámicas están activadas y un capítulo no define `ogImage`
- **THEN** la build genera su imagen con el título del capítulo y el del libro

### Requirement: Libros fuera de los listados del blog
Los libros y capítulos MUST NOT aparecer en "Destacados", en `/posts/`, en las páginas de etiquetas ni en el archivo. En "Recientes" de la portada solo aparecen si la configuración lo activa (desactivado por defecto).

#### Scenario: Portada
- **WHEN** se publica un capítulo nuevo y la opción de capítulos en recientes está desactivada
- **THEN** no aparece en la portada ni en `/posts/`

#### Scenario: Capítulos en recientes
- **WHEN** la opción está activada y un capítulo es más reciente que el último post no destacado
- **THEN** "Recientes" lo muestra primero, con el título "<libro>: <capítulo>", su fecha y enlace a `/books/<libro>/<slug>/`, y sigue sin aparecer en `/posts/`
