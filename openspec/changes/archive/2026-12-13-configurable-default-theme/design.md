# Design

## Context

Desde `add-sepia-theme`:

- **Script previo al pintado** (`src/layouts/Base.astro`). Fija dos atributos en `<html>`:
  - `data-theme`: el tema aplicado;
  - `data-theme-choice`: la elección del lector. Vale `auto` cuando no hay nada guardado.
- **Resolución sin preferencia guardada.** Hoy siempre se resuelve con `prefers-color-scheme`.
- **Selector** (`src/components/ThemeToggle.astro`). Recorre `auto → light → sepia → dark`, borra `localStorage.theme` al volver a `auto` y escucha los cambios del sistema en `auto`.
- **Sin JavaScript, o con `themeToggle: false`.** No hay script: `<html>` no tiene `data-theme` y el CSS sigue al sistema con `@media (prefers-color-scheme: dark) :root:not([data-theme])`.
- **Cobertura de documentación.** `tests/docs-coverage.test.ts` extrae las claves de `FeaturesConfig` y exige que aparezcan en `09-reference.mdx`.

Ver `proposal.md` para la motivación y `specs/color-scheme/spec.md` para los requisitos.

## Goals / Non-Goals

**Goals:**
- Un único valor de configuración que decide el tema de quien no ha elegido, con y sin JavaScript.
- Sin cambios para quien no toque la configuración.

**Non-Goals:**
- Ocultar temas del ciclo o hacer configurable su orden.
- Migrar o invalidar las preferencias guardadas cuando el autor cambia el tema por defecto: una elección explícita del lector sigue mandando.

## Decisions

### 1. `FEATURES.defaultTheme` con un tipo unión
`defaultTheme: "auto" | "light" | "sepia" | "dark"` en `FeaturesConfig`, con valor `"auto"` en `FEATURES`. Un valor inválido lo detecta `astro check` (requisito «Valor inválido»), igual que el resto de la configuración. No hace falta validación en tiempo de ejecución.
*Alternativa descartada:* reutilizar `themeToggle` con un string. Mezclaría dos decisiones independientes: mostrar el botón y elegir el tema inicial.

### 2. El valor interno `auto` se mantiene y pasa a significar «sin elección»
`data-theme-choice="auto"` y la ausencia de clave en `localStorage` siguen significando «el lector no ha elegido». Lo que cambia es cómo se resuelve:

```
resolve("auto") = defaultTheme !== "auto" ? defaultTheme
                : system dark ? "dark" : "light"
```

Mantener el nombre evita tocar el formato guardado y la lógica del ciclo. Solo cambia la etiqueta visible (decisión 5).
*Alternativa descartada:* renombrar el valor a `default`. Rompería sin necesidad los atributos y las pruebas de la versión anterior, y no lo vería ningún lector.

### 3. `data-theme` renderizado en el servidor cuando el tema por defecto es fijo
Si `defaultTheme !== "auto"`, `Base.astro` pone `data-theme={defaultTheme}` en `<html>` al construir. Eso basta para que funcione sin JavaScript y con `themeToggle: false`, sin CSS nuevo: el bloque `@media` usa `:root:not([data-theme])` y ya no se aplica. Con JavaScript, el script previo al pintado sobrescribe el atributo si hay una elección guardada. Si el tema por defecto es `"auto"`, el atributo no se renderiza y todo queda como hoy.

### 4. El tema por defecto llega a los scripts como dato
- **Script previo al pintado.** Es una cadena en `Base.astro`; el valor se interpola con `JSON.stringify(FEATURES.defaultTheme)`.
- **Selector.** Lo lee de un atributo `data-default-theme` del botón. Así el script del componente sigue sin importar la configuración, que es código de servidor.
- **Seguimiento del sistema.** El listener de `prefers-color-scheme` solo actúa si la elección es `auto` y además el tema por defecto es `"auto"`.

### 5. Etiqueta del paso por defecto
- **Tema por defecto `"auto"`.** La etiqueta es `theme.auto` («automático»), como hoy.
- **Otro tema por defecto.** La etiqueta visible es `theme.default` («por defecto» / "default"). En el nombre accesible y el `title`, `{current}` se rellena con `theme.defaultNamed` («por defecto ({theme})» / "default ({theme})"), donde `{theme}` es el nombre del tema por defecto.

Ejemplo: «Tema: por defecto (sepia). Cambiar a claro».

## Risks / Trade-offs

- [Con el tema por defecto fijo, el ciclo tiene dos pasos que se ven iguales (por defecto y, p. ej., sepia)] → Es lo acordado: el paso por defecto se distingue por su etiqueta y por no guardar nada. La documentación explica la diferencia: «por defecto» sigue al sitio si el autor cambia el tema por defecto, y una elección explícita no.
- [Un `data-theme` renderizado con JavaScript y una preferencia guardada distinta] → El script previo al pintado se ejecuta en `<head>`, antes del primer pintado, y sobrescribe el atributo, así que no hay destello. Se comprueba en las tareas.

## Migration Plan

No hace falta migración: con `defaultTheme: "auto"` (el valor por defecto) el HTML y el comportamiento son los de hoy. Para volver atrás basta con revertir el cambio.
