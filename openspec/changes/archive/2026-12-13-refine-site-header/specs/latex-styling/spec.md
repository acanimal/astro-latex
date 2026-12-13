# Spec Delta

## MODIFIED Requirements

### Requirement: Estructura común del sitio
El sitio SHALL ofrecer una navegación principal (posts, libros si hay alguno publicado, páginas y búsqueda si está activada) en la cabecera corrida de las páginas interiores y bajo el título en la portada, salvo en los capítulos de libro. Todas las páginas SHALL compartir un pie discreto con un enlace a la portada y una navegación secundaria (etiquetas, y archivo si está activado), manteniendo la estética del documento.

#### Scenario: Navegación visible
- **WHEN** se visita una página interior que no es un capítulo de libro
- **THEN** la cabecera muestra los enlaces de la navegación principal

#### Scenario: Sin libros
- **WHEN** no hay ningún libro publicado
- **THEN** la navegación no muestra el enlace "Libros"

#### Scenario: Etiquetas y archivo en el pie
- **WHEN** se visita cualquier página con el archivo activado
- **THEN** la cabecera no enlaza etiquetas ni archivo, y el pie enlaza ambos y la portada

## ADDED Requirements

### Requirement: Cabecera corrida
Las páginas interiores SHALL empezar con una cabecera corrida al estilo `fancyhdr`: una sola línea con la marca izquierda y la derecha, en tamaño reducido, sobre una regla fina del ancho de la caja de texto, no de la ventana. En pantallas estrechas en las que la línea no cabe, ambas marcas MUST apilarse alineadas a la izquierda, con la regla debajo.

#### Scenario: Una línea en escritorio
- **WHEN** se visita `/posts/` en una ventana de 1100 px de ancho
- **THEN** el nombre del sitio y la navegación aparecen en la misma línea y la regla mide lo mismo que la columna de texto

#### Scenario: Pantalla estrecha
- **WHEN** se visita `/posts/` en una ventana de 390 px de ancho
- **THEN** el nombre del sitio queda encima de la navegación, ambos alineados con la columna de texto, y no hay desbordamiento horizontal

### Requirement: Marcas de la cabecera corrida según la página
La marca izquierda SHALL nombrar el documento en el que está el lector: el título del post en un post, el título del libro en un libro y sus capítulos, y en el resto de páginas el nombre del sitio en versalitas enlazado a la portada. Los títulos MUST ir en cursiva y recortarse con puntos suspensivos si no caben. La marca derecha SHALL ser la navegación principal, salvo en un capítulo, donde MUST ser el título del capítulo y el título del libro MUST enlazar al libro.

#### Scenario: Post
- **WHEN** se abre un post
- **THEN** la cabecera corrida muestra el título del post a la izquierda y la navegación principal a la derecha

#### Scenario: Título de post largo
- **WHEN** se abre un post cuyo título no cabe junto a la navegación
- **THEN** el título se recorta con puntos suspensivos en una sola línea y el título completo sigue disponible para lectores de pantalla en el encabezado del documento

#### Scenario: Página de un libro
- **WHEN** se abre la página de un libro
- **THEN** la cabecera corrida muestra el título del libro a la izquierda y la navegación principal a la derecha, igual que en un post

#### Scenario: Capítulo de libro
- **WHEN** se abre un capítulo de un libro
- **THEN** la cabecera corrida muestra a la izquierda el título del libro enlazado a la página del libro y a la derecha el título del capítulo, sin navegación principal

### Requirement: Portada sin cabecera corrida
La portada MUST omitir la cabecera corrida, como la página de `\maketitle`. Su título SHALL hacer de cabecera del sitio y la navegación principal SHALL aparecer bajo él, de modo que el nombre del sitio se muestre una sola vez.

#### Scenario: Título único en la portada
- **WHEN** se visita `/`
- **THEN** el nombre del sitio aparece una sola vez, como título de la página, y la navegación principal está justo debajo

#### Scenario: Navegación de la portada accesible
- **WHEN** un lector de pantalla recorre los puntos de referencia de la portada
- **THEN** encuentra la navegación principal con su nombre accesible

### Requirement: Enlace actual distinguible
En la navegación, el enlace de la sección actual MUST marcarse para tecnologías de asistencia y SHALL tener un aspecto visual distinto del de un enlace con el puntero encima.

#### Scenario: Puntero sobre otro enlace
- **WHEN** en `/posts/` el puntero pasa por encima del enlace "Search"
- **THEN** el enlace "Posts" sigue siendo reconocible como el actual y no se confunde con "Search"
