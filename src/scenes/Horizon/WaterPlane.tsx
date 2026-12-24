import { DoubleSide } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import sky from '@/shaders/horizon/sky.glsl?raw';
import skyFragment from '@/shaders/horizon/sky.frag.glsl?raw';
import skyVertex from '@/shaders/horizon/sky.vert.glsl?raw';
import waterFragment from '@/shaders/horizon/water.frag.glsl?raw';
import waterVertex from '@/shaders/horizon/water.vert.glsl?raw';
import noise from '@/shaders/noise.glsl?raw';
import noiseSlope from '@/shaders/noise.slope.glsl?raw';

/** Drawn after mirrored geometry so that reflections sit inside the surface. */
export const WATER_ORDER = 2;

export function HorizonGlow() {
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'horizon',
        glow: true,
        side: DoubleSide,
        vertexShader: skyVertex,
        fragmentShader: sky + skyFragment,
      }),
    [],
  );
  return (
    <mesh material={material} position={[0, 0, -120]} renderOrder={-3}>
      <planeGeometry args={[420, 160]} />
    </mesh>
  );
}

export function WaterPlane() {
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'horizon',
        depthWrite: false,
        vertexShader: waterVertex,
        fragmentShader: noise + noiseSlope + sky + waterFragment,
      }),
    [],
  );
  return (
    <mesh
      material={material}
      rotation={[-Math.PI / 2, 0, 0]}
      position={[0, 0, -50]}
      renderOrder={WATER_ORDER}
    >
      <planeGeometry args={[420, 138]} />
    </mesh>
  );
}
