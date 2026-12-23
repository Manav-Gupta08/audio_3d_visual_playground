import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import fragmentShader from '@/shaders/nebula/core.frag.glsl?raw';
import vertexShader from '@/shaders/nebula/core.vert.glsl?raw';
import noise from '@/shaders/noise.glsl?raw';

/** The luminous heart. Bass widens it and sends rings outward. */
export function Core() {
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'nebula',
        glow: true,
        vertexShader,
        fragmentShader: noise + fragmentShader,
      }),
    [],
  );

  return (
    <mesh material={material} renderOrder={-1} frustumCulled={false}>
      <planeGeometry args={[6.4, 6.4]} />
    </mesh>
  );
}
