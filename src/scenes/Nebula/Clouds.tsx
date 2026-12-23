import { useFrame } from '@react-three/fiber';
import { useMemo } from 'react';
import { BackSide, CustomBlending, OneFactor, OneMinusSrcAlphaFactor } from 'three';
import { signal } from '@/audio/signal';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import { frame } from '@/scenes/shared/frame';
import { uniforms } from '@/scenes/shared/uniforms';
import fragmentShader from '@/shaders/nebula/clouds.frag.glsl?raw';
import vertexShader from '@/shaders/nebula/clouds.vert.glsl?raw';
import { createNoiseVolume } from '@/utils/noiseVolume';

const STEPS = 26;

/** Ray-marched dust lit from its centre. */
export function Clouds() {
  const volume = useDisposable(() => createNoiseVolume(), []);
  const drift = useMemo(() => ({ value: 0 }), []);
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'nebula',
        side: BackSide,
        depthWrite: false,
        // The shader accumulates premultiplied light.
        blending: CustomBlending,
        blendSrc: OneFactor,
        blendDst: OneMinusSrcAlphaFactor,
        vertexShader,
        fragmentShader,
        uniforms: { uVolume: { value: volume }, uDrift: drift, uSteps: { value: STEPS } },
      }),
    [volume, drift],
  );

  useFrame(() => {
    const push = signal.mid * 1.6 + signal.treble * 0.5;
    drift.value += frame.motion * (0.12 + push * uniforms.uIntensity.value);
  });

  return (
    <mesh material={material} renderOrder={-2}>
      <sphereGeometry args={[6.05, 32, 24]} />
    </mesh>
  );
}
