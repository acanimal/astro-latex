# Design

## Context

El tema se define hoy con unas doce variables CSS en `src/styles/latex.css` (`--paper`, `--ink`, `--muted`, `--rule`, `--rule-light`, `--link`, `--code-bg`, `--mark`, `--diff-add`, `--diff-remove`, `--focus`, `--error`). Los valores claros están en `:root`. Los oscuros se repiten en `:root[data-theme="dark"]` y en `@media (prefers-color-scheme: dark) :root:not([data-theme])`, que es la alternativa sin JavaScript. Fuera de esos bloques no hay colores fijos: la búsqueda de Pagefind y los errores de KaTeX usan las mismas variables.

- Un script en línea en `src/layouts/Base.astro` fija `data-theme` antes del pintado a partir de `localStorage.theme` (`light` | `dark`) o de la preferencia del sistema. Con JavaScript, `data-theme` siempre tiene valor.
- `src/components/ThemeToggle.astro` es un botón binario con `aria-pressed`.
- Shiki recibe `themes: { light, dark }` con `defaultColor: false`, así que cada token lleva `--shiki-light` y `--shiki-dark`, y el CSS elige cuál usar.

Ver `proposal.md` para la motivación y `specs/color-scheme/spec.md` para los requisitos.

## Goals / Non-Goals

**Goals:**
- Añadir sepia reutilizando el mecanismo actual de variables y de `data-theme`, sin reorganizar el CSS.
- Que añadir un cuarto tema en el futuro consista en lo mismo: un bloque de variables, un tema de Shiki y una entrada en la lista de temas del selector.

**Non-Goals:**
- Lista de temas configurable por el autor del sitio: `FEATURES.themeToggle` sigue siendo un booleano.
- Estilos de impresión específicos por tema: la impresión usa el tema activo, como hoy (los navegadores omiten los fondos por defecto).
- Unificar la duplicación entre los bloques oscuros de `data-theme` y `@media`: queda como está.

## Decisions

### 1. Estado guardado: ausencia de clave = automático
`localStorage.theme` admite `light`, `sepia` o `dark`. El estado automático no se guarda: elegirlo borra la clave. Así las preferencias `light`/`dark` guardadas hoy siguen siendo válidas sin migración, y "sin clave" ya significa hoy "seguir al sistema".
*Alternativa descartada:* guardar `auto` explícitamente. Añade un valor más que validar y no aporta nada.

### 2. Dos atributos en `<html>`: tema resuelto y elección
El script previo al pintado fija:
- `data-theme`: el tema aplicado (`light` | `sepia` | `dark`). El CSS solo mira este atributo.
- `data-theme-choice`: la elección del lector (`auto` | `light` | `sepia` | `dark`). Solo lo usa el selector para su etiqueta y para saber si debe seguir al sistema.

Separarlos evita que el CSS tenga que conocer el estado automático, y que el selector tenga que volver a leer `localStorage`.
*Alternativa descartada:* un solo atributo con `auto`. Obligaría a duplicar en CSS la lógica de `prefers-color-scheme` también con JavaScript activo.

### 3. Sepia solo como bloque `[data-theme="sepia"]`
Sepia nunca viene del sistema, así que no necesita bloque `@media`: un único `:root[data-theme="sepia"]` con `color-scheme: light`. Paleta propuesta, comprobada con la fórmula de contraste WCAG:

| Variable | Valor | Contraste |
| --- | --- | --- |
| `--paper` | `#f4ecd8` | — |
| `--ink`, `--rule` | `#3b2f1e` | 11.1 sobre papel |
| `--muted` | `#6b5a42` | 5.6 sobre papel, 5.1 sobre código |
| `--rule-light` | `#cbbd9c` | decorativo |
| `--link`, `--focus` | `#7a3b12` | 7.3 sobre papel |
| `--code-bg` | `#ebe0c6` | — |
| `--mark` | `#ecdca0` | comentario 4.8 encima |
| `--diff-add` | `#d9e3bd` | comentario 5.0 encima |
| `--diff-remove` | `#efcfbd` | comentario 4.5 encima |
| `--error` | `#a3161a` | 6.6 sobre papel |

Los valores pueden ajustarse durante la implementación si la revisión visual lo pide, siempre que se mantenga AA (requisito "Legibilidad en todos los temas").

### 4. Tercer tema de Shiki
`latexSepia = makeTheme("latex-sepia", "light", {...})` en `src/lib/shiki-themes.ts`, con fondo `#ebe0c6`, texto `#3b2f1e`, comentario `#6b5a42`, cadena `#3f5a1f`, constante `#8a3500`, función y etiqueta `#1f4a78`, y tipo `#5e2f78`. Todos superan 4.5 sobre el fondo de código, sobre `--mark` y sobre las líneas de diff. Se registra como `themes: { light, dark, sepia }`. Con `defaultColor: false`, Shiki emite `--shiki-sepia*` y se añade una regla `:root[data-theme="sepia"] .astro-code(, span)` junto a las de oscuro.

### 5. Selector como botón cíclico
El orden fijo es `auto → light → sepia → dark → auto` y vive en una constante del componente. Al pulsar:
- se calcula la siguiente elección;
- se actualizan los dos atributos;
- se guarda la clave, o se borra si la elección es `auto`;
- se vuelve a pintar la etiqueta.

Se quita `aria-pressed`, que solo tiene sentido en un interruptor binario. El nombre accesible se compone con i18n: «Tema: sepia. Cambiar a oscuro» / "Theme: sepia. Switch to dark". La etiqueta visible es el nombre del estado actual. Cambia respecto a hoy, que muestra el modo al que se pasará; con cuatro estados, mostrar el actual es lo menos confuso.

### 6. Seguir al sistema en automático
El selector registra un listener `change` en `matchMedia("(prefers-color-scheme: dark)")`. Solo actúa si `data-theme-choice` es `auto`, y entonces actualiza `data-theme`. El listener vive en el script del componente, porque sin selector no hay estado automático gestionado por JavaScript: con `themeToggle` desactivado no se inyecta el script previo y el CSS `@media` ya sigue al sistema en vivo.

### 7. Textos i18n
Claves nuevas en `es` y `en`: `theme.auto`, `theme.sepia` y una plantilla `theme.label` con `{current}` y `{next}`. `theme.toggle` desaparece si deja de usarse. `theme.light` y `theme.dark` se mantienen.

## Risks / Trade-offs

- [El cambio de etiqueta (de «siguiente» a «actual») sorprende a quien ya conocía el botón] → El nombre accesible y un `title` nombran también el siguiente estado.
- [La paleta sepia se ve distinta según la pantalla y puede parecer «sucia»] → Revisión visual con un post de código, uno de fórmulas y teoremas y la búsqueda abierta antes de cerrar la tarea; ajustar valores manteniendo AA.
- [Las imágenes con fondo blanco destacan sobre el papel sepia] → Se acepta. Es el mismo caso que en modo oscuro.
- [Un valor guardado desconocido (p. ej. de una versión futura)] → El script lo trata como ausente (estado automático), igual que hoy.

## Migration Plan

No hace falta migración: las claves `light`/`dark` existentes siguen siendo válidas. Para volver atrás basta con revertir el cambio. Un lector con `sepia` guardado quedaría en automático, porque el script antiguo ignora valores desconocidos.
