import { Ridges } from './Ridges';
import { HorizonGlow, WaterPlane } from './WaterPlane';

export function HorizonScene() {
  return (
    <group>
      <HorizonGlow />
      <Ridges />
      <WaterPlane />
    </group>
  );
}
