import { Rings } from './Rings';
import { Sculpture } from './Sculpture';

export function VoidScene() {
  return (
    <group>
      <Sculpture />
      <Rings />
    </group>
  );
}
