# Spec Delta

## MODIFIED Requirements

### Requirement: Numeración compartida por post
Los entornos tipo teorema SHALL numerarse automáticamente con un contador único compartido entre todos los tipos. En `article` y `letter` el contador es por documento y empieza en 1. En `report` se reinicia en cada capítulo y se rotula como N.k, donde N es el número de capítulo.

#### Scenario: Secuencia mixta
- **WHEN** un post `article` contiene Definición, Teorema y Lema en ese orden
- **THEN** se rotulan "Definición 1", "Teorema 2" y "Lema 3"

#### Scenario: Numeración por capítulo
- **WHEN** un post `report` tiene un Teorema en el capítulo 1 y una Definición y un Lema en el capítulo 2
- **THEN** se rotulan "Teorema 1.1", "Definición 2.1" y "Lema 2.2"
