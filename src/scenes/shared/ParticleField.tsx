import { useEffect } from 'react';
import { PlaneGeometry, type IUniform } from 'three';
import { QUALITY } from '@/config/quality';
import { useDisposable } from '@/hooks/useDisposable';
import noise from '@/shaders/noise.glsl?raw';
import particle from '@/shaders/particle.glsl?raw';
import fragmentShader from '@/shaders/particles.frag.glsl?raw';
import vertexShader from '@/shaders/particles.vert.glsl?raw';
import { useSettingsStore } from '@/store/settingsStore';
import { createInstances, createSeeds } from '@/utils/instancing';
import { createMaterial } from './createMaterial';
import type { Layer } from './presence';

interface ParticleFieldProps {
  layer: Layer;
  /** Population at full density on the highest quality tier. */
  count: number;
  /** GLSL defining `Particle particle(vec4 seed)` plus any uniforms it reads. */
  motion: string;
  seed?: number;
  /** Must be a stable reference: a new object rebuilds the material. */
  uniforms?: Record<string, IUniform>;
}

/** GPU-animated billboards drawn in a single instanced call. */
export function ParticleField({ layer, count, motion, seed = 1, uniforms }: ParticleFieldProps) {
  const geometry = useDisposable(
    () => createInstances(new PlaneGeometry(1, 1), count, { aSeed: createSeeds(count, seed) }),
    [count, seed],
  );

  const material = useDisposable(
    () =>
      createMaterial({
        layer,
        glow: true,
        vertexShader: noise + particle + motion + vertexShader,
        fragmentShader,
        uniforms,
      }),
    [layer, motion, uniforms],
  );

  // Trimming the instance count changes density without rebuilding anything.
  const density = useSettingsStore((state) => state.density);
  const share = useSettingsStore((state) => QUALITY[state.quality].particles);
  useEffect(() => {
    geometry.instanceCount = Math.round(count * share * density);
  }, [geometry, count, share, density]);

  return <mesh geometry={geometry} material={material} frustumCulled={false} />;
}
