# Spec Delta

## ADDED Requirements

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

## REMOVED Requirements

### Requirement: Selector de modo persistente
**Reason**: El control cíclico de la cabecera se leía como un enlace más y escondía sepia y oscuro tras varios pasos.
**Migration**: Lo sustituyen «Selector de tema en el pie», «Nombre del estado por defecto» y «Elección de tema recordada»; el nuevo selector permite elegir cada estado directamente y conserva los nombres, la persistencia y la preferencia guardada.
