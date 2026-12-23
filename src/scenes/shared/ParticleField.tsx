import { InstancedBufferAttribute, InstancedBufferGeometry, PlaneGeometry } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import noise from '@/shaders/noise.glsl?raw';
import particle from '@/shaders/particle.glsl?raw';
import fragmentShader from '@/shaders/particles.frag.glsl?raw';
import vertexShader from '@/shaders/particles.vert.glsl?raw';
import { createRandom } from '@/utils/random';
import { createMaterial } from './createMaterial';
import type { Layer } from './presence';

interface ParticleFieldProps {
  layer: Layer;
  count: number;
  /** GLSL defining `Particle particle(vec4 seed)` plus any uniforms it reads. */
  motion: string;
  seed?: number;
}

/** GPU-animated billboards drawn in a single instanced call. */
export function ParticleField({ layer, count, motion, seed = 1 }: ParticleFieldProps) {
  const geometry = useDisposable(() => {
    const random = createRandom(seed);
    const quad = new PlaneGeometry(1, 1);
    const instanced = new InstancedBufferGeometry();
    instanced.index = quad.index;
    instanced.setAttribute('position', quad.getAttribute('position'));
    instanced.setAttribute(
      'aSeed',
      new InstancedBufferAttribute(Float32Array.from({ length: count * 4 }, random), 4),
    );
    instanced.instanceCount = count;
    return instanced;
  }, [count, seed]);

  const material = useDisposable(
    () =>
      createMaterial({
        layer,
        glow: true,
        vertexShader: noise + particle + motion + vertexShader,
        fragmentShader,
      }),
    [layer, motion],
  );

  return <mesh geometry={geometry} material={material} frustumCulled={false} />;
}
