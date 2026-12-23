import { DoubleSide, IcosahedronGeometry, OctahedronGeometry, Vector3 } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import glassFragment from '@/shaders/fracture/glass.frag.glsl?raw';
import impulseChunk from '@/shaders/fracture/impulse.glsl?raw';
import shardVertex from '@/shaders/fracture/shards.vert.glsl?raw';
import coreVertex from '@/shaders/fracture/core.vert.glsl?raw';
import studio from '@/shaders/studio.glsl?raw';
import { withBarycentric } from '@/utils/edgeGeometry';
import { createInstances, createSeeds } from '@/utils/instancing';
import { impulse } from './impulse';

const SHARD_COUNT = 170;
const GOLDEN_ANGLE = Math.PI * (3 - Math.sqrt(5));

/** Evenly distributed directions, so the shell has no clumps or gaps. */
function createDirections(count: number) {
  const data = new Float32Array(count * 3);
  const direction = new Vector3();
  for (let i = 0; i < count; i++) {
    const y = 1 - ((i + 0.5) / count) * 2;
    const angle = i * GOLDEN_ANGLE;
    direction.setFromCylindricalCoords(Math.sqrt(1 - y * y), angle, y).toArray(data, i * 3);
  }
  return { data, size: 3 };
}

export function Shards() {
  const geometry = useDisposable(
    () =>
      createInstances(withBarycentric(new OctahedronGeometry(1)), SHARD_COUNT, {
        aSeed: createSeeds(SHARD_COUNT, 61),
        aDirection: createDirections(SHARD_COUNT),
      }),
    [],
  );
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'fracture',
        vertexShader: impulseChunk + shardVertex,
        fragmentShader: studio + glassFragment,
        uniforms: { ...impulse, uOpacity: { value: 0.9 } },
      }),
    [],
  );
  return <mesh geometry={geometry} material={material} frustumCulled={false} />;
}

/** The intact crystal everything else broke away from. */
export function Crystal() {
  const geometry = useDisposable(() => withBarycentric(new IcosahedronGeometry(1.05, 1)), []);
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'fracture',
        side: DoubleSide,
        vertexShader: impulseChunk + coreVertex,
        fragmentShader: studio + glassFragment,
        uniforms: { ...impulse, uOpacity: { value: 0.94 } },
      }),
    [],
  );
  return <mesh geometry={geometry} material={material} />;
}
