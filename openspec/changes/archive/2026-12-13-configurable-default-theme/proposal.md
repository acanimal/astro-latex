# Proposal

## Why

El tema por defecto siempre es «automático»: claro u oscuro según el sistema del lector. El autor de un sitio pensado para leer puede querer que todos los lectores empiecen en sepia (o siempre en claro, o siempre en oscuro), y hoy no hay forma de configurarlo.

## What Changes

- Nueva opción `FEATURES.defaultTheme` en `src/config.ts`, con valores `"auto"`, `"light"`, `"sepia"` o `"dark"`. Por defecto vale `"auto"`, que mantiene el comportamiento actual.
- Un lector sin preferencia guardada ve el tema por defecto configurado. Solo con `"auto"` se sigue la preferencia del sistema.
- El primer paso del ciclo del selector pasa a significar «el tema por defecto del sitio»:
  - con `"auto"` se llama «automático», como hoy;
  - con otro valor se llama «por defecto», y el nombre accesible indica qué tema es («Tema: por defecto (sepia)…»);
  - claro, sepia y oscuro siguen en el ciclo, así que el tema por defecto aparece también como paso explícito.
- Sin JavaScript, o con el selector desactivado, el sitio usa el tema por defecto configurado. Solo con `"auto"` sigue al sistema.
- Documentación: la opción nueva aparece en los capítulos 1 y 8 del manual, en el apéndice de referencia y en el README.

## Capabilities

### New Capabilities

_Ninguna._

### Modified Capabilities

- `color-scheme`:
  - la primera visita, el estado sin preferencia guardada, el tema sepia y el funcionamiento sin JavaScript pasan a depender del tema por defecto configurado;
  - el selector nombra su primer paso según esa configuración;
  - se añade el requisito del tema por defecto configurable.

## Impact

- `src/config.ts`: tipo y valor de `defaultTheme`.
- `src/layouts/Base.astro`:
  - atributo `data-theme` renderizado en `<html>` cuando el tema por defecto no es `"auto"`;
  - el script previo al pintado resuelve el tema por defecto.
- `src/components/ThemeToggle.astro`: el primer paso resuelve el tema por defecto y cambia su etiqueta.
- `src/i18n.ts`: claves `theme.default` y una plantilla para nombrar el tema por defecto.
- Manual (`01-configuration.mdx`, `08-customizing.mdx`, `09-reference.mdx`) y `README.md`. La prueba de cobertura de documentación exige la entrada nueva en el apéndice.
- Compatibilidad: sin cambiar la configuración, el sitio se comporta igual que ahora, y las preferencias guardadas siguen siendo válidas.
