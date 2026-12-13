# Spec Delta

## MODIFIED Requirements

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
