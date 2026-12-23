import { DoubleSide, PlaneGeometry, type IUniform } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import noise from '@/shaders/noise.glsl?raw';
import vertexShader from '@/shaders/ribbon.vert.glsl?raw';
import { createInstances, createSeeds } from '@/utils/instancing';
import { createMaterial } from './createMaterial';
import type { Layer } from './presence';

interface RibbonsProps {
  layer: Layer;
  count: number;
  segments: number;
  /** GLSL defining `curve` and `curveWidth` plus any uniforms they read. */
  curve: string;
  fragmentShader: string;
  seed?: number;
  /** Must be a stable reference: a new object rebuilds the material. */
  uniforms?: Record<string, IUniform>;
}

/** Many flowing strands in one draw call, shaped entirely on the GPU. */
export function Ribbons({
  layer,
  count,
  segments,
  curve,
  fragmentShader,
  seed = 1,
  uniforms,
}: RibbonsProps) {
  const geometry = useDisposable(() => {
    const strip = new PlaneGeometry(1, 2, segments, 1);
    strip.translate(0.5, 0, 0);
    return createInstances(strip, count, { aSeed: createSeeds(count, seed) });
  }, [count, segments, seed]);

  const material = useDisposable(
    () =>
      createMaterial({
        layer,
        glow: true,
        side: DoubleSide,
        vertexShader: noise + curve + vertexShader,
        fragmentShader,
        uniforms,
      }),
    [layer, curve, fragmentShader, uniforms],
  );

  return <mesh geometry={geometry} material={material} frustumCulled={false} />;
}
