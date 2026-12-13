# site-configuration Specification

## Purpose

Permitir personalizar el sitio y activar o desactivar sus funcionalidades opcionales desde un único fichero de configuración.

## Requirements

### Requirement: Configuración centralizada
Los datos del sitio (URL, título, autor, descripción, idioma, zona horaria, imagen social por defecto, posts por página y en portada, clase de documento por defecto de los posts, inclusión de capítulos de libro en recientes, perfiles sociales, servicios para compartir y URL de edición) SHALL definirse en un único fichero de configuración tipado.

#### Scenario: Cambiar el título
- **WHEN** se cambia el título en la configuración y se reconstruye
- **THEN** el nuevo título aparece como título de la portada, en la cabecera corrida de las páginas interiores que muestran el nombre del sitio, en `<title>`, en el RSS y en las imágenes sociales

#### Scenario: Valor inválido
- **WHEN** se asigna un tipo incorrecto a una opción (por ejemplo, texto en posts por página)
- **THEN** la comprobación de tipos del proyecto falla

#### Scenario: Clase por defecto
- **WHEN** se configura `report` como clase por defecto de los posts y se reconstruye
- **THEN** los posts sin `documentclass` se maquetan como `report`

#### Scenario: Capítulos en recientes por defecto
- **WHEN** no se modifica la opción de capítulos en recientes
- **THEN** la portada no muestra capítulos

### Requirement: Funcionalidades activables
La configuración SHALL ofrecer interruptores para búsqueda, archivo, imágenes sociales dinámicas, enlace a la fuente, botón volver, índice de contenidos y selector de tema (claro, sepia y oscuro), todos activados por defecto salvo el enlace a la fuente. También SHALL permitir elegir el tema por defecto, que vale automático si no se cambia.

#### Scenario: Valores por defecto
- **WHEN** no se modifica ningún interruptor
- **THEN** están disponibles búsqueda, archivo, imágenes dinámicas, botón volver, índice y selector de tema, el tema por defecto es automático y no se muestra el enlace a la fuente

### Requirement: Desactivar una funcionalidad la elimina por completo
Una funcionalidad desactivada MUST desaparecer del sitio construido: sin rutas, sin enlaces en la navegación, sin entradas en el sitemap y sin recursos asociados.

#### Scenario: Archivo desactivado
- **WHEN** el archivo está desactivado
- **THEN** no existe `/archives/`, la navegación no lo enlaza y el sitemap no lo incluye

#### Scenario: Búsqueda desactivada
- **WHEN** la búsqueda está desactivada
- **THEN** no existe `/search/`, no se genera índice de búsqueda y la navegación no la enlaza

#### Scenario: Selector de modo desactivado
- **WHEN** el selector de modo está desactivado
- **THEN** el sitio sigue la preferencia del sistema y no muestra el selector
