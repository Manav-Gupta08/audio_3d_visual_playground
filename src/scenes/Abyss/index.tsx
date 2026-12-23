import { FocusObject } from '@/scenes/shared/FocusObject';
import { ParticleField } from '@/scenes/shared/ParticleField';
import { Ribbons } from '@/scenes/shared/Ribbons';
import kelpCurve from '@/shaders/abyss/kelp.glsl?raw';
import kelpFragment from '@/shaders/abyss/kelp.frag.glsl?raw';
import plankton from '@/shaders/abyss/plankton.glsl?raw';
import { Buoys } from './Buoys';
import { Medusa } from './Medusa';
import { LightShafts, Water } from './Water';

const PLANKTON_COUNT = 4000;

export function AbyssScene() {
  return (
    <group>
      <Water />
      <LightShafts />
      <Ribbons
        layer="abyss"
        count={46}
        segments={48}
        curve={kelpCurve}
        fragmentShader={kelpFragment}
        seed={41}
      />
      <Buoys />
      <FocusObject environment="abyss">
        <Medusa phase={0} strands={34} position={[0, 1.35, 0]} scale={1.25} />
      </FocusObject>
      <Medusa phase={0.37} strands={16} position={[-4.6, 2.6, -4]} scale={0.62} />
      <Medusa phase={0.62} strands={16} position={[4.9, 0.6, -5]} scale={0.8} />
      <Medusa phase={0.81} strands={12} position={[3.1, 3.3, -8]} scale={0.6} />
      <ParticleField layer="abyss" count={PLANKTON_COUNT} motion={plankton} seed={43} />
    </group>
  );
}
