import { useFrame } from '@react-three/fiber';
import { useRef, type ReactNode } from 'react';
import type { Group } from 'three';
import type { EnvironmentId } from '@/config/environments';
import { useExperienceStore } from '@/store/experienceStore';
import { damp } from '@/utils/math';
import { frame } from './frame';
import { FOCUS, interaction } from './interaction';

const LAMBDA = 5;

interface FocusObjectProps {
  environment: EnvironmentId;
  children: ReactNode;
}

/** Turns its children, about their own centre, as the visitor drags them. */
export function FocusObject({ environment, children }: FocusObjectProps) {
  const group = useRef<Group>(null);
  const { center } = FOCUS[environment];

  useFrame(() => {
    if (!group.current) return;
    // An outgoing scene keeps its pose while it fades.
    if (useExperienceStore.getState().environment !== environment) return;
    const { rotation } = group.current;
    rotation.x = damp(rotation.x, interaction.spin.pitch, LAMBDA, frame.delta);
    rotation.y = damp(rotation.y, interaction.spin.yaw, LAMBDA, frame.delta);
  });

  return (
    <group ref={group} position={center}>
      <group position={[-center.x, -center.y, -center.z]}>{children}</group>
    </group>
  );
}
