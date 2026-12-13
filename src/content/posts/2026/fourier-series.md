---
title: A short note on Fourier series
description: A sample post stored in a subfolder; its URL includes the year.
pubDate: 2026-10-02
tags: [math]
---

This post lives in `src/content/posts/2026/`, so it is published at `/posts/2026/fourier-series/`. The chapter on [writing posts](/books/manual/writing/) of the manual explains how URLs are built.

## The series

A sufficiently regular function $f$ with period $2\pi$ can be written as

$$
f(x) = \frac{a_0}{2} + \sum_{n=1}^{\infty} \bigl(a_n \cos nx + b_n \sin nx\bigr),
$$

with coefficients

$$
a_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\cos nx\,dx, \qquad
b_n = \frac{1}{\pi}\int_{-\pi}^{\pi} f(x)\sin nx\,dx.
$$

## An example

For the square wave, only the odd-indexed sines survive, and the series converges slowly near the jumps: this is the Gibbs phenomenon.
