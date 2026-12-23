import { useFrame } from '@react-three/fiber';
import { useState, type ComponentType } from 'react';
import type { EnvironmentId } from '@/config/environments';
import { useExperienceStore } from '@/store/experienceStore';
import { AbyssScene } from '../Abyss';
import { FractureScene } from '../Fracture';
import { HorizonScene } from '../Horizon';
import { NebulaScene } from '../Nebula';
import { VoidScene } from '../Void';
import { presence } from './presence';

const SCENES: Record<EnvironmentId, ComponentType> = {
  void: VoidScene,
  nebula: NebulaScene,
  abyss: AbyssScene,
  fracture: FractureScene,
  horizon: HorizonScene,
};

/**
 * Mounts the active environment and keeps outgoing ones alive until they have
 * faded completely, so the canvas itself never unmounts and nothing hard-cuts.
 */
export function SceneManager() {
  const active = useExperienceStore((state) => state.environment);
  const [mounted, setMounted] = useState<EnvironmentId[]>([active]);

  if (!mounted.includes(active)) setMounted([...mounted, active]);

  useFrame(() => {
    const isGone = (id: EnvironmentId) => id !== active && presence[id].value === 0;
    if (mounted.some(isGone)) setMounted((ids) => ids.filter((id) => !isGone(id)));
  });

  return mounted.map((id) => {
    const Scene = SCENES[id];
    return <Scene key={id} />;
  });
}
