import { Medusa } from './Medusa';
import { LightShafts, Water } from './Water';

export function AbyssScene() {
  return (
    <group>
      <Water />
      <LightShafts />
      <Medusa phase={0} strands={34} position={[0, 1.35, 0]} scale={1.25} />
      <Medusa phase={0.37} strands={16} position={[-4.6, 2.6, -4]} scale={0.62} />
      <Medusa phase={0.62} strands={16} position={[4.9, 0.6, -5]} scale={0.8} />
      <Medusa phase={0.81} strands={12} position={[3.1, 3.3, -8]} scale={0.6} />
    </group>
  );
}
