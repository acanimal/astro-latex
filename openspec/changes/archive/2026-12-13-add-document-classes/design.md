# Design

## Context

Motivación y alcance: ver `proposal.md`. Requisitos: ver `specs/document-classes/spec.md` y los deltas de `latex-styling`, `math-and-theorems` y `site-configuration`.

Estado actual relevante:

- `src/layouts/Post.astro` monta una estructura fija: `header.maketitle` → `section.abstract` → `TOC` → `div.prose.numbered.post-body`.
- `src/pages/[...slug].astro` monta las páginas con un `h1.page-title` y un `.prose` sin numerar, sin cabecera ni resumen.
- La numeración es solo CSS. `.numbered` incrementa `sec`, `subsec` y `subsubsec` en `h2`, `h3` y `h4` (`latex.css`, sección de encabezados). `.post-body` reinicia `thm`, y cada `.thm` lo incrementa.
- `TOC.astro` calcula los mismos números en build ("1", "1.1"…). El CSS ya muestra las entradas de nivel 2 en negrita y sin puntos guía.
- Los esquemas Zod de `posts` y `pages` están en `src/content.config.ts`. Los posts ya usan un `.transform` para resolver la zona horaria y las fechas.
- Los tests (`node --test tests/`) cubren funciones puras de `src/lib/`.
- Convención del proyecto: comentarios, mensajes de error del esquema y README en inglés. El contenido de ejemplo también va en inglés.

## Goals / Non-Goals

**Goals:**
- Un único componente de documento compartido por posts y páginas, para que cada clase se implemente una sola vez.
- Que la mayor parte del trabajo sea CSS acotado por atributos de datos, sin plugins de remark/rehype nuevos.
- Validación cruzada del frontmatter en una función pura con tests.

**Non-Goals:**
- Paginación real en pantalla, encabezados o pies de página impresos (`fancyhdr`), ni opciones distintas de `twocolumn` (`twoside`, `11pt`…).
- Cambiar las imágenes sociales, el RSS o la búsqueda según la clase.

## Decisions

### 1. Clase y opciones como atributos de datos en `<article>`

`<article data-class="report" data-options="twocolumn">`. Todo el CSS específico se escribe como `[data-class="report"] …` y `[data-options~="twocolumn"] …`.

- *Por qué*: cero JavaScript. `~=` admite varias opciones en el futuro, y el CSS existente de `article` sigue valiendo sin tocarlo.
- *Alternativa descartada*: una hoja de estilos por clase cargada condicionalmente. Duplica la base y complica el orden de la cascada.
- Las páginas sin `documentclass` no llevan los atributos y siguen por la rama actual de `[...slug].astro`.

### 2. Componente `Document.astro` compartido

Nuevo `src/components/Document.astro` con props normalizadas: clase, opciones, título, autor, fecha y fecha de actualización opcionales, descripción, encabezados, si mostrar índice, campos de carta y estado de borrador. Recibe el contenido por slot. Decide la cabecera:

- `article`: el `maketitle` actual, extraído tal cual, más el resumen.
- `report`: un `div.titlepage` que agrupa el `maketitle` y el resumen. Así la regla de "portada y resumen en su propia página" es una sola declaración CSS.
- `letter`: el nuevo `Letterhead.astro` (remitente, fecha, destinatario, asunto como `h1`), el saludo antes del slot y el bloque despedida/firma después.

`Post.astro` pasa a delegar en `Document` y conserva lo propio de los posts (volver, pie con etiquetas, compartir, fuente, script de copiar). `[...slug].astro` usa `Document` solo si la página declara clase. El script de copiar código pasa a un sitio común para que también funcione en las páginas con clase.

- *Alternativa descartada*: un layout por clase (`Report.astro`, `Letter.astro`). Triplica el marcado común de posts y páginas.

### 3. Capítulos de `report` solo con CSS

La numeración de `report` coincide con la de `article`: `##`=N, `###`=N.1, `####`=N.1.1. Solo cambia la presentación del `h2`:

```css
[data-class="report"] .numbered h2::before {
  content: var(--chapter-label) " " counter(sec);
  display: block;
  /* \chaptername style */
}
```

`--chapter-label` se fija en el `<article>` desde `t("doc.chapter")`, como string CSS escapado. El `h2` sube a tamaño `\huge`.

- *Consecuencia*: `TOC.astro` no cambia su numeración. El índice de `report` es el mismo que el de `article`, más un salto de página al imprimir.
- *Alternativa descartada*: un plugin rehype que inyecte "Capítulo N" en el HTML. Es más complejo, y los encabezados ya usan contenido generado para el número.
- El `h2` de las notas al pie (`.footnotes h2`) se excluye: sin rótulo y sin salto de página.

