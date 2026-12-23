import { Vector3 } from 'three';
import type { EnvironmentId } from '@/config/environments';

/**
 * Mutable input state. Listeners write the raw targets here; the frame loop
 * damps towards them.
 */
export const interaction = {
  /** Pointer position in the window, -1 to 1 on both axes. */
  pointer: { x: 0, y: 0 },
  /** Radians the camera has been dragged around the scene. */
  orbit: { yaw: 0, pitch: 0 },
  /** Radians the focus object has been turned. */
  spin: { yaw: 0, pitch: 0 },
  /** Multiplier on the framing distance. */
  zoom: 1,
  /** Set to 1 by a click, then decays. */
  pulse: 0,
};

/** The object in each environment that can be picked up and turned. */
export const FOCUS: Record<EnvironmentId, { center: Vector3; radius: number }> = {
  void: { center: new Vector3(0, 0, 0), radius: 1.7 },
  nebula: { center: new Vector3(0, 0, 0), radius: 2.4 },
  abyss: { center: new Vector3(0, 1.2, 0), radius: 1.7 },
  fracture: { center: new Vector3(0, 0, 0), radius: 1.6 },
  horizon: { center: new Vector3(0, 2.35, -3), radius: 1.6 },
};

/** How far the camera may orbit before the edges of a set would show. */
export const ORBIT_LIMITS: Record<EnvironmentId, { yaw: number; pitch: number }> = {
  void: { yaw: 1.1, pitch: 0.5 },
  nebula: { yaw: Infinity, pitch: 0.7 },
  abyss: { yaw: 0.55, pitch: 0.16 },
  fracture: { yaw: 0.6, pitch: 0.45 },
  horizon: { yaw: 0.3, pitch: 0.03 },
};

export const ZOOM_RANGE = { min: 0.7, max: 1.35 };

export function resetView() {
  interaction.orbit.yaw = 0;
  interaction.orbit.pitch = 0;
  interaction.spin.yaw = 0;
  interaction.spin.pitch = 0;
  interaction.zoom = 1;
}
