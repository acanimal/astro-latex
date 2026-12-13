# Spec Delta

## MODIFIED Requirements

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
