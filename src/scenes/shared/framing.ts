import type { EnvironmentId } from '@/config/environments';

export interface Framing {
  position: readonly [number, number, number];
  target: readonly [number, number, number];
  fov: number;
}

export const LANDING_FRAMING: Framing = {
  position: [0, -0.35, 11.5],
  target: [0, -0.45, 0],
  fov: 36,
};

export const FRAMING: Record<EnvironmentId, Framing> = {
  void: { position: [0, 0.9, 9], target: [0, 0.1, 0], fov: 40 },
  nebula: { position: [2.4, 1.2, 9.5], target: [0, 0, 0], fov: 48 },
  abyss: { position: [-1.6, -1.1, 9.2], target: [0, 0.7, 0], fov: 46 },
  fracture: { position: [3.2, 1.4, 9.4], target: [0, 0, 0], fov: 38 },
  horizon: { position: [0, 1.15, 10], target: [0, 1.75, 0], fov: 44 },
};
