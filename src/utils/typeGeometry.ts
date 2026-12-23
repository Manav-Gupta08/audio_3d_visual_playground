import { BufferAttribute, type BufferGeometry } from 'three';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { Font, type FontData } from 'three/examples/jsm/loaders/FontLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import typeface from '@/assets/display.typeface.json';

const font = new Font(typeface as unknown as FontData);
const glyphs: Record<string, { ha: number } | undefined> = typeface.glyphs;

export interface TypeOptions {
  size: number;
  depth: number;
  /** Letter-spacing in ems. */
  tracking?: number;
  bevel?: number;
  curveSegments?: number;
}

const advanceOf = (letter: string, size: number, tracking: number) =>
  ((glyphs[letter]?.ha ?? 0) / typeface.resolution + tracking) * size;

/** Width of a line in world units, without building any geometry. */
export function measureType(text: string, size: number, tracking: number) {
  const width = [...text].reduce((sum, letter) => sum + advanceOf(letter, size, tracking), 0);
  return width - tracking * size;
}

/**
 * Extrudes a line of capitals, centred on the origin. Each vertex carries
 * `aGlyph` (letter position from -1 to 1, letter index) so shaders can move
 * letters independently within a single draw call.
 */
export function createTypeGeometry(text: string, options: TypeOptions): BufferGeometry {
  const { size, depth, tracking = 0.08, bevel = 0.012, curveSegments = 6 } = options;
  const letters = [...text];
  const width = measureType(text, size, tracking);

  const parts: BufferGeometry[] = [];
  let cursor = -width / 2;
  letters.forEach((letter, index) => {
    const advance = advanceOf(letter, size, tracking);
    if (letter !== ' ') {
      const geometry = new TextGeometry(letter, {
        font,
        size,
        depth,
        curveSegments,
        bevelEnabled: bevel > 0,
        bevelSize: bevel * size,
        bevelThickness: bevel * size * 1.4,
        bevelSegments: 2,
      });
      geometry.translate(cursor, 0, -depth / 2);
      const center = ((cursor + advance / 2) / width) * 2;
      const count = geometry.getAttribute('position').count;
      const data = new Float32Array(count * 2);
      for (let i = 0; i < count; i++) {
        data[i * 2] = center;
        data[i * 2 + 1] = index;
      }
      geometry.setAttribute('aGlyph', new BufferAttribute(data, 2));
      parts.push(geometry);
    }
    cursor += advance;
  });

  const merged = mergeGeometries(parts);
  parts.forEach((part) => part.dispose());
  merged.computeBoundingBox();
  const box = merged.boundingBox;
  if (box) merged.translate(0, -(box.min.y + box.max.y) / 2, 0);
  merged.computeBoundingBox();
  return merged;
}
