import { useRef } from 'react';
import { BufferAttribute, DoubleSide, type Group } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import { useFitScale } from '@/hooks/useFitScale';
import { createMaterial } from '@/scenes/shared/createMaterial';
import impulseChunk from '@/shaders/fracture/impulse.glsl?raw';
import typeVertex from '@/shaders/fracture/type.vert.glsl?raw';
import studio from '@/shaders/studio.glsl?raw';
import typeFragment from '@/shaders/type.frag.glsl?raw';
import { createRandom } from '@/utils/random';
import { createTypeGeometry, measureType } from '@/utils/typeGeometry';
import { impulse } from './impulse';

const TYPE = { text: 'FRACTURE', size: 1.9, tracking: 0.16 };
const WIDTH = measureType(TYPE.text, TYPE.size, TYPE.tracking);
const DEPTH = -4.6;
/** The scene is framed from the right, so the word is turned to face that camera. */
const OFFSET_X = -1.55;
const TURN = 0.33;

/** Splits extruded lettering into triangles that can each move on their own. */
function createBrokenType() {
  const type = createTypeGeometry(TYPE.text, { ...TYPE, depth: 0.4, bevel: 0, curveSegments: 3 });
  const geometry = type.index ? type.toNonIndexed() : type;
  if (geometry !== type) type.dispose();

  const position = geometry.getAttribute('position');
  const centroid = new Float32Array(position.count * 3);
  const seeds = new Float32Array(position.count * 4);
  const random = createRandom(67);
  for (let i = 0; i < position.count; i += 3) {
    const x = (position.getX(i) + position.getX(i + 1) + position.getX(i + 2)) / 3;
    const y = (position.getY(i) + position.getY(i + 1) + position.getY(i + 2)) / 3;
    const z = (position.getZ(i) + position.getZ(i + 1) + position.getZ(i + 2)) / 3;
    const seed = [random(), random(), random(), random()];
    for (let corner = 0; corner < 3; corner++) {
      centroid.set([x, y, z], (i + corner) * 3);
      seeds.set(seed, (i + corner) * 4);
    }
  }
  geometry.setAttribute('aCentroid', new BufferAttribute(centroid, 3));
  geometry.setAttribute('aSeed', new BufferAttribute(seeds, 4));
  return geometry;
}

export function BrokenType() {
  const group = useRef<Group>(null);
  useFitScale(group, {
    width: WIDTH,
    depth: DEPTH,
    share: 0.8,
    onScale: (object, scale) => {
      object.position.y = (1 - scale) * 7;
    },
  });

  const geometry = useDisposable(createBrokenType, []);
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'fracture',
        side: DoubleSide,
        vertexShader: impulseChunk + typeVertex,
        fragmentShader: studio + typeFragment,
        uniforms: { ...impulse, uLuminance: { value: 0.42 } },
      }),
    [],
  );

  return (
    <group ref={group} position={[OFFSET_X, 0, DEPTH]} rotation={[0, TURN, 0]}>
      <mesh geometry={geometry} material={material} frustumCulled={false} />
    </group>
  );
}
