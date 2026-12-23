import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { DoubleSide, PlaneGeometry, type Mesh } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import fragmentShader from '@/shaders/void/spectrum.frag.glsl?raw';
import vertexShader from '@/shaders/void/spectrum.vert.glsl?raw';
import { createInstances } from '@/utils/instancing';

const BAR_COUNT = 192;

/** The full frequency distribution, mirrored around the sculpture. */
export function SpectrumHalo() {
  const mesh = useRef<Mesh>(null);

  const geometry = useDisposable(() => {
    const bars = new Float32Array(BAR_COUNT * 2);
    for (let i = 0; i < BAR_COUNT; i++) {
      const turn = i / BAR_COUNT;
      bars[i * 2] = turn * Math.PI * 2 - Math.PI / 2;
      // Lows meet at the bottom, highs at the top, symmetric left to right.
      bars[i * 2 + 1] = 1 - Math.abs(turn * 2 - 1);
    }
    return createInstances(new PlaneGeometry(1, 1), BAR_COUNT, { aBar: { data: bars, size: 2 } });
  }, []);

  const material = useDisposable(
    () =>
      createMaterial({ layer: 'void', glow: true, side: DoubleSide, vertexShader, fragmentShader }),
    [],
  );

  // Always faces the viewer, so the reading stays legible from any angle.
  useFrame(({ camera }) => mesh.current?.quaternion.copy(camera.quaternion));

  return <mesh ref={mesh} geometry={geometry} material={material} frustumCulled={false} />;
}
