import { ParticleField } from '@/scenes/shared/ParticleField';
import haze from '@/shaders/horizon/haze.glsl?raw';
import { Monoliths } from './Monoliths';
import { Ridges } from './Ridges';
import { Sun } from './Sun';
import { HorizonGlow, WaterPlane } from './WaterPlane';

const PARTICLE_COUNT = 3000;

export function HorizonScene() {
  return (
    <group>
      <HorizonGlow />
      <Ridges />
      <Sun />
      <Monoliths />
      <WaterPlane />
      <ParticleField layer="horizon" count={PARTICLE_COUNT} motion={haze} seed={81} />
    </group>
  );
}
