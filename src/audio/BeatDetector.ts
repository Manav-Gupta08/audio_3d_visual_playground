import { damp } from '@/utils/math';

const AVERAGE_LAMBDA = 1.6;
/** How far above its running average a rise must be to count. */
const THRESHOLD = 1.7;
const FLOOR = 0.018;
/** Fastest repeat allowed, equivalent to 330 beats per minute. */
const COOLDOWN_SECONDS = 0.18;

/**
 * Finds transients from spectral flux: the total rise in low and low-mid bins
 * since the previous frame, compared against an adaptive threshold.
 */
export class BeatDetector {
  private previous: Float32Array;
  private average = 0;
  private cooldown = 0;

  constructor(private readonly binCount: number) {
    this.previous = new Float32Array(binCount);
  }

  /** Returns true on the frame a transient lands. */
  update(spectrum: Float32Array, delta: number): boolean {
    let flux = 0;
    for (let i = 0; i < this.binCount; i++) {
      const value = spectrum[i] ?? 0;
      flux += Math.max(0, value - (this.previous[i] ?? 0));
      this.previous[i] = value;
    }
    flux /= this.binCount;

    this.cooldown = Math.max(0, this.cooldown - delta);
    const isBeat = this.cooldown === 0 && flux > this.average * THRESHOLD + FLOOR;
    this.average = damp(this.average, flux, AVERAGE_LAMBDA, delta);
    if (isBeat) this.cooldown = COOLDOWN_SECONDS;
    return isBeat;
  }

  reset() {
    this.previous.fill(0);
    this.average = 0;
    this.cooldown = 0;
  }
}
