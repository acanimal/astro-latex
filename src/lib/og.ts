/**
 * Social images (1200×630) that mimic a \maketitle title page.
 * Satori renders an SVG with Latin Modern (OTF) and Sharp converts it to PNG.
 */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import satori from "satori";
import sharp from "sharp";
import { SITE } from "../config.ts";

const FONT_DIR = join(process.cwd(), "src/assets/fonts");

let fontsPromise: Promise<Parameters<typeof satori>[1]["fonts"]> | undefined;
function loadFonts() {
  fontsPromise ??= Promise.all([
    readFile(join(FONT_DIR, "lmroman10-regular.otf")),
    readFile(join(FONT_DIR, "lmroman10-italic.otf")),
    readFile(join(FONT_DIR, "lmroman17-regular.otf")),
    readFile(join(FONT_DIR, "lmromancaps10-regular.otf")),
  ]).then(([regular, italic, display, caps]) => [
    { name: "LM Roman", data: regular!, weight: 400, style: "normal" },
    { name: "LM Roman", data: italic!, weight: 400, style: "italic" },
    { name: "LM Roman Display", data: display!, weight: 400, style: "normal" },
    { name: "LM Roman Caps", data: caps!, weight: 400, style: "normal" },
  ]);
  return fontsPromise;
}

type Node = {
  type: string;
  props: { style?: Record<string, unknown>; children?: Node | Node[] | string };
};
const h = (
  type: string,
  style: Record<string, unknown>,
  children?: Node["props"]["children"],
) => ({ type, props: { style, children } }) as Node;

export type OgOptions = {
  /** Book a chapter belongs to, shown above its title. */
  book?: string;
  title: string;
  author?: string;
  date?: string;
  abstract?: string;
};

export async function renderOgImage({
  book,
  title,
  author,
  date,
  abstract,
}: OgOptions): Promise<Buffer> {
  const ink = "#141414";
  const titleSize = title.length > 70 ? 54 : title.length > 40 ? 64 : 76;
  const lines: Node[] = [];
  if (book)
    lines.push(
      h(
        "div",
        {
          fontStyle: "italic",
          fontSize: 34,
          textAlign: "center",
          justifyContent: "center",
          width: 1040,
          marginBottom: 20,
          color: "#444",
        },
        book,
      ),
    );
  lines.push(
    h(
      "div",
      {
        fontFamily: "LM Roman Display",
        fontSize: titleSize,
        lineHeight: 1.15,
        textAlign: "center",
        justifyContent: "center",
        width: 1040,
        marginBottom: 36,
      },
      title,
    ),
  );
  if (author) lines.push(h("div", { fontSize: 36, marginBottom: 12 }, author));
  if (date) lines.push(h("div", { fontSize: 36 }, date));
  if (abstract)
    lines.push(
      h(
        "div",
        {
          fontSize: 24,
          fontStyle: "italic",
          marginTop: 40,
          width: 860,
          justifyContent: "center",
          textAlign: "center",
          color: "#444",
          lineHeight: 1.35,
        },
        abstract.length > 180
          ? abstract.slice(0, 177).trimEnd() + "…"
          : abstract,
      ),
    );

  const tree = h(
    "div",
    {
      width: 1200,
      height: 630,
      display: "flex",
      flexDirection: "column",
      background: "#fdfdfb",
      color: ink,
      fontFamily: "LM Roman",
      padding: "48px 80px",
    },
    [
      h(
        "div",
        {
          width: 1040,
          height: 470,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        },
        lines,
      ),
      h(
        "div",
        {
          width: 1040,
          height: 64,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          borderTop: `1px solid ${ink}`,
          paddingTop: 8,
          fontFamily: "LM Roman Caps",
          fontSize: 26,
          letterSpacing: 1,
        },
        SITE.title.toLowerCase(),
      ),
    ],
  );

  // satori accepts objects shaped like React elements.
  const svg = await satori(tree as unknown as Parameters<typeof satori>[0], {
    width: 1200,
    height: 630,
    fonts: await loadFonts(),
  });
  return sharp(Buffer.from(svg)).png().toBuffer();
}
