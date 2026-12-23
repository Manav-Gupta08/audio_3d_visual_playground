import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { frame } from '@/scenes/shared/frame';
import { Cages } from './Cages';
import { useImpulse } from './impulse';
import { Crystal, Shards } from './Shards';

export function FractureScene() {
  const body = useRef<Group>(null);
  useImpulse();
  useFrame(() => {
    if (body.current) body.current.rotation.y += frame.delta * 0.06;
  });

  return (
    <group>
      <group ref={body}>
        <Crystal />
        <Shards />
      </group>
      <Cages />
    </group>
  );
}
