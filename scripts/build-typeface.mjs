// Converts the display face into the outline format used for extruded 3D type,
// keeping only the characters the scenes need.
//
// Usage: npm run build:typeface
import { readFile, writeFile } from 'node:fs/promises';
import opentype from 'three/examples/jsm/libs/opentype.module.js';

const SOURCE = new URL(
  '../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff',
  import.meta.url,
);
const OUTPUT = new URL('../src/assets/display.typeface.json', import.meta.url);
const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789- ';
const RESOLUTION = 1000;

const file = await readFile(SOURCE);
const font = opentype.parse(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength));
const scale = 100000 / (font.unitsPerEm * 72);
const round = (value) => Math.round(value * scale);

// The face defaults to old-style figures, which dip below the baseline and sit
// badly beside capitals. Swap in its lining figures.
const lining = new Map(font.substitution.getSingle('lnum').map(({ sub, by }) => [sub, by]));

function outline(character) {
  const index = font.charToGlyphIndex(character);
  if (index === 0) throw new Error(`Glyph missing from source font: ${character}`);
  const glyph = font.glyphs.get(lining.get(index) ?? index);

  const commands = glyph.path.commands.map(({ type, x, y, x1, y1, x2, y2 }) => {
    if (type === 'Z') return 'z';
    const points = [x, y, x1, y1, x2, y2].filter((value) => value !== undefined).map(round);
    return [type === 'C' ? 'b' : type.toLowerCase(), ...points].join(' ');
  });
  return { ha: round(glyph.advanceWidth), o: commands.join(' ') };
}

const typeface = {
  familyName: font.getEnglishName('fullName'),
  resolution: RESOLUTION,
  ascender: round(font.ascender),
  descender: round(font.descender),
  underlineThickness: round(font.tables.post.underlineThickness),
  boundingBox: { yMin: round(font.tables.head.yMin), yMax: round(font.tables.head.yMax) },
  glyphs: Object.fromEntries([...CHARACTERS].map((character) => [character, outline(character)])),
};

await writeFile(OUTPUT, `${JSON.stringify(typeface)}\n`);
console.log(`Wrote ${CHARACTERS.length} glyphs`);
