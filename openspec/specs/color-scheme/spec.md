# color-scheme Specification

## Purpose

Ofrecer temas claro, sepia y oscuro de la estética de papel y tinta, que respeten la preferencia del lector sin parpadeos.

## Requirements

### Requirement: Modo según preferencia del sistema
En la primera visita, si el tema por defecto configurado es automático, el sitio SHALL usar el modo oscuro si el sistema del lector lo prefiere y el claro en caso contrario. Con otro tema por defecto, la primera visita MUST usar ese tema sea cual sea la preferencia del sistema.

#### Scenario: Sistema en oscuro
- **WHEN** un lector sin preferencia guardada visita el sitio con el sistema en modo oscuro y el tema por defecto automático
- **THEN** la página se muestra en modo oscuro

#### Scenario: Tema por defecto fijo
- **WHEN** el tema por defecto es claro y un lector sin preferencia guardada visita el sitio con el sistema en oscuro
- **THEN** la página se muestra en modo claro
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

### Requirement: Funcionamiento sin JavaScript
Sin JavaScript, el sitio SHALL usar el tema por defecto configurado, y seguir la preferencia del sistema cuando ese tema es automático. El selector MUST ocultarse.

#### Scenario: JavaScript desactivado
- **WHEN** se visita el sitio con JavaScript desactivado, el sistema en oscuro y el tema por defecto automático
- **THEN** la página se muestra en oscuro y no aparece el selector

#### Scenario: JavaScript desactivado con sepia por defecto
- **WHEN** se visita el sitio con JavaScript desactivado y el tema por defecto sepia
- **THEN** la página se muestra en sepia y no aparece el selector
### Requirement: Tema sepia
Además de los modos claro y oscuro, el sitio SHALL ofrecer un tema sepia para lectura: fondo cálido de papel envejecido y tinta marrón oscura, aplicado a todo el sitio, incluidos los bloques de código, la búsqueda y las fórmulas. El tema sepia solo se activa por elección del lector o cuando es el tema por defecto configurado.

#### Scenario: Elegir sepia
- **WHEN** el lector elige el tema sepia con el selector
- **THEN** el fondo, el texto, los enlaces, los bloques de código y las tablas pasan a los colores del tema sepia sin recargar la página

#### Scenario: Sepia no se elige automáticamente
- **WHEN** el tema por defecto es automático y un lector sin preferencia guardada visita el sitio con cualquier preferencia de sistema
- **THEN** la página se muestra en modo claro u oscuro, nunca en sepia
### Requirement: Estado automático
Un lector sin preferencia guardada SHALL estar en el estado por defecto: la página usa el tema por defecto configurado y, si es automático, usa el modo oscuro cuando el sistema lo prefiere y el claro en caso contrario, y MUST seguir los cambios de la preferencia del sistema mientras la página está abierta. Elegir el estado por defecto en el selector MUST borrar la preferencia guardada.

#### Scenario: Cambio del sistema con la página abierta
- **WHEN** el lector está en estado automático y cambia su sistema de claro a oscuro con la página abierta
- **THEN** la página pasa a modo oscuro sin recargar

#### Scenario: Volver a automático
- **WHEN** el lector que había elegido sepia vuelve al estado automático y recarga la página con el sistema en oscuro
- **THEN** la página se muestra en modo oscuro

#### Scenario: Volver al tema por defecto
- **WHEN** el tema por defecto es sepia y el lector que había elegido oscuro vuelve al estado por defecto y recarga la página
- **THEN** la página se muestra en sepia y no queda ninguna preferencia guardada

### Requirement: Tema por defecto configurable
La configuración SHALL ofrecer un tema por defecto con los valores automático, claro, sepia u oscuro, y su valor por defecto MUST ser automático. Es el tema de un lector sin preferencia guardada; con automático se resuelve según la preferencia del sistema.

#### Scenario: Sepia por defecto
- **WHEN** el tema por defecto es sepia y un lector sin preferencia guardada visita el sitio con el sistema en oscuro
- **THEN** la página se muestra en sepia

#### Scenario: Configuración sin cambiar
- **WHEN** no se modifica el tema por defecto
- **THEN** el sitio se comporta como con el tema por defecto automático

#### Scenario: Valor inválido
- **WHEN** se asigna al tema por defecto un valor que no es automático, claro, sepia ni oscuro
- **THEN** la comprobación de tipos del proyecto falla

### Requirement: Selector de tema en el pie
Cuando el selector está activado en la configuración, el pie SHALL incluir un grupo de opciones con nombre accesible y manejable con el teclado, que permite elegir directamente el estado por defecto, claro, sepia u oscuro. La opción actual MUST marcarse visualmente y para tecnologías de asistencia.

#### Scenario: Elección directa
- **WHEN** un lector en estado automático elige oscuro en el pie con el teclado
- **THEN** la página pasa a oscuro sin pasar por claro ni sepia, y la opción oscuro queda marcada como actual

#### Scenario: Fuera de la cabecera
- **WHEN** se visita cualquier página con el selector activado
- **THEN** la cabecera y la navegación principal no contienen el selector de tema

### Requirement: Nombre del estado por defecto
En el selector, el estado por defecto MUST llamarse «automático» si el tema por defecto es automático y «por defecto» en otro caso, y su nombre accesible MUST indicar entonces qué tema es.

#### Scenario: Opción por defecto con tema fijo
- **WHEN** el tema por defecto es sepia y un lector sin preferencia guardada mira el selector
- **THEN** la opción por defecto se llama «por defecto», su nombre accesible indica que es sepia y es la opción marcada como actual

### Requirement: Elección de tema recordada
Una elección explícita (claro, sepia u oscuro) MUST recordarse entre visitas y prevalecer sobre la preferencia del sistema y el tema por defecto.

#### Scenario: Cambio manual recordado
- **WHEN** el lector cambia a modo claro y recarga la página
- **THEN** la página se muestra en modo claro aunque el sistema prefiera el oscuro

#### Scenario: Sepia recordado
- **WHEN** el lector elige sepia y abre otra página del sitio
- **THEN** la nueva página se muestra en sepia
