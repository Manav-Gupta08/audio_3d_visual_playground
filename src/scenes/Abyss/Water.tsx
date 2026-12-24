import { useMemo } from 'react';
import { DoubleSide, PlaneGeometry } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import ceilingFragment from '@/shaders/abyss/ceiling.frag.glsl?raw';
import floorFragment from '@/shaders/abyss/floor.frag.glsl?raw';
import shaftFragment from '@/shaders/abyss/shafts.frag.glsl?raw';
import shaftVertex from '@/shaders/abyss/shafts.vert.glsl?raw';
import surfaceVertex from '@/shaders/abyss/surface.vert.glsl?raw';
import water from '@/shaders/abyss/water.glsl?raw';
import noise from '@/shaders/noise.glsl?raw';

const CEILING_HEIGHT = 5.4;
const FLOOR_HEIGHT = -4;
const SHAFT_WIDTH = 26;

/** The lit surface overhead and the seabed below, sharing one swell. */
export function Water() {
  const plane = useDisposable(() => new PlaneGeometry(56, 56, 90, 90).rotateX(-Math.PI / 2), []);
  const ceiling = useDisposable(
    () =>
      createMaterial({
        layer: 'abyss',
        glow: true,
        side: DoubleSide,
        vertexShader: noise + water + surfaceVertex,
        fragmentShader: noise + water + ceilingFragment,
        uniforms: { uLift: { value: 1 } },
      }),
    [],
  );
  const floor = useDisposable(
    () =>
      createMaterial({
        layer: 'abyss',
        depthWrite: false,
        vertexShader: noise + water + surfaceVertex,
        fragmentShader: noise + water + floorFragment,
        uniforms: { uLift: { value: 0.35 } },
      }),
    [],
  );

  return (
    <>
      <mesh geometry={plane} material={ceiling} position={[0, CEILING_HEIGHT, 0]} />
      <mesh geometry={plane} material={floor} position={[0, FLOOR_HEIGHT, 0]} renderOrder={-1} />
    </>
  );
}

function ShaftPlane({ depth, phase }: { depth: number; phase: number }) {
  const own = useMemo(
    () => ({ uPhase: { value: phase }, uHalfWidth: { value: SHAFT_WIDTH / 2 } }),
    [phase],
  );
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'abyss',
        glow: true,
        vertexShader: noise + shaftVertex,
        fragmentShader: shaftFragment,
        uniforms: own,
      }),
    [own],
  );
  return (
    <mesh material={material} position={[0, 1.2, depth]} rotation={[0, 0, 0.16]}>
      <planeGeometry args={[SHAFT_WIDTH, 13, 160, 3]} />
    </mesh>
  );
}

/** Two sheets of light at different depths, so parallax separates them. */
export function LightShafts() {
  return (
    <>
      <ShaftPlane depth={-7} phase={0.2} />
      <ShaftPlane depth={-2} phase={1.9} />
    </>
  );
}
