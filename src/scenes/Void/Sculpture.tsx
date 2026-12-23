import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Mesh } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import { frame } from '@/scenes/shared/frame';
import noise from '@/shaders/noise.glsl?raw';
import studio from '@/shaders/studio.glsl?raw';
import fragmentShader from '@/shaders/void/sculpture.frag.glsl?raw';
import vertexShader from '@/shaders/void/sculpture.vert.glsl?raw';

export function Sculpture() {
  const mesh = useRef<Mesh>(null);
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'void',
        vertexShader: noise + vertexShader,
        fragmentShader: studio + fragmentShader,
      }),
    [],
  );

  useFrame(() => {
    if (mesh.current) mesh.current.rotation.y += frame.motion * 0.08;
  });

  return (
    <mesh ref={mesh} material={material}>
      <sphereGeometry args={[1, 192, 128]} />
    </mesh>
  );
}
