import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Mesh } from 'three';
import { signal } from '@/audio/signal';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import { frame } from '@/scenes/shared/frame';
import { uniforms } from '@/scenes/shared/uniforms';
import studio from '@/shaders/studio.glsl?raw';
import fragmentShader from '@/shaders/void/ring.frag.glsl?raw';
import vertexShader from '@/shaders/void/ring.vert.glsl?raw';

interface RingProps {
  radius: number;
  tube: number;
  tilt: readonly [number, number];
  speed: number;
  phase: number;
}

const RINGS: RingProps[] = [
  { radius: 2.35, tube: 0.011, tilt: [1.25, 0.2], speed: 0.16, phase: 0 },
  { radius: 2.75, tube: 0.018, tilt: [1.72, -0.35], speed: -0.11, phase: 2.1 },
  { radius: 3.3, tube: 0.008, tilt: [1.45, 0.62], speed: 0.07, phase: 4.2 },
];

function Ring({ radius, tube, tilt, speed, phase }: RingProps) {
  const mesh = useRef<Mesh>(null);
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'void',
        vertexShader,
        fragmentShader: studio + fragmentShader,
        uniforms: { uPhase: { value: phase } },
      }),
    [phase],
  );

  useFrame(() => {
    if (!mesh.current) return;
    const drive = 1 + signal.mid * uniforms.uIntensity.value * 5;
    mesh.current.rotation.x += frame.motion * speed * drive;
    mesh.current.rotation.y += frame.motion * speed * 0.6 * drive;
  });

  return (
    <mesh ref={mesh} material={material} rotation={[tilt[0], tilt[1], 0]}>
      <torusGeometry args={[radius, tube, 10, 240]} />
    </mesh>
  );
}

/** Gyroscopic orbits whose spin follows the mid range. */
export function Rings() {
  return RINGS.map((ring) => <Ring key={ring.radius} {...ring} />);
}
