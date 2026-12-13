/**
 * Sober code themes (light, dark and sepia) in the style of the LaTeX
 * `listings` package: bold keywords, italic comments and few colors, all with
 * WCAG AA contrast against the code background and highlighted lines.
 */
import type { ThemeRegistration } from "shiki";

interface Palette {
  fg: string;
  bg: string;
  comment: string;
  string: string;
  constant: string;
  func: string;
  type: string;
  tag: string;
}

function makeTheme(
  name: string,
  type: "light" | "dark",
  p: Palette,
): ThemeRegistration {
  return {
    name,
    type,
    colors: { "editor.background": p.bg, "editor.foreground": p.fg },
    tokenColors: [
      { settings: { foreground: p.fg } },
      {
        scope: ["comment", "punctuation.definition.comment", "string.comment"],
        settings: { foreground: p.comment, fontStyle: "italic" },
      },
      {
        scope: [
          "keyword",
          "storage",
          "storage.type",
          "storage.modifier",
          "keyword.control",
          "keyword.operator.new",
          "keyword.operator.expression",
          "variable.language",
          "support.type.primitive",
        ],
        settings: { foreground: p.fg, fontStyle: "bold" },
      },
      {
        scope: [
          "string",
          "string.template",
          "punctuation.definition.string",
          "markup.inline.raw",
        ],
        settings: { foreground: p.string },
      },
      {
        scope: [
          "constant",
          "constant.numeric",
          "constant.language",
          "constant.character",
          "support.constant",
          "variable.other.constant",
        ],
        settings: { foreground: p.constant },
      },
      {
        scope: [
          "entity.name.function",
          "support.function",
          "meta.function-call",
        ],
        settings: { foreground: p.func },
      },
      {
        scope: [
          "entity.name.type",
          "entity.name.class",
          "support.type",
          "support.class",
        ],
        settings: { foreground: p.type },
      },
      {
        scope: ["entity.name.tag", "meta.tag", "punctuation.definition.tag"],
        settings: { foreground: p.tag },
      },
      {
        scope: ["entity.other.attribute-name"],
        settings: { foreground: p.type, fontStyle: "italic" },
      },
      {
        scope: ["markup.heading", "markup.bold"],
        settings: { fontStyle: "bold" },
      },
      { scope: ["markup.italic"], settings: { fontStyle: "italic" } },
      { scope: ["markup.inserted"], settings: { foreground: p.string } },
      {
        scope: ["markup.deleted", "invalid"],
        settings: { foreground: p.constant },
      },
    ],
  };
}

export const latexLight = makeTheme("latex-light", "light", {
  fg: "#141414",
  bg: "#f3f3ef",
  comment: "#595959",
  string: "#2b5a2b",
  constant: "#8a3a00",
  func: "#1c4a85",
  type: "#5a2d82",
  tag: "#1c4a85",
});

export const latexDark = makeTheme("latex-dark", "dark", {
  fg: "#e9e7e2",
  bg: "#242428",
  comment: "#b3afa7",
  string: "#a9d9a1",
  constant: "#f2bb8a",
  func: "#a9cbff",
  type: "#d2c0f5",
  tag: "#a9cbff",
});

export const latexSepia = makeTheme("latex-sepia", "light", {
  fg: "#3b2f1e",
  bg: "#ebe0c6",
  comment: "#6b5a42",
  string: "#3f5a1f",
  constant: "#8a3500",
  func: "#1f4a78",
  type: "#5e2f78",
  tag: "#1f4a78",
});
