import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { DodecahedronGeometry, IcosahedronGeometry, type Mesh } from 'three';
import { signal } from '@/audio/signal';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import { frame } from '@/scenes/shared/frame';
import { uniforms } from '@/scenes/shared/uniforms';
import cageFragment from '@/shaders/fracture/cage.frag.glsl?raw';
import cageVertex from '@/shaders/fracture/cage.vert.glsl?raw';
import impulseChunk from '@/shaders/fracture/impulse.glsl?raw';
import studio from '@/shaders/studio.glsl?raw';
import { createCageGeometry } from '@/utils/edgeGeometry';
import { impulse } from './impulse';

/** Two counter-rotating frames that contain the break. */
export function Cages() {
  const inner = useRef<Mesh>(null);
  const outer = useRef<Mesh>(null);
  const innerGeometry = useDisposable(
    () => createCageGeometry(new IcosahedronGeometry(2.5, 0), 0.011),
    [],
  );
  const outerGeometry = useDisposable(
    () => createCageGeometry(new DodecahedronGeometry(3.7, 0), 0.008),
    [],
  );
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'fracture',
        vertexShader: impulseChunk + cageVertex,
        fragmentShader: studio + cageFragment,
        uniforms: { ...impulse },
      }),
    [],
  );

  useFrame(() => {
    const step = frame.motion * (0.1 + signal.mid * uniforms.uIntensity.value * 0.45);
    if (inner.current) {
      inner.current.rotation.y -= step;
      inner.current.rotation.x += step * 0.6;
    }
    if (outer.current) {
      outer.current.rotation.y += step * 0.5;
      outer.current.rotation.z -= step * 0.35;
    }
  });

  return (
    <>
      <mesh ref={inner} geometry={innerGeometry} material={material} />
      <mesh ref={outer} geometry={outerGeometry} material={material} />
    </>
  );
}
