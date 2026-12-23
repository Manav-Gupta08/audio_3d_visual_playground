import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import type { Group } from 'three';
import { frame } from '@/scenes/shared/frame';
import { FocusObject } from '@/scenes/shared/FocusObject';
import { ParticleField } from '@/scenes/shared/ParticleField';
import splinters from '@/shaders/fracture/splinters.glsl?raw';
import { BrokenType } from './BrokenType';
import { Cages } from './Cages';
import { DepthPlanes } from './DepthPlanes';
import { impulse, useImpulse } from './impulse';
import { Crystal, Shards } from './Shards';

const SPLINTER_COUNT = 1800;

export function FractureScene() {
  const body = useRef<Group>(null);
  useImpulse();
  useFrame(() => {
    if (body.current) body.current.rotation.y += frame.motion * 0.06;
  });

  return (
    <group>
      <BrokenType />
      <DepthPlanes />
      <FocusObject environment="fracture">
        <group ref={body}>
          <Crystal />
          <Shards />
        </group>
        <Cages />
      </FocusObject>
      <ParticleField
        layer="fracture"
        count={SPLINTER_COUNT}
        motion={splinters}
        seed={63}
        uniforms={impulse}
      />
    </group>
  );
}
