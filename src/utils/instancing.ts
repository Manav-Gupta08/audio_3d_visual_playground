import { InstancedBufferAttribute, InstancedBufferGeometry, type BufferGeometry } from 'three';
import { createRandom } from './random';

/** Repeats a base geometry `count` times with per-instance attributes. */
export function createInstances(
  base: BufferGeometry,
  count: number,
  attributes: Record<string, { data: Float32Array; size: number }>,
) {
  const geometry = new InstancedBufferGeometry();
  geometry.index = base.index;
  for (const [name, attribute] of Object.entries(base.attributes)) {
    geometry.setAttribute(name, attribute);
  }
  for (const [name, { data, size }] of Object.entries(attributes)) {
    geometry.setAttribute(name, new InstancedBufferAttribute(data, size));
  }
  geometry.instanceCount = count;
  return geometry;
}

/** Four uniform random values per instance. */
export function createSeeds(count: number, seed: number) {
  return { data: Float32Array.from({ length: count * 4 }, createRandom(seed)), size: 4 };
}
