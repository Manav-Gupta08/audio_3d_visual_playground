import { ParticleField } from '@/scenes/shared/ParticleField';
import dust from '@/shaders/void/dust.glsl?raw';
import { LightRays } from './LightRays';
import { Rings } from './Rings';
import { Sculpture } from './Sculpture';

const DUST_COUNT = 5000;

export function VoidScene() {
  return (
    <group>
      <LightRays />
      <Sculpture />
      <Rings />
      <ParticleField layer="void" count={DUST_COUNT} motion={dust} seed={11} />
    </group>
  );
}
