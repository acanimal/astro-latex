# Spec Delta

## ADDED Requirements

### Requirement: Tema sepia
Además de los modos claro y oscuro, el sitio SHALL ofrecer un tema sepia para lectura: fondo cálido de papel envejecido y tinta marrón oscura, aplicado a todo el sitio, incluidos los bloques de código, la búsqueda y las fórmulas. El tema sepia solo se activa por elección del lector.

#### Scenario: Elegir sepia
- **WHEN** el lector elige el tema sepia con el selector
- **THEN** el fondo, el texto, los enlaces, los bloques de código y las tablas pasan a los colores del tema sepia sin recargar la página

#### Scenario: Sepia no se elige automáticamente
- **WHEN** un lector sin preferencia guardada visita el sitio con cualquier preferencia de sistema
- **THEN** la página se muestra en modo claro u oscuro, nunca en sepia

### Requirement: Estado automático
Un lector sin preferencia guardada SHALL estar en estado automático: la página usa el modo oscuro si el sistema lo prefiere y el claro en caso contrario, y MUST seguir los cambios de la preferencia del sistema mientras la página está abierta. Elegir el estado automático en el selector MUST borrar la preferencia guardada.

#### Scenario: Cambio del sistema con la página abierta
- **WHEN** el lector está en estado automático y cambia su sistema de claro a oscuro con la página abierta
- **THEN** la página pasa a modo oscuro sin recargar

#### Scenario: Volver a automático
- **WHEN** el lector que había elegido sepia vuelve al estado automático y recarga la página con el sistema en oscuro
- **THEN** la página se muestra en modo oscuro

## MODIFIED Requirements

### Requirement: Selector de modo persistente
Cuando el selector está activado en la configuración, la cabecera SHALL incluir un control accesible por teclado que recorre, en este orden, los estados automático, claro, sepia y oscuro, y vuelve a automático. El control MUST mostrar el estado actual y su nombre accesible MUST indicar el estado actual y el siguiente. Una elección explícita (claro, sepia u oscuro) MUST recordarse entre visitas y prevalecer sobre la preferencia del sistema.

#### Scenario: Cambio manual recordado
- **WHEN** el lector cambia a modo claro y recarga la página
- **THEN** la página se muestra en modo claro aunque el sistema prefiera el oscuro

#### Scenario: Recorrido completo
- **WHEN** un lector en estado automático activa el selector cuatro veces con el teclado
- **THEN** pasa por claro, sepia y oscuro, vuelve a automático, y en cada paso la etiqueta visible muestra el estado actual

#### Scenario: Sepia recordado
- **WHEN** el lector elige sepia y abre otra página del sitio
- **THEN** la nueva página se muestra en sepia

### Requirement: Sin parpadeo al cargar
La página MUST pintarse desde el primer fotograma en el tema que corresponda (claro, sepia u oscuro), sin mostrar brevemente otro tema.

#### Scenario: Recarga en modo oscuro
- **WHEN** el lector con modo oscuro guardado recarga una página
- **THEN** no se ve ningún destello del fondo claro

#### Scenario: Recarga en sepia
- **WHEN** el lector con el tema sepia guardado recarga una página
- **THEN** no se ve ningún destello del fondo claro ni del oscuro

### Requirement: Legibilidad en todos los temas
Texto, enlaces, fórmulas, código, tablas y entornos de teorema SHALL mantener un contraste mínimo WCAG AA en los temas claro, sepia y oscuro.

#### Scenario: Fórmulas en oscuro
- **WHEN** un post con fórmulas se muestra en modo oscuro
- **THEN** las fórmulas se ven en color claro sobre el fondo oscuro con contraste AA

#### Scenario: Código en sepia
- **WHEN** un post con bloques de código resaltados se muestra en sepia
- **THEN** cada color del código, incluidos los comentarios y las líneas resaltadas, tiene contraste AA con su fondo

## RENAMED Requirements

- FROM: `### Requirement: Legibilidad en ambos modos`
- TO: `### Requirement: Legibilidad en todos los temas`
