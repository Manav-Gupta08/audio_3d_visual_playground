import { DoubleSide } from 'three';
import { useMemo } from 'react';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import planeFragment from '@/shaders/fracture/plane.frag.glsl?raw';
import planeVertex from '@/shaders/fracture/plane.vert.glsl?raw';

const PLANES = [
  { depth: -7.5, size: [17, 9.4], phase: 0.4 },
  { depth: -3.2, size: [11.5, 6.6], phase: 1.7 },
  { depth: 1.4, size: [8.2, 4.9], phase: 3.1 },
] as const;

function DepthPlane({ depth, size, phase }: (typeof PLANES)[number]) {
  const own = useMemo(() => ({ uPhase: { value: phase } }), [phase]);
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'fracture',
        glow: true,
        side: DoubleSide,
        vertexShader: planeVertex,
        fragmentShader: planeFragment,
        uniforms: own,
      }),
    [own],
  );
  return (
    <mesh material={material} position={[0, 0, depth]}>
      <planeGeometry args={[...size]} />
    </mesh>
  );
}

/** Nested panes that give the scene a measurable depth. */
export function DepthPlanes() {
  return PLANES.map((plane) => <DepthPlane key={plane.depth} {...plane} />);
}
