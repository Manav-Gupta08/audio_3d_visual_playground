import { useRef } from 'react';
import type { Group } from 'three';
import { useFitScale } from '@/hooks/useFitScale';
import { SculptedType } from '@/scenes/shared/SculptedType';
import { measureType } from '@/utils/typeGeometry';

const TYPE = { text: 'VOID', size: 2.6, tracking: 0.5 };
const WIDTH = measureType(TYPE.text, TYPE.size, TYPE.tracking);
const DEPTH = -3.2;

/** Monumental type behind the sculpture. On narrow screens it rises clear of it. */
export function Monument() {
  const group = useRef<Group>(null);
  useFitScale(group, {
    width: WIDTH,
    depth: DEPTH,
    share: 0.82,
    onScale: (object, scale) => {
      object.position.y = 0.1 + (1 - scale) * 6.5;
    },
  });

  return (
    <group ref={group} position={[0, 0.1, DEPTH]}>
      <SculptedType layer="voidType" {...TYPE} depth={0.5} luminance={0.34} />
    </group>
  );
}
