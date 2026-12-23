import { describe, expect, it } from 'vitest';
import { BeatDetector } from './BeatDetector';

const BINS = 24;
const FPS = 60;

function countBeats(seconds: number, levelAt: (time: number) => number) {
  const detector = new BeatDetector(BINS);
  const spectrum = new Float32Array(BINS);
  let beats = 0;
  for (let frame = 0; frame < seconds * FPS; frame++) {
    spectrum.fill(levelAt(frame / FPS));
    if (detector.update(spectrum, 1 / FPS)) beats += 1;
  }
  return beats;
}

describe('BeatDetector', () => {
  it('counts kicks at 120 beats per minute', () => {
    const kick = (time: number) => Math.exp(-(time % 0.5) * 12) * 0.8;
    expect(countBeats(8, kick)).toBe(16);
  });

  it('ignores a steady tone after its onset', () => {
    expect(countBeats(8, (time) => (time < 1 ? 0 : 0.6))).toBe(1);
  });

  it('ignores silence', () => {
    expect(countBeats(4, () => 0)).toBe(0);
  });

  it('ignores a slow swell', () => {
    expect(countBeats(8, (time) => time / 10)).toBe(0);
  });
});
