import { useMemo } from 'react';
import { DoubleSide, PlaneGeometry } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import noise from '@/shaders/noise.glsl?raw';
import ridgeFragment from '@/shaders/horizon/ridge.frag.glsl?raw';
import ridgeVertex from '@/shaders/horizon/ridge.vert.glsl?raw';

const SEGMENTS = 420;

const RIDGES = [
  { depth: -78, halfWidth: 110, scale: 11, haze: 1 },
  { depth: -56, halfWidth: 84, scale: 7, haze: 0.55 },
  { depth: -38, halfWidth: 62, scale: 3.8, haze: 0.12 },
] as const;

type RidgeProps = (typeof RIDGES)[number] & { index: number; mirrored: boolean };

function Ridge({ depth, halfWidth, scale, haze, index, mirrored }: RidgeProps) {
  const own = useMemo(
    () => ({
      uPhase: { value: index * 0.71 + 0.13 },
      uScale: { value: scale },
      uHaze: { value: haze },
      uMirror: { value: mirrored ? 1 : 0 },
    }),
    [index, scale, haze, mirrored],
  );
  const geometry = useDisposable(
    () => new PlaneGeometry(2, 1, SEGMENTS, 6).translate(0, 0.5, 0),
    [],
  );
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'horizon',
        side: DoubleSide,
        vertexShader: noise + ridgeVertex,
        fragmentShader: ridgeFragment,
        uniforms: own,
      }),
    [own],
  );

  return (
    <mesh
      geometry={geometry}
      material={material}
      position={[0, 0, depth]}
      scale={[halfWidth, mirrored ? -1 : 1, 1]}
      frustumCulled={false}
      renderOrder={-2}
    />
  );
}

/** Three ranges whose outline is the live spectrum, each with a reflection. */
export function Ridges() {
  return RIDGES.flatMap((ridge, index) =>
    [false, true].map((mirrored) => (
      <Ridge key={`${ridge.depth}${mirrored}`} {...ridge} index={index} mirrored={mirrored} />
    )),
  );
}
