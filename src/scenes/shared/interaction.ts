/** Mutable input state. Listeners write targets; the frame loop damps towards them. */
export const interaction = {
  /** Pointer position in the window, -1 to 1 on both axes. */
  pointer: { x: 0, y: 0 },
};
