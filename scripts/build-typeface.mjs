// Converts the display face into the outline format used for extruded 3D type,
// keeping only the characters the scenes need.
//
// Usage: npm run build:typeface
import { readFile, writeFile } from 'node:fs/promises';
import { TTFLoader } from 'three/examples/jsm/loaders/TTFLoader.js';

const SOURCE = new URL(
  '../node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff',
  import.meta.url,
);
const OUTPUT = new URL('../src/assets/display.typeface.json', import.meta.url);
const CHARACTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789- ';

const file = await readFile(SOURCE);
const buffer = file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength);
const typeface = new TTFLoader().parse(buffer);

const missing = [...CHARACTERS].filter((character) => !typeface.glyphs[character]);
if (missing.length > 0) throw new Error(`Glyphs missing from source font: ${missing.join('')}`);

const subset = {
  glyphs: Object.fromEntries([...CHARACTERS].map((c) => [c, typeface.glyphs[c]])),
  familyName: typeface.familyName,
  ascender: typeface.ascender,
  descender: typeface.descender,
  underlinePosition: typeface.underlinePosition,
  underlineThickness: typeface.underlineThickness,
  boundingBox: typeface.boundingBox,
  resolution: typeface.resolution,
};

await writeFile(OUTPUT, `${JSON.stringify(subset)}\n`);
console.log(`Wrote ${CHARACTERS.length} glyphs to ${OUTPUT.pathname}`);
