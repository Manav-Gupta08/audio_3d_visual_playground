import { FocusObject } from '@/scenes/shared/FocusObject';
import { ParticleField } from '@/scenes/shared/ParticleField';
import { Ribbons } from '@/scenes/shared/Ribbons';
import bursts from '@/shaders/nebula/bursts.glsl?raw';
import filamentCurve from '@/shaders/nebula/filaments.glsl?raw';
import filamentShader from '@/shaders/nebula/filaments.frag.glsl?raw';
import stars from '@/shaders/nebula/stars.glsl?raw';
import { Clouds } from './Clouds';
import { Core } from './Core';

const STAR_COUNT = 3500;
const BURST_COUNT = 1600;

export function NebulaScene() {
  return (
    <group>
      <ParticleField layer="nebula" count={STAR_COUNT} motion={stars} seed={21} />
      <FocusObject environment="nebula">
        <Clouds />
        <Core />
        <Ribbons
          layer="nebula"
          count={26}
          segments={120}
          curve={filamentCurve}
          fragmentShader={filamentShader}
          seed={22}
        />
        <ParticleField layer="nebula" count={BURST_COUNT} motion={bursts} seed={23} />
      </FocusObject>
    </group>
  );
}
