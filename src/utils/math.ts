export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));

export const lerp = (from: number, to: number, amount: number) => from + (to - from) * amount;

export const smoothstep = (value: number) => {
  const x = clamp(value);
  return x * x * (3 - 2 * x);
};

/**
 * Exponential smoothing that converges at the same speed at any frame rate.
 * `lambda` is roughly the inverse of the time constant in seconds.
 */
export const damp = (current: number, target: number, lambda: number, delta: number) =>
  lerp(current, target, 1 - Math.exp(-lambda * delta));

/** Quick to rise, slow to fall: keeps hits legible without flicker. */
export const dampAsymmetric = (
  current: number,
  target: number,
  attack: number,
  release: number,
  delta: number,
) => damp(current, target, target > current ? attack : release, delta);
