---
title: Cinco macros de LaTeX que uso a diario
description: Pequeñas definiciones que ahorran tiempo al escribir matemáticas.
pubDate: 2026-08-03T18:30
timezone: America/Mexico_City
tags: [tex]
hideToc: true
---

Este post define `timezone` en el frontmatter, así que su fecha se interpreta en la hora de Ciudad de México. También oculta el índice con `hideToc`.

## Conjuntos numéricos

`\newcommand{\R}{\mathbb{R}}` permite escribir $\mathbb{R}$ con dos letras.

## Valor absoluto

Con `mathtools`, `\DeclarePairedDelimiter{\abs}{\lvert}{\rvert}` da $\lvert x \rvert$ con delimitadores que crecen.

## Derivadas

`\newcommand{\dd}{\mathop{}\!\mathrm{d}}` compone la $\mathrm{d}$ recta de las integrales.
