/**
 * Generates the site icons in `public/`: a Latin Modern Roman Bold capital
 * letter on a rounded paper tile. Satori outlines the glyph as an SVG path (a
 * favicon cannot load web fonts) and Sharp rasterises it for the ICO and the
 * Apple touch icon. Run with `npm run favicon` after changing the settings.
 */
import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import satori from "satori";
import sharp from "sharp";

const LETTER = "L";
const INK = "#141414";
const PAPER = "#fdfdfb";
/** Font size, corner radius and border width relative to the icon size. */
const FONT_SCALE = 0.9;
const RADIUS = 0.18;
const BORDER = 0.035;

const ROOT = process.cwd();
const PUBLIC = join(ROOT, "public");
const font = await readFile(join(ROOT, "src/assets/fonts/lmroman10-bold.otf"));

/** The letter alone, outlined, on a transparent `size`×`size` canvas. */
function glyph(size: number): Promise<string> {
  const node = {
    type: "div",
    props: {
      style: {
        display: "flex",
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
        color: INK,
        fontFamily: "LM Roman",
        fontSize: size * FONT_SCALE,
        lineHeight: 1,
      },
      children: LETTER,
    },
  };
  return satori(node as Parameters<typeof satori>[0], {
    width: size,
    height: size,
    fonts: [{ name: "LM Roman", data: font, weight: 700, style: "normal" }],
  });
}

/**
 * Shift that moves the glyph's ink to the centre of the canvas. Font metrics
 * centre the em box, not the visible letter, so the glyph is rasterised and
 * its bounding box measured.
 */
async function centringShift(svg: string, size: number) {
  const scale = 8;
  const { data, info } = await sharp(Buffer.from(svg))
    .resize(size * scale, size * scale)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  let [minX, minY, maxX, maxY] = [Infinity, Infinity, -1, -1];
  for (let y = 0; y < info.height; y++)
    for (let x = 0; x < info.width; x++)
      if (data[(y * info.width + x) * 4 + 3]! > 127) {
        minX = Math.min(minX, x);
        maxX = Math.max(maxX, x);
        minY = Math.min(minY, y);
        maxY = Math.max(maxY, y);
      }
  // Pixel edges, not pixel centres: the box spans [min, max + 1).
  const centre = info.width / 2;
  const round = (n: number) => Math.round(n * 100) / 100;
  return {
    dx: round((centre - (minX + maxX + 1) / 2) / scale),
    dy: round((centre - (minY + maxY + 1) / 2) / scale),
  };
}

/**
 * The icon: a paper tile (rounded and bordered, or a plain square) with the
 * letter centred by an exact SVG translation.
 */
async function icon(size: number, rounded: boolean): Promise<string> {
  const letter = await glyph(size);
  const { dx, dy } = await centringShift(letter, size);
  const inner = letter.replace(/^<svg[^>]*>/, "").replace(/<\/svg>\s*$/, "");
  const b = size * BORDER;
  const tile = rounded
    ? `<rect x="${b / 2}" y="${b / 2}" width="${size - b}" height="${size - b}" rx="${size * RADIUS - b / 2}" fill="${PAPER}" stroke="${INK}" stroke-width="${b}"/>`
    : `<rect width="${size}" height="${size}" fill="${PAPER}"/>`;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">` +
    `${tile}<g transform="translate(${dx} ${dy})">${inner}</g></svg>`
  );
}

const png = (svg: string, size: number) =>
  sharp(Buffer.from(svg)).resize(size, size).png().toBuffer();

/** Packs PNG images into an ICO container (PNG payloads, Vista+). */
function ico(images: { size: number; data: Buffer }[]): Buffer {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, data }, i) => {
    const entry = 6 + 16 * i;
    header.writeUInt8(size % 256, entry); // width (0 means 256)
    header.writeUInt8(size % 256, entry + 1); // height
    header.writeUInt8(0, entry + 2); // palette colours
    header.writeUInt8(0, entry + 3); // reserved
    header.writeUInt16LE(1, entry + 4); // colour planes
    header.writeUInt16LE(32, entry + 6); // bits per pixel
    header.writeUInt32LE(data.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += data.length;
  });
  return Buffer.concat([header, ...images.map((image) => image.data)]);
}

const svg = await icon(128, true);
await writeFile(join(PUBLIC, "favicon.svg"), svg + "\n");

const sizes = [16, 32, 48];
const images = await Promise.all(
  sizes.map(async (size) => ({ size, data: await png(svg, size) })),
);
await writeFile(join(PUBLIC, "favicon.ico"), ico(images));

// iOS rounds the corners itself, so the touch icon is a plain square.
const touch = await icon(180, false);
await writeFile(join(PUBLIC, "apple-touch-icon.png"), await png(touch, 180));

console.log("Wrote favicon.svg, favicon.ico and apple-touch-icon.png.");
