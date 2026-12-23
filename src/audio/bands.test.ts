import { describe, expect, it } from 'vitest';
import { AdaptiveRange, BANDS, bandLevel, rootMeanSquare, toLogSpectrum } from './bands';

const SAMPLE_RATE = 48000;
const BIN_COUNT = 1024;

/** A spectrum containing a single tone. */
const tone = (hertz: number) => {
  const bins = new Uint8Array(BIN_COUNT);
  bins[Math.round(hertz / (SAMPLE_RATE / 2 / BIN_COUNT))] = 255;
  return bins;
};

describe('bandLevel', () => {
  it.each([
    ['bass', 80],
    ['mid', 1000],
    ['treble', 6000],
  ] as const)('places a %s tone in its own band only', (name, hertz) => {
    const bins = tone(hertz);
    for (const [band, range] of Object.entries(BANDS)) {
      const level = bandLevel(bins, SAMPLE_RATE, range);
      if (band === name) expect(level).toBeGreaterThan(0);
      else expect(level).toBe(0);
    }
  });

  it('is 1 for a full-scale spectrum', () => {
    const bins = new Uint8Array(BIN_COUNT).fill(255);
    expect(bandLevel(bins, SAMPLE_RATE, BANDS.mid)).toBe(1);
  });
});

describe('toLogSpectrum', () => {
  it('orders tones from low to high', () => {
    const peakOf = (hertz: number) => {
      const output = new Float32Array(64);
      toLogSpectrum(tone(hertz), SAMPLE_RATE, output);
      return output.indexOf(Math.max(...output));
    };
    expect(peakOf(100)).toBeLessThan(peakOf(1000));
    expect(peakOf(1000)).toBeLessThan(peakOf(8000));
  });
});

describe('rootMeanSquare', () => {
  it('is zero for silence and near one for a square wave', () => {
    expect(rootMeanSquare(new Uint8Array(256).fill(128))).toBe(0);
    expect(
      rootMeanSquare(Uint8Array.from({ length: 256 }, (_, i) => (i % 2 ? 255 : 0))),
    ).toBeCloseTo(1, 1);
  });
});

describe('AdaptiveRange', () => {
  it('lifts consistently quiet material', () => {
    const range = new AdaptiveRange();
    let level = 0;
    for (let i = 0; i < 60; i++) level = range.normalize(0.2, 1 / 60);
    expect(level).toBeGreaterThan(0.85);
  });

  it('keeps silence silent', () => {
    expect(new AdaptiveRange().normalize(0, 1 / 60)).toBe(0);
  });
});
