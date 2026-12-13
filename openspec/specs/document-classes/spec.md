# document-classes Specification

## Purpose

Permitir que cada post o página declare una clase de documento LaTeX (`article`, `report` o `letter`) y sus opciones, y maquetarlo según esa clase, incluida la opción `twocolumn` al imprimir.

## Requirements

### Requirement: Clase de documento por post o página
Un post o una página SHALL poder declarar `documentclass` con el valor `article`, `report` o `letter`. El documento se maqueta según la clase declarada. Un post que no la declara usa la clase por defecto de la configuración del sitio.

#### Scenario: Post sin clase
- **WHEN** un post no define `documentclass` y la clase por defecto es `article`
- **THEN** el post se muestra exactamente igual que antes de este cambio

#### Scenario: Clase declarada
- **WHEN** un post define `documentclass: report`
- **THEN** el post se maqueta con la clase `report`, aunque la clase por defecto sea `article`

#### Scenario: Clase desconocida
- **WHEN** un post define `documentclass: book`
- **THEN** la build falla indicando el fichero, el campo `documentclass` y los valores admitidos

### Requirement: Páginas sin clase conservan su aspecto
Una página sin `documentclass` SHALL mostrarse como hasta ahora: título simple y secciones sin numerar. Una página con clase declarada SHALL maquetarse según esa clase, con el autor del sitio como autor y sin fecha (salvo la fecha opcional de una carta).

#### Scenario: Página sin clase
- **WHEN** `about.md` no define `documentclass`
- **THEN** `/about/` muestra su título y secciones sin numerar, como antes

#### Scenario: Página article
- **WHEN** una página define `documentclass: article`
- **THEN** muestra la cabecera centrada con título y autor del sitio, sin fecha, y sus secciones numeradas

### Requirement: Opciones de clase
Un post o una página SHALL poder declarar `classoptions` como lista de opciones. La única opción admitida es `twocolumn`, y solo con las clases `article` y `report`. Cualquier otra opción o combinación MUST hacer fallar la build con un mensaje que indique el fichero y el motivo.

#### Scenario: twocolumn con letter
- **WHEN** un post define `documentclass: letter` y `classoptions: [twocolumn]`
- **THEN** la build falla indicando que `twocolumn` no está disponible para `letter`

#### Scenario: Opción desconocida
- **WHEN** un post define `classoptions: [twoside]`
- **THEN** la build falla indicando la opción no admitida

### Requirement: Portada de report
Un documento `report` SHALL comenzar con una portada centrada (título, autor y fecha) que ocupa casi toda la altura de la ventana, seguida del resumen si existe. Al imprimir, la portada y el resumen MUST ocupar su propia página.

#### Scenario: Report en pantalla
- **WHEN** se visita un post `report` con `description`
- **THEN** la portada llena casi toda la ventana y el resumen aparece debajo

#### Scenario: Report impreso
- **WHEN** se imprime un post `report`
- **THEN** la primera página contiene solo la portada y el resumen

### Requirement: Capítulos en report
En un documento `report`, cada encabezado `##` SHALL mostrarse como capítulo: una línea con el rótulo "Capítulo N" (en el idioma del sitio) sobre el título en tamaño grande. Los `###` se numeran N.1 y los `####` N.1.1. Al imprimir, cada capítulo MUST empezar en página nueva.

#### Scenario: Capítulos y secciones
- **WHEN** un post `report` tiene `## Primos`, `### Definición` y `## Congruencias`
- **THEN** se muestran "Capítulo 1 / Primos", "1.1 Definición" y "Capítulo 2 / Congruencias"

#### Scenario: Sitio en inglés
- **WHEN** el idioma del sitio es inglés
- **THEN** el rótulo es "Chapter 1"

### Requirement: Índice de report
El índice de un documento `report` SHALL listar los capítulos con su número y en negrita, sin puntos guía, y las secciones sangradas debajo con numeración N.1 y puntos guía. Se aplican las mismas condiciones de aparición que en `article`. Al imprimir, el índice MUST empezar en página nueva.

#### Scenario: Índice con capítulos
- **WHEN** un post `report` tiene dos capítulos, el primero con una sección
- **THEN** el índice muestra "1" en negrita, "1.1" sangrada con puntos guía y "2" en negrita

### Requirement: Cabecera de carta
Un documento `letter` SHALL mostrar el remitente (`address`, multilínea) y la fecha alineados a la derecha, el destinatario (`recipient`) a la izquierda si existe, y el título como línea de asunto en negrita. La fecha es la de publicación en posts y el campo opcional `date` en páginas. No muestra cabecera centrada, resumen ni índice.

#### Scenario: Carta completa
- **WHEN** un post `letter` define `address`, `recipient` y `title: Sobre este blog`
- **THEN** se muestran el remitente y la fecha a la derecha, el destinatario a la izquierda y "Sobre este blog" en negrita como asunto

#### Scenario: Página carta sin fecha
- **WHEN** una página `letter` no define `date`
- **THEN** la cabecera se muestra sin fecha

### Requirement: Saludo, despedida y firma
Un documento `letter` SHALL abrir con el saludo (`opening`) y cerrar con la despedida (`closing`) y la firma (`signature`). Si faltan, el saludo y la despedida toman valores por defecto en el idioma del sitio y la firma toma el autor del documento. Las secciones de una carta no se numeran.

#### Scenario: Valores por defecto
- **WHEN** un post `letter` en un sitio en inglés no define `opening`, `closing` ni `signature`
- **THEN** empieza con "Dear reader," y termina con "Yours sincerely," y el nombre del autor

#### Scenario: Secciones sin numerar
- **WHEN** una carta contiene un `##`
- **THEN** el encabezado se muestra sin número

### Requirement: Campos de carta solo en letter
Los campos `address`, `recipient`, `opening`, `closing` y `signature` SHALL ser válidos solo con `documentclass: letter`. Usarlos con otra clase MUST hacer fallar la build indicando el fichero y el campo.

#### Scenario: Campo de carta en article
- **WHEN** un post `article` define `opening`
- **THEN** la build falla indicando que `opening` solo es válido en la clase `letter`

### Requirement: Dos columnas al imprimir
Con la opción `twocolumn`, al imprimir el documento SHALL componer el cuerpo en dos columnas, con la cabecera o portada, el resumen y el índice a todo el ancho. En pantalla el documento MUST mostrarse en una sola columna, igual que sin la opción.

#### Scenario: Pantalla
- **WHEN** se visita un post con `classoptions: [twocolumn]`
- **THEN** el cuerpo se muestra en una sola columna

#### Scenario: Impresión
- **WHEN** se imprime ese post
- **THEN** el título y el resumen ocupan todo el ancho y el cuerpo se reparte en dos columnas

### Requirement: Contenido ancho en dos columnas
Al imprimir con `twocolumn`, los bloques de código, las fórmulas en bloque y las tablas SHALL adaptarse al ancho de la columna sin desbordarla ni recortar contenido.

#### Scenario: Línea de código larga
- **WHEN** un post `twocolumn` tiene una línea de código más ancha que la columna y se imprime
- **THEN** la línea continúa en la siguiente sin salirse de la columna
