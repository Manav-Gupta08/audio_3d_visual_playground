import { SphereGeometry } from 'three';
import { useDisposable } from '@/hooks/useDisposable';
import { createMaterial } from '@/scenes/shared/createMaterial';
import { Ribbons } from '@/scenes/shared/Ribbons';
import buoyFragment from '@/shaders/abyss/buoy.frag.glsl?raw';
import buoyVertex from '@/shaders/abyss/buoy.vert.glsl?raw';
import buoys from '@/shaders/abyss/buoys.glsl?raw';
import tetherCurve from '@/shaders/abyss/tether.glsl?raw';
import tetherFragment from '@/shaders/abyss/tether.frag.glsl?raw';
import water from '@/shaders/abyss/water.glsl?raw';
import noise from '@/shaders/noise.glsl?raw';
import studio from '@/shaders/studio.glsl?raw';
import { createInstances, createSeeds } from '@/utils/instancing';

const COUNT = 9;
const SEED = 47;

/** Moored lamps that ride the same swell as the surface and flash on beats. */
export function Buoys() {
  const geometry = useDisposable(
    () =>
      createInstances(new SphereGeometry(0.17, 28, 20), COUNT, { aSeed: createSeeds(COUNT, SEED) }),
    [],
  );
  const material = useDisposable(
    () =>
      createMaterial({
        layer: 'abyss',
        vertexShader: noise + water + buoys + buoyVertex,
        fragmentShader: studio + buoyFragment,
      }),
    [],
  );

  return (
    <>
      <mesh geometry={geometry} material={material} frustumCulled={false} />
      <Ribbons
        layer="abyss"
        count={COUNT}
        segments={24}
        curve={water + buoys + tetherCurve}
        fragmentShader={tetherFragment}
        seed={SEED}
      />
    </>
  );
}