### 4. Teoremas por capítulo con alcance de contadores CSS

En `report`, cada `h2` de `.post-body` hace `counter-reset: thm`, y `.thm-num::before` muestra `counter(sec) "." counter(thm)`. Los `.thm` son hermanos posteriores del `h2`, así que caen en el alcance del contador reiniciado. Un teorema anterior al primer capítulo se rotula "0.1", igual que en LaTeX.

- *Alternativa descartada*: numerar en build. Habría que recorrer el árbol MDX, y los componentes de teorema hoy no conocen su posición.

### 5. Esquema: fragmento común y validación cruzada pura

- `src/config.ts`: `export type DocumentClass = "article" | "report" | "letter"` y `POSTS.documentClass: DocumentClass` (por defecto `"article"`). El tipo vive en `config.ts` para no crear un ciclo de imports.
- `src/lib/document-class.ts`: constantes `DOCUMENT_CLASSES` y `CLASS_OPTIONS`, y una función `documentClassIssues(data)` que devuelve una lista de `{ path, message }`: `twocolumn` con `letter`, o campos de carta fuera de `letter`. Mensajes en inglés.
- `src/content.config.ts`: un objeto Zod compartido con `documentclass` (enum), `classoptions` (array de enum, por defecto `[]`), `address`, `recipient`, `opening`, `closing` y `signature` (strings opcionales), mezclado en `posts` y `pages`. Las issues se añaden con `ctx.addIssue` en el `transform` de posts y en un `superRefine` en pages. Posts resuelve `documentclass ?? POSTS.documentClass`. Pages lo deja `undefined` cuando falta, que significa "aspecto actual".
- `pages` gana `date` opcional (fecha de la carta), interpretada con `frontmatterDateToInstant` en la zona del sitio.
- El valor `book` no entra en el enum, así que Zod lo rechaza listando los valores válidos. Se añadirá en el cambio posterior.

### 6. Valores por defecto de la carta

`opening` y `closing` caen en `t("letter.opening")` y `t("letter.closing")` ("Dear reader," / "Yours sincerely,", "Estimado lector:" / "Atentamente,"). `signature` cae en el autor del documento: el autor del post, o `SITE.author` en páginas. `address` se muestra con `white-space: pre-line` para respetar el bloque multilínea YAML (`|`).

### 7. `twocolumn` solo en `@media print`

```css
@media print {
  [data-options~="twocolumn"] .post-body { columns: 2; column-gap: 1.5em; }
  [data-options~="twocolumn"] .post-body pre { white-space: pre-wrap; overflow-wrap: anywhere; }
  [data-options~="twocolumn"] .post-body table { font-size: 0.85em; overflow-wrap: anywhere; }
  [data-options~="twocolumn"] .katex-display { font-size: 0.9em; overflow: visible; }
  [data-options~="twocolumn"] :is(.thm, figure, .code-block) { break-inside: avoid; }
}
```

El índice, la cabecera y el resumen quedan fuera de `.post-body`, así que ocupan todo el ancho sin `column-span`. En `report` + `twocolumn`, los `h2` de capítulo llevan `column-span: all` además de `break-before: page`, como `\chapter` en un `report` a dos columnas.

- *Alternativa descartada*: `column-span: all` para todo el contenido ancho. El usuario lo rechazó porque corta el flujo en tramos.

## Risks / Trade-offs

- [Una fórmula en bloque más ancha que la columna no puede partirse, porque KaTeX no hace saltos de línea en display] → Se reduce un 10 % y el overflow queda visible. El README recomienda `aligned` o `multline` para fórmulas largas en posts `twocolumn`.
- [`break-before: page` dentro de multicolumna se respeta de forma desigual entre motores de impresión, mejor en Chromium que en Firefox] → En `report` + `twocolumn`, el `h2` con `column-span: all` sale del flujo de columnas, lo que mejora el soporte. Se verificará en Chromium y Firefox. Si Firefox falla, se acepta que el capítulo empiece en la misma página.
- [Un string CSS construido desde i18n podría romper el `content` si el rótulo tuviera comillas] → Se escapa con `JSON.stringify` al fijar `--chapter-label`.
- [Teorema anterior al primer capítulo rotulado "0.1"] → Comportamiento idéntico a LaTeX. Se documenta.
- [Refactorizar `Post.astro` puede alterar sin querer el HTML de `article`] → Antes del refactor se guarda el HTML generado de los posts de ejemplo y se compara con `diff` después. Solo se aceptan diferencias en los atributos `data-*` nuevos.

## Migration Plan

No hace falta migrar: todos los campos son opcionales y el valor por defecto reproduce el comportamiento actual. Para deshacerlo basta revertir el cambio. El contenido que haya empezado a usar los campos nuevos fallaría la validación y habría que quitarlos.
