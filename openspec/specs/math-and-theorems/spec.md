# math-and-theorems Specification

## Purpose

Permitir escribir matemáticas y entornos de teorema en los posts con resultado visual equivalente al de LaTeX, sin JavaScript en el navegador.

## Requirements

### Requirement: Fórmulas en línea y en bloque
Las expresiones entre `$...$` SHALL renderizarse como fórmulas en línea y las delimitadas por `$$...$$` como fórmulas centradas en bloque, tanto en Markdown como en MDX, generadas durante la build.

#### Scenario: Fórmula en línea
- **WHEN** un post contiene `$e^{i\pi} + 1 = 0$`
- **THEN** la página muestra la fórmula compuesta dentro del párrafo, sin depender de JavaScript del cliente

#### Scenario: Fórmula en bloque
- **WHEN** un post contiene un bloque `$$\int_0^1 x\,dx = \tfrac12$$`
- **THEN** la fórmula aparece centrada en su propia línea

### Requirement: Errores de sintaxis matemática visibles
Una fórmula con sintaxis TeX inválida MUST mostrarse resaltada con el código fuente en lugar de romper la build.

#### Scenario: Comando desconocido
- **WHEN** un post contiene `$\foo{x}$`
- **THEN** la build termina y la página muestra la expresión marcada como errónea

### Requirement: Entornos tipo teorema
El contenido MDX SHALL poder usar entornos Teorema, Lema, Corolario, Proposición, Definición, Observación y Ejemplo, que muestran el rótulo en negrita con su número, un título opcional entre paréntesis y el cuerpo en cursiva (teoremas, lemas, corolarios, proposiciones) o en redonda (definiciones, observaciones, ejemplos).

#### Scenario: Teorema con nombre
- **WHEN** un post usa un Teorema con título "Pitágoras"
- **THEN** se muestra "**Teorema 1** (Pitágoras)." seguido del enunciado en cursiva

#### Scenario: Definición
- **WHEN** un post usa una Definición
- **THEN** el rótulo va en negrita y el cuerpo en letra redonda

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

### Requirement: Demostraciones
El contenido MDX SHALL poder usar un entorno Demostración que empieza con "Demostración." en cursiva (o un título personalizado) y termina con el símbolo ∎ alineado a la derecha.

#### Scenario: Demostración simple
- **WHEN** un post incluye una Demostración tras un Teorema
- **THEN** se muestra el rótulo en cursiva, el texto y el símbolo ∎ en el margen derecho de la última línea

### Requirement: Rótulos según idioma
Los rótulos de los entornos SHALL mostrarse en el idioma configurado del sitio.

#### Scenario: Sitio en inglés
- **WHEN** el idioma configurado es inglés
- **THEN** los entornos se rotulan "Theorem", "Lemma", "Definition", "Proof", etc.
