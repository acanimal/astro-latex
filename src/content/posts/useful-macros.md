---
title: Five LaTeX macros I use every day
description: Small definitions that save time when writing math.
pubDate: 2026-08-03T18:30
timezone: America/Mexico_City
tags: [tex]
hideToc: true
---

This post sets `timezone` in its frontmatter, so its date is read in Mexico City time. It also hides the table of contents with `hideToc`. Both fields are described in the chapter on [writing posts](/books/manual/writing/) of the manual, and the section on macros in [Math and theorems](/books/manual/math-and-theorems/) explains how to define macros for the whole site.

## Number sets

`\newcommand{\R}{\mathbb{R}}` lets you write $\mathbb{R}$ with two letters.

## Absolute value

With `mathtools`, `\DeclarePairedDelimiter{\abs}{\lvert}{\rvert}` gives $\lvert x \rvert$ with growing delimiters.

## Derivatives

`\newcommand{\dd}{\mathop{}\!\mathrm{d}}` typesets the upright $\mathrm{d}$ of integrals.
