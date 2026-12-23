import { clamp } from '@/utils/math';

export interface FrequencyRange {
  low: number;
  high: number;
}

export const BANDS = {
  bass: { low: 25, high: 160 },
  mid: { low: 250, high: 2400 },
  treble: { low: 3200, high: 12000 },
} as const satisfies Record<string, FrequencyRange>;

/** Mean magnitude (0–1) of the FFT bins inside a frequency range. */
export function bandLevel(bins: Uint8Array, sampleRate: number, { low, high }: FrequencyRange) {
  const hertzPerBin = sampleRate / 2 / bins.length;
  const first = clamp(Math.floor(low / hertzPerBin), 0, bins.length - 1);
  const last = clamp(Math.ceil(high / hertzPerBin), first + 1, bins.length);
  let sum = 0;
  for (let i = first; i < last; i++) sum += bins[i] ?? 0;
  return sum / (last - first) / 255;
}

/**
 * Resamples linear FFT bins onto a logarithmic axis, which spreads musical
 * content evenly instead of crowding it into the first few values.
 */
export function toLogSpectrum(
  bins: Uint8Array,
  sampleRate: number,
  output: Float32Array,
  { low, high }: FrequencyRange = { low: 32, high: 14000 },
) {
  const hertzPerBin = sampleRate / 2 / bins.length;
  const ratio = high / low;
  for (let i = 0; i < output.length; i++) {
    const from = (low * ratio ** (i / output.length)) / hertzPerBin;
    const to = (low * ratio ** ((i + 1) / output.length)) / hertzPerBin;
    if (to - from < 1) {
      // Narrower than one bin: interpolate between neighbours.
      const index = Math.floor(from);
      const a = bins[index] ?? 0;
      const b = bins[index + 1] ?? a;
      output[i] = (a + (b - a) * (from - index)) / 255;
    } else {
      let peak = 0;
      for (let j = Math.floor(from); j < to; j++) peak = Math.max(peak, bins[j] ?? 0);
      output[i] = peak / 255;
    }
  }
}

/** Root mean square of a byte time-domain buffer, 0–1. */
export function rootMeanSquare(waveform: Uint8Array) {
  let sum = 0;
  for (const sample of waveform) {
    const centred = (sample - 128) / 128;
    sum += centred * centred;
  }
  return Math.sqrt(sum / waveform.length);
}

/**
 * Rescales a level against its own recent peak so quiet masters move the scene
 * as much as loud ones, while true silence stays at zero.
 */
export class AdaptiveRange {
  private peak: number;

  constructor(
    private readonly floor = 0.22,
    private readonly recoverySeconds = 9,
  ) {
    this.peak = floor;
  }

  normalize(level: number, delta: number) {
    const decay = Math.exp(-delta / this.recoverySeconds);
    this.peak = Math.max(level, this.floor + (this.peak - this.floor) * decay);
    return clamp(level / this.peak);
  }

  reset() {
    this.peak = this.floor;
  }
}
