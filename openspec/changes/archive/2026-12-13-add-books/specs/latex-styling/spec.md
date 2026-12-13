# Spec Delta

## MODIFIED Requirements

### Requirement: Estructura común del sitio
Todas las páginas SHALL compartir una cabecera con el nombre del sitio en versalitas y la navegación (posts, libros si hay alguno publicado, etiquetas, archivo y búsqueda si están activados, y páginas), y un pie discreto, manteniendo la estética del documento.

#### Scenario: Navegación visible
- **WHEN** se visita cualquier página
- **THEN** la cabecera muestra el nombre del sitio en versalitas enlazado a la portada y los enlaces de navegación

#### Scenario: Sin libros
- **WHEN** no hay ningún libro publicado
- **THEN** la navegación no muestra el enlace "Libros"
