# color-scheme Specification

## Purpose

Ofrecer variantes clara y oscura de la estética de papel y tinta, que respeten la preferencia del lector sin parpadeos.

## Requirements

### Requirement: Modo según preferencia del sistema
En la primera visita, el sitio SHALL usar el modo oscuro si el sistema del lector lo prefiere y el claro en caso contrario.

#### Scenario: Sistema en oscuro
- **WHEN** un lector sin preferencia guardada visita el sitio con el sistema en modo oscuro
- **THEN** la página se muestra en modo oscuro

### Requirement: Selector de modo persistente
Cuando el selector está activado en la configuración, la cabecera SHALL incluir un control accesible por teclado que alterna entre claro y oscuro; la elección MUST recordarse entre visitas y prevalecer sobre la preferencia del sistema.

#### Scenario: Cambio manual recordado
- **WHEN** el lector cambia a modo claro y recarga la página
- **THEN** la página se muestra en modo claro aunque el sistema prefiera el oscuro

### Requirement: Sin parpadeo al cargar
La página MUST pintarse desde el primer fotograma en el modo que corresponda, sin mostrar brevemente el modo contrario.

#### Scenario: Recarga en modo oscuro
- **WHEN** el lector con modo oscuro guardado recarga una página
- **THEN** no se ve ningún destello del fondo claro

### Requirement: Legibilidad en ambos modos
Texto, enlaces, fórmulas, código, tablas y entornos de teorema SHALL mantener un contraste mínimo WCAG AA en los dos modos.

#### Scenario: Fórmulas en oscuro
- **WHEN** un post con fórmulas se muestra en modo oscuro
- **THEN** las fórmulas se ven en color claro sobre el fondo oscuro con contraste AA

### Requirement: Funcionamiento sin JavaScript
Sin JavaScript, el sitio SHALL seguir la preferencia del sistema y el selector MUST ocultarse.

#### Scenario: JavaScript desactivado
- **WHEN** se visita el sitio con JavaScript desactivado y el sistema en oscuro
- **THEN** la página se muestra en oscuro y no aparece el selector
