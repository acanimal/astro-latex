# site-search Specification

## Purpose

Permitir buscar texto en todos los posts publicados desde el propio sitio estático, sin servidor ni servicios externos.

## Requirements

### Requirement: Página de búsqueda
Cuando la búsqueda está activada, el sitio SHALL publicar `/search/` con una caja de búsqueda que muestra, mientras se escribe, los posts publicados cuyo título o contenido coinciden, con título enlazado y un fragmento con los términos resaltados.

#### Scenario: Resultado encontrado
- **WHEN** el lector escribe "Fourier" en `/search/` y un post publicado contiene esa palabra
- **THEN** aparece el post en los resultados con un fragmento donde "Fourier" está resaltado

#### Scenario: Sin resultados
- **WHEN** ningún post coincide con la búsqueda
- **THEN** se muestra un mensaje indicando que no hay resultados, en el idioma del sitio

### Requirement: Índice limitado a contenido publicado
El índice de búsqueda MUST contener solo el cuerpo de posts publicados; borradores, posts programados, cabeceras, pies y listados MUST quedar fuera.

#### Scenario: Borrador excluido
- **WHEN** un borrador contiene la palabra "secreto" y se busca "secreto" en el sitio de producción
- **THEN** no aparece ningún resultado

### Requirement: Búsqueda sin servidor
La búsqueda SHALL funcionar sirviendo únicamente los ficheros estáticos generados por la build, con la consulta enviada a la URL (`/search/?q=...`) para poder compartirla.

#### Scenario: Consulta compartida
- **WHEN** se abre `/search/?q=teorema`
- **THEN** la caja aparece rellena con "teorema" y se muestran sus resultados

### Requirement: Estética coherente
La caja y los resultados de búsqueda SHALL usar la tipografía, los colores y los modos claro/oscuro del tema.

#### Scenario: Modo oscuro
- **WHEN** se usa la búsqueda en modo oscuro
- **THEN** caja y resultados se muestran con los colores oscuros del tema en Latin Modern
