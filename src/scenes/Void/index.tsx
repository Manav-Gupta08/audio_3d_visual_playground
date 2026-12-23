import { ParticleField } from '@/scenes/shared/ParticleField';
import { SculptedType } from '@/scenes/shared/SculptedType';
import dust from '@/shaders/void/dust.glsl?raw';
import { LightRays } from './LightRays';
import { Rings } from './Rings';
import { Sculpture } from './Sculpture';
import { SpectrumHalo } from './SpectrumHalo';

const DUST_COUNT = 5000;

export function VoidScene() {
  return (
    <group>
      <LightRays />
      <SculptedType
        layer="voidType"
        text="VOID"
        size={2.7}
        depth={0.5}
        tracking={0.62}
        luminance={0.34}
        position={[0, 0.1, -3.2]}
      />
      <Sculpture />
      <SpectrumHalo />
      <Rings />
      <ParticleField layer="void" count={DUST_COUNT} motion={dust} seed={11} />
    </group>
  );
}
