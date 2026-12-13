# Spec Delta

## MODIFIED Requirements

### Requirement: Numeración compartida por post
Los entornos tipo teorema SHALL numerarse automáticamente con un contador único compartido entre todos los tipos. En `article` y `letter` el contador es por documento y empieza en 1. En `report` se reinicia en cada capítulo y se rotula N.k. En los capítulos de libro empieza en 1 en cada capítulo y se rotula N.k (X.k en apéndices), y en los capítulos de prólogo se rotula k.

#### Scenario: Secuencia mixta
- **WHEN** un post `article` contiene Definición, Teorema y Lema en ese orden
- **THEN** se rotulan "Definición 1", "Teorema 2" y "Lema 3"

#### Scenario: Numeración por capítulo
- **WHEN** un post `report` tiene un Teorema en el capítulo 1 y una Definición y un Lema en el capítulo 2
- **THEN** se rotulan "Teorema 1.1", "Definición 2.1" y "Lema 2.2"

#### Scenario: Capítulo de libro
- **WHEN** el capítulo 3 de un libro contiene un Teorema y un Lema, y el apéndice B una Definición
- **THEN** se rotulan "Teorema 3.1", "Lema 3.2" y "Definición B.1"
