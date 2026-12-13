---
title: Una nota breve sobre series de Fourier
description: Post de ejemplo guardado en una subcarpeta; su URL incluye el año.
pubDate: 2026-10-02
tags: [matemáticas]
---

Este post vive en `src/content/posts/2026/`, así que se publica en `/posts/2026/series-de-fourier/`.

## La serie

Una función $f$ de periodo $2\pi$ y suficientemente regular se escribe como

$$
f(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl(a_n \cos nx + b_n \sin nx\bigr),
$$

con coeficientes

$$
a_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos nx\,dx, \qquad
b_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin nx\,dx.
$$

## Un ejemplo

Para la onda cuadrada, solo sobreviven los senos de índice impar, y la serie converge lentamente cerca de los saltos: es el fenómeno de Gibbs.
