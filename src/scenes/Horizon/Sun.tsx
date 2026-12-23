import { useMemo } from 'react';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import coronaFragment from '@/shaders/horizon/corona.frag.glsl?raw';
import sunFragment from '@/shaders/horizon/sun.frag.glsl?raw';
import billboardVertex from '@/shaders/nebula/core.vert.glsl?raw';
import noise from '@/shaders/noise.glsl?raw';
import studio from '@/shaders/studio.glsl?raw';
import sphereVertex from '@/shaders/void/ring.vert.glsl?raw';

const RADIUS = 1.45;
const HEIGHT = 2.35;
const DEPTH = -3;

function Disc({ mirrored }: { mirrored: boolean }) {
  const own = useMemo(() => ({ uMirror: { value: mirrored ? 1 : 0 } }), [mirrored]);
  const body = useDisposable(
    () =>
      createMaterial({
        layer: 'horizon',
        vertexShader: sphereVertex,
        fragmentShader: noise + studio + sunFragment,
        uniforms: own,
      }),
    [own],
  );
  const corona = useDisposable(
    () =>
      createMaterial({
        layer: 'horizon',
        glow: true,
        vertexShader: billboardVertex,
        fragmentShader: noise + coronaFragment,
        uniforms: own,
      }),
    [own],
  );

  return (
    <group position={[0, mirrored ? -HEIGHT : HEIGHT, DEPTH]}>
      <mesh material={corona} renderOrder={-1} frustumCulled={false}>
        <planeGeometry args={[(RADIUS / 0.31) * 2, (RADIUS / 0.31) * 2]} />
      </mesh>
      <mesh material={body} scale={[1, mirrored ? -1 : 1, 1]} rotation={[0.12, 0, 0.18]}>
        <sphereGeometry args={[RADIUS, 96, 64]} />
      </mesh>
    </group>
  );
}

/** An eclipsed sun over the vanishing point, with its reflection. */
export function Sun() {
  return (
    <>
      <Disc mirrored />
      <Disc mirrored={false} />
    </>
  );
}
