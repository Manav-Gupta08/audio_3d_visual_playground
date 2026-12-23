import { useMemo } from 'react';
import { BoxGeometry } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import monolithFragment from '@/shaders/horizon/monolith.frag.glsl?raw';
import monolithVertex from '@/shaders/horizon/monolith.vert.glsl?raw';
import studio from '@/shaders/studio.glsl?raw';
import { createInstances } from '@/utils/instancing';
import { createRandom } from '@/utils/random';

const PER_SIDE = 9;

/** Two loose colonnades that recede towards the vanishing point. */
function createPlacements() {
  const random = createRandom(83);
  const data = new Float32Array(PER_SIDE * 2 * 4);
  for (let i = 0; i < PER_SIDE * 2; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const row = Math.floor(i / 2) / (PER_SIDE - 1);
    const x = side * (4.1 + row * 3.4 + random() * 1.5);
    const z = 1.2 - row * 25 - random() * 1.6;
    data.set([x, z, 1.5 + random() * 2.9, random()], i * 4);
  }
  return { data, size: 4 };
}

function MonolithRow({ mirrored }: { mirrored: boolean }) {
  const own = useMemo(() => ({ uMirror: { value: mirrored ? 1 : 0 } }), [mirrored]);
  const geometry = useDisposable(
    () =>
      createInstances(new BoxGeometry(1, 1, 1).translate(0, 0.5, 0), PER_SIDE * 2, {
        aPlacement: createPlacements(),
      }),
    [],
  );
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'horizon',
        vertexShader: monolithVertex,
        fragmentShader: studio + monolithFragment,
        uniforms: own,
      }),
    [own],
  );
  return (
    <mesh
      geometry={geometry}
      material={material}
      scale={[1, mirrored ? -1 : 1, 1]}
      frustumCulled={false}
      renderOrder={-1}
    />
  );
}

export function Monoliths() {
  return (
    <>
      <MonolithRow mirrored />
      <MonolithRow mirrored={false} />
    </>
  );
}
