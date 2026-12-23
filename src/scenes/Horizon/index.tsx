import { HorizonGlow, WaterPlane } from './WaterPlane';

export function HorizonScene() {
  return (
    <group>
      <HorizonGlow />
      <WaterPlane />
    </group>
  );
}
