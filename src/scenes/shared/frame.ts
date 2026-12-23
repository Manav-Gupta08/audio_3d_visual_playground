/** Clamped timing shared by every animated object. */
export const frame = {
  /** Real seconds since the last frame. Use for damping and fades. */
  delta: 0,
  /** Seconds scaled by the motion speed setting. Use for animation. */
  motion: 0,
  /** Running total of `motion`, so changing speed never causes a jump. */
  time: 0,
};
