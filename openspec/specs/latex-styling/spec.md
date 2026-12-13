# latex-styling Specification

## Purpose

Dar a todas las páginas del sitio la apariencia tipográfica y de maquetación de un documento LaTeX de clase `article`.

## Requirements

### Requirement: Tipografía Latin Modern autoalojada
El texto SHALL componerse en Latin Modern Roman (regular, cursiva, negrita, negrita cursiva y versalitas) y el código en Latin Modern Mono, servidas desde el propio sitio sin peticiones a dominios de terceros.

#### Scenario: Fuentes locales
- **WHEN** se carga cualquier página
- **THEN** todas las fuentes se descargan desde el mismo origen y el cuerpo se muestra en Latin Modern Roman

#### Scenario: Licencia incluida
- **WHEN** se inspecciona la carpeta de fuentes publicada
- **THEN** contiene el texto de la licencia GUST Font License

### Requirement: Medida y composición del párrafo
El cuerpo del texto SHALL tener una medida máxima equivalente a la de `article` (unos 38em), ir justificado con división silábica según el idioma del documento y separar párrafos con sangría de primera línea en lugar de espacio vertical, excepto el primer párrafo tras un título.

#### Scenario: Párrafos consecutivos
- **WHEN** un post contiene dos párrafos seguidos tras un encabezado
- **THEN** el primero no tiene sangría, el segundo sí, y no hay espacio vertical extra entre ellos

#### Scenario: Pantalla estrecha
- **WHEN** el ancho de la ventana es menor que la medida
- **THEN** el texto se adapta al ancho sin desbordamiento horizontal

### Requirement: Encabezados numerados
En los documentos de clase `article`, los encabezados de sección del contenido SHALL mostrar numeración jerárquica automática (1, 1.1, 1.1.1) con tamaños y pesos equivalentes a `\section`, `\subsection` y `\subsubsection`. La numeración de las clases `report` y `letter` la define la capability `document-classes`.

#### Scenario: Secciones anidadas
- **WHEN** un post `article` tiene dos `##` y bajo el segundo un `###`
- **THEN** se muestran como "1", "2" y "2.1"

### Requirement: Cabecera de título
Cada documento de clase `article` SHALL comenzar con una cabecera centrada estilo `\maketitle`: título grande y, debajo, autor y fecha; si tiene descripción, SHALL mostrarse a continuación como resumen con el rótulo "Resumen"/"Abstract" en negrita centrado y márgenes reducidos. La cabecera de `report` y `letter` la define la capability `document-classes`.

#### Scenario: Post con descripción
- **WHEN** se visita un post `article` con `description`
- **THEN** aparece el título centrado, autor, fecha y un bloque de resumen rotulado

### Requirement: Índice de contenidos
Cuando el índice está activado en la configuración, cada documento `article` o `report` con al menos dos secciones de primer nivel SHALL mostrar tras el resumen un índice con las secciones numeradas, sangrado por nivel y con puntos guía hasta el margen derecho, cada entrada enlazada a su sección, salvo que defina `hideToc: true`. Las cartas no muestran índice.

#### Scenario: Índice por defecto
- **WHEN** un post `article` sin `hideToc` tiene tres secciones
- **THEN** aparece el índice rotulado con tres entradas numeradas que enlazan a sus anclas

#### Scenario: Índice oculto en un post
- **WHEN** un post define `hideToc: true`
- **THEN** no se muestra el índice

#### Scenario: Post corto
- **WHEN** un post tiene una sola sección o ninguna
- **THEN** no se muestra el índice

#### Scenario: Carta
- **WHEN** un post `letter` tiene tres secciones
- **THEN** no se muestra el índice

### Requirement: Tablas estilo booktabs
Las tablas del contenido SHALL mostrarse sin líneas verticales, con regla gruesa superior e inferior y regla fina bajo la cabecera.

#### Scenario: Tabla Markdown
- **WHEN** un post incluye una tabla Markdown
- **THEN** se muestra con tres reglas horizontales y sin bordes verticales

### Requirement: Bloques de código
Los bloques de código SHALL mostrarse en fuente monoespaciada con resaltado sobrio que siga el modo de color, y MUST admitir nombre de fichero como rótulo, líneas resaltadas y marcas de diff (añadido/eliminado) indicadas en el Markdown.

#### Scenario: Nombre de fichero y línea resaltada
- **WHEN** un bloque se escribe como ```` ```js title="main.js" {2} ````
- **THEN** se muestra con el rótulo "main.js" y la segunda línea resaltada

#### Scenario: Diff
- **WHEN** una línea del bloque termina con el comentario `// [!code ++]`
- **THEN** la línea se marca como añadida y el comentario no se muestra

### Requirement: Copiar código
Cada bloque de código SHALL ofrecer un botón accesible por teclado que copia su contenido al portapapeles e informa del resultado; sin JavaScript, el botón MUST ocultarse.

#### Scenario: Copiar
- **WHEN** el lector pulsa "Copiar" en un bloque
- **THEN** el contenido queda en el portapapeles y el botón indica "Copiado" durante unos segundos

### Requirement: Citas, listas y notas al pie
Las citas en bloque SHALL mostrarse con márgenes laterales como `quote`, las listas con viñetas tipográficas y las notas al pie numeradas en superíndice, listadas al final tras una regla corta.

#### Scenario: Nota al pie
- **WHEN** un post usa la sintaxis `[^1]`
- **THEN** aparece un superíndice enlazado y la nota al final, precedida de una regla corta

### Requirement: Estructura común del sitio
Todas las páginas SHALL compartir una cabecera con el nombre del sitio en versalitas y la navegación (posts, libros si hay alguno publicado, etiquetas, archivo y búsqueda si están activados, y páginas), y un pie discreto, manteniendo la estética del documento.

#### Scenario: Navegación visible
- **WHEN** se visita cualquier página
- **THEN** la cabecera muestra el nombre del sitio en versalitas enlazado a la portada y los enlaces de navegación

#### Scenario: Sin libros
- **WHEN** no hay ningún libro publicado
- **THEN** la navegación no muestra el enlace "Libros"

### Requirement: Ayudas de navegación
Cada página SHALL empezar con un enlace "Saltar al contenido" visible al recibir el foco, y todo elemento interactivo MUST mostrar un indicador de foco visible. Cada post SHALL incluir un enlace "Volver arriba" al final y, cuando el botón volver está activado, un enlace "Volver" al principio que lleva a la página anterior o, si no la hay, a la lista de posts.

#### Scenario: Navegación por teclado
- **WHEN** el lector pulsa Tab al cargar una página
- **THEN** aparece el enlace "Saltar al contenido" y al activarlo el foco pasa al contenido principal

#### Scenario: Volver sin historial
- **WHEN** se abre un post directamente desde un enlace externo y se pulsa "Volver"
- **THEN** se navega a `/posts/`

### Requirement: Logotipos TeX y LaTeX
El tema SHALL ofrecer un componente para el contenido MDX que dibuje los logotipos "TeX" y "LaTeX" con sus desplazamientos tipográficos característicos, legibles como texto plano por lectores de pantalla.

#### Scenario: Logotipo en un post
- **WHEN** un post MDX usa el componente del logotipo LaTeX
- **THEN** se muestra el logotipo con la "A" elevada y la "E" rebajada, y su texto accesible es "LaTeX"
