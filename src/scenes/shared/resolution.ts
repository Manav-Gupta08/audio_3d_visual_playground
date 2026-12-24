/** Slower than this (45 fps) is worth trading some resolution for. */
const SLOW_MS = 1000 / 45;
/** What a change aims for, with enough margin that one step usually settles it. */
const TARGET_MS = 1000 / 55;
/** A single reading never takes more than this, in case it was a passing stall. */
const LARGEST_DROP = 0.2;
const STEP = 0.05;

/**
 * The share of full resolution to use next, given the typical frame time at the
 * current share. GPU cost follows the pixel count, so it falls with the square
 * of the share. It never rises: recovering would make resolution oscillate.
 */
export function nextResolution(share: number, frameMs: number, floor: number) {
  if (frameMs <= SLOW_MS || share <= floor) return share;
  const wanted = Math.floor((share * Math.sqrt(TARGET_MS / frameMs)) / STEP) * STEP;
  return Math.max(floor, share - LARGEST_DROP, wanted);
}

/** The middle value ignores the odd long frame, such as a shader compiling. */
export function median(values: readonly number[]) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)] ?? 0;
}
