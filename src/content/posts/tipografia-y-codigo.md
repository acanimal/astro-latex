---
title: Tablas, código, citas y notas al pie
description: Un recorrido por los elementos de prosa del tema, compuestos al estilo de LaTeX.
pubDate: 2026-11-10
updatedDate: 2026-12-05
tags: [tipografía, código]
---

Los párrafos no se separan con espacio vertical, sino con una sangría en la primera línea, salvo el que sigue a un título. Es la convención de casi todos los libros y de LaTeX.

Este segundo párrafo, por tanto, empieza con sangría. El texto está justificado y la división silábica depende del idioma declarado en el documento.

## Tablas

Las tablas siguen el estilo del paquete `booktabs`: sin líneas verticales y con tres reglas horizontales.

| Clase     | Uso típico          | Tamaño base |
| --------- | ------------------- | ----------: |
| `article` | Artículos y apuntes |       10 pt |
| `report`  | Informes largos     |       10 pt |
| `book`    | Libros              |       10 pt |
| `beamer`  | Presentaciones      |       11 pt |

## Código

Los bloques de código usan Latin Modern Mono y admiten nombre de fichero, líneas resaltadas y marcas de diff:

```js title="saludo.js" {2}
function saludo(nombre) {
  return `Hola, ${nombre}`;
}
```

```ts title="config.ts"
export const SITE = {
  title: "Mi blog", // [!code --]
  title: "Notas en Latin Modern", // [!code ++]
};
```

Y código en línea como `\documentclass{article}`.

## Citas y listas

> La tipografía existe para honrar el contenido.
>
> — Robert Bringhurst

Una lista con viñetas:

- Latin Modern Roman para el texto.
- Latin Modern Mono para el código.
- KaTeX para las fórmulas.

Y una numerada:

1. Escribe el post en Markdown.
2. Compila el sitio.
3. Publica la carpeta `dist/`.

## Notas al pie

Las notas al pie se numeran y aparecen al final[^1], tras una regla corta, como en LaTeX[^knuth].

[^1]: Esta es la primera nota.

[^knuth]: Donald Knuth creó TeX en 1978 porque no le gustaba cómo quedaban las pruebas de imprenta de su obra.
