/**
 * Color contrast of every theme: text colors against the page and code
 * backgrounds, and code token colors against the code background and the
 * highlighted and diff lines, must reach WCAG AA (4.5:1). The page palettes
 * are read from the CSS variable blocks in `src/styles/latex.css`.
 */
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import type { ThemeRegistration } from "shiki";
import { latexDark, latexLight, latexSepia } from "../src/lib/shiki-themes.ts";

const CSS = readFileSync(
  new URL("../src/styles/latex.css", import.meta.url),
  "utf8",
);

const AA = 4.5;

/** Relative luminance of a `#rrggbb` color. */
function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

/** WCAG contrast ratio between two `#rrggbb` colors. */
function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

/** Color variables declared in the first CSS block opened by `selector`. */
function palette(selector: string): Record<string, string> {
  const start = CSS.indexOf(`${selector} {`);
  assert.ok(start >= 0, `block ${selector} not found in latex.css`);
  const body = CSS.slice(start, CSS.indexOf("}", start));
  const vars: Record<string, string> = {};
  for (const [, name, value] of body.matchAll(
    /--([\w-]+):\s*(#[0-9a-fA-F]{6});/g,
  )) {
    vars[name!] = value!.toLowerCase();
  }
  return vars;
}

const THEMES = {
  light: palette(":root"),
  dark: palette(':root[data-theme="dark"]'),
  sepia: palette(':root[data-theme="sepia"]'),
};

const TEXT = ["ink", "muted", "link", "error"];
const BACKGROUNDS = ["paper", "code-bg"];

for (const [name, colors] of Object.entries(THEMES)) {
  test(`the ${name} theme text colors reach AA contrast`, () => {
    for (const fg of TEXT) {
      for (const bg of BACKGROUNDS) {
        assert.ok(colors[fg], `--${fg} missing in the ${name} theme`);
        assert.ok(colors[bg], `--${bg} missing in the ${name} theme`);
        const ratio = contrast(colors[fg]!, colors[bg]!);
        assert.ok(
          ratio >= AA,
          `${name}: --${fg} on --${bg} is ${ratio.toFixed(2)}:1`,
        );
      }
    }
  });
}

test("the dark mode system fallback matches the explicit dark mode", () => {
  const start = CSS.indexOf(":root:not([data-theme]) {");
  const body = CSS.slice(start, CSS.indexOf("}", start));
  for (const [key, value] of Object.entries(THEMES.dark)) {
    assert.match(body, new RegExp(`--${key}: ${value};`, "i"));
  }
});

const CODE_THEMES: Record<keyof typeof THEMES, ThemeRegistration> = {
  light: latexLight,
  dark: latexDark,
  sepia: latexSepia,
};

/** Every foreground color used by a code theme's tokens. */
function tokenColors(theme: ThemeRegistration): string[] {
  const colors = (theme.tokenColors ?? []).flatMap((rule) =>
    rule.settings.foreground ? [rule.settings.foreground.toLowerCase()] : [],
  );
  return [...new Set(colors)];
}

for (const [name, theme] of Object.entries(CODE_THEMES)) {
  test(`the ${name} code theme reaches AA contrast on every code background`, () => {
    const page = THEMES[name as keyof typeof THEMES];
    const background = theme.colors?.["editor.background"]?.toLowerCase();
    assert.equal(
      background,
      page["code-bg"],
      `${name}: code theme background differs from --code-bg`,
    );
    for (const fg of tokenColors(theme)) {
      for (const bg of ["code-bg", "mark", "diff-add", "diff-remove"]) {
        const ratio = contrast(fg, page[bg]!);
        assert.ok(
          ratio >= AA,
          `${name}: token ${fg} on --${bg} is ${ratio.toFixed(2)}:1`,
        );
      }
    }
  });
}
