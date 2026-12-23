import { useFrame } from '@react-three/fiber';
import { useMemo } from 'react';
import { BackSide, ShaderMaterial, Vector3 } from 'three';
import type { EnvironmentId } from '@/config/environments';
import { useDisposable } from '@/hooks/useDisposable';
import fragmentShader from '@/shaders/backdrop.frag.glsl?raw';
import vertexShader from '@/shaders/backdrop.vert.glsl?raw';
import noise from '@/shaders/noise.glsl?raw';
import { useExperienceStore } from '@/store/experienceStore';
import { damp } from '@/utils/math';
import { frame } from './frame';
import { uniforms } from './uniforms';

interface Glow {
  direction: readonly [number, number, number];
  /** Higher is tighter. */
  spread: number;
  strength: number;
}

const GLOW: Record<EnvironmentId, Glow> = {
  void: { direction: [0, 0.1, -1], spread: 9, strength: 0.05 },
  nebula: { direction: [-0.3, 0.1, -1], spread: 3, strength: 0.03 },
  abyss: { direction: [0.1, 1, -0.35], spread: 3, strength: 0.11 },
  fracture: { direction: [-0.6, 0.5, -1], spread: 7, strength: 0.045 },
  horizon: { direction: [0, 0.03, -1], spread: 14, strength: 0.07 },
};

const LAMBDA = 3;

export function Backdrop() {
  const glow = GLOW[useExperienceStore((state) => state.environment)];
  const direction = useMemo(() => new Vector3(...glow.direction), [glow]);

  const material = useDisposable(
    () =>
      new ShaderMaterial({
        side: BackSide,
        depthWrite: false,
        depthTest: false,
        vertexShader,
        fragmentShader: noise + fragmentShader,
        uniforms: {
          ...uniforms,
          uGlowDirection: { value: new Vector3(0, 0, -1) },
          uGlowSpread: { value: 9 },
          uGlowStrength: { value: 0 },
        },
      }),
    [],
  );

  useFrame(() => {
    const { uGlowDirection, uGlowSpread, uGlowStrength } = material.uniforms;
    if (!uGlowDirection || !uGlowSpread || !uGlowStrength) return;
    const blend = 1 - Math.exp(-LAMBDA * frame.delta);
    (uGlowDirection.value as Vector3).lerp(direction, blend);
    uGlowSpread.value = damp(uGlowSpread.value, glow.spread, LAMBDA, frame.delta);
    uGlowStrength.value = damp(uGlowStrength.value, glow.strength, LAMBDA, frame.delta);
  });

  return (
    <mesh material={material} frustumCulled={false} renderOrder={-100}>
      <icosahedronGeometry args={[1, 3]} />
    </mesh>
  );
}
