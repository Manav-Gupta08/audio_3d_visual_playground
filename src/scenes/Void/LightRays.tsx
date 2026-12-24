import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import noise from '@/shaders/noise.glsl?raw';
import fragmentShader from '@/shaders/void/rays.frag.glsl?raw';
import vertexShader from '@/shaders/void/rays.vert.glsl?raw';

/** Backlight shafts fanning out from behind the sculpture. */
export function LightRays() {
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'void',
        glow: true,
        vertexShader: noise + vertexShader,
        fragmentShader,
      }),
    [],
  );

  return (
    <mesh material={material} position={[0, 0, -4]}>
      <ringGeometry args={[0.1, 11, 320, 1]} />
    </mesh>
  );
}
