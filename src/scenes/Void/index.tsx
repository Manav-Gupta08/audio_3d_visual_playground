import { ParticleField } from '@/scenes/shared/ParticleField';
import dust from '@/shaders/void/dust.glsl?raw';
import { LightRays } from './LightRays';
import { Monument } from './Monument';
import { Rings } from './Rings';
import { Sculpture } from './Sculpture';
import { SpectrumHalo } from './SpectrumHalo';

const DUST_COUNT = 5000;

export function VoidScene() {
  return (
    <group>
      <LightRays />
      <Monument />
      <Sculpture />
      <SpectrumHalo />
      <Rings />
      <ParticleField layer="void" count={DUST_COUNT} motion={dust} seed={11} />
    </group>
  );
}
