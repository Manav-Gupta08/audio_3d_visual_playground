import { Data3DTexture, LinearFilter, RedFormat, RepeatWrapping, UnsignedByteType } from 'three';
import { createRandom } from './random';

const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);

/** One octave of gradient noise that repeats exactly every `cells` cells. */
function createTilingNoise(cells: number, random: () => number) {
  const gradients = new Float32Array(cells ** 3 * 3);
  for (let i = 0; i < gradients.length; i += 3) {
    const z = random() * 2 - 1;
    const angle = random() * Math.PI * 2;
    const planar = Math.sqrt(1 - z * z);
    gradients[i] = Math.cos(angle) * planar;
    gradients[i + 1] = Math.sin(angle) * planar;
    gradients[i + 2] = z;
  }
  const corner = (ix: number, iy: number, iz: number, dx: number, dy: number, dz: number) => {
    const index = (((iz % cells) * cells + (iy % cells)) * cells + (ix % cells)) * 3;
    return (
      (gradients[index] ?? 0) * dx +
      (gradients[index + 1] ?? 0) * dy +
      (gradients[index + 2] ?? 0) * dz
    );
  };

  /** Coordinates run from 0 to 1 across the tile. */
  return (x: number, y: number, z: number) => {
    const px = x * cells;
    const py = y * cells;
    const pz = z * cells;
    const ix = Math.floor(px);
    const iy = Math.floor(py);
    const iz = Math.floor(pz);
    const fx = px - ix;
    const fy = py - iy;
    const fz = pz - iz;
    const u = fade(fx);
    const v = fade(fy);
    const w = fade(fz);
    const edge = (oy: number, oz: number) => {
      const a = corner(ix, iy + oy, iz + oz, fx, fy - oy, fz - oz);
      const b = corner(ix + 1, iy + oy, iz + oz, fx - 1, fy - oy, fz - oz);
      return a + (b - a) * u;
    };
    const near = edge(0, 0) + (edge(1, 0) - edge(0, 0)) * v;
    const far = edge(0, 1) + (edge(1, 1) - edge(0, 1)) * v;
    return near + (far - near) * w;
  };
}

/**
 * A tiling 3D texture of layered noise. Sampling it is far cheaper than
 * evaluating noise per step, which is what makes the cloud march affordable
 * on integrated graphics.
 */
export function createNoiseVolume(size = 48, seed = 5) {
  const random = createRandom(seed);
  const octaves = [
    { sample: createTilingNoise(4, random), weight: 0.55 },
    { sample: createTilingNoise(8, random), weight: 0.3 },
    { sample: createTilingNoise(16, random), weight: 0.15 },
  ];
  const data = new Uint8Array(size ** 3);
  let offset = 0;
  for (let z = 0; z < size; z++) {
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        let value = 0;
        for (const { sample, weight } of octaves) {
          value += sample(x / size, y / size, z / size) * weight;
        }
        data[offset++] = Math.max(0, Math.min(255, Math.round((value * 0.95 + 0.5) * 255)));
      }
    }
  }
  const texture = new Data3DTexture(data, size, size, size);
  texture.format = RedFormat;
  texture.type = UnsignedByteType;
  texture.minFilter = LinearFilter;
  texture.magFilter = LinearFilter;
  texture.wrapS = RepeatWrapping;
  texture.wrapT = RepeatWrapping;
  texture.wrapR = RepeatWrapping;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;
  return texture;
}
