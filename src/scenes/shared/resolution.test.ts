import { describe, expect, it } from 'vitest';
import { median, nextResolution } from './resolution';

describe('nextResolution', () => {
  it('leaves smooth playback alone', () => {
    expect(nextResolution(1, 16.7, 0.5)).toBe(1);
    expect(nextResolution(0.8, 10, 0.5)).toBe(0.8);
  });

  it('gives up only as much as the frame time calls for', () => {
    const mild = nextResolution(1, 24, 0.5);
    const heavy = nextResolution(1, 28, 0.5);
    expect(mild).toBeLessThan(1);
    expect(mild).toBeGreaterThan(heavy);
  });

  it('limits a single drop and stops at the floor', () => {
    expect(nextResolution(1, 400, 0.5)).toBeCloseTo(0.8);
    expect(nextResolution(0.6, 400, 0.5)).toBe(0.5);
    expect(nextResolution(0.5, 400, 0.5)).toBe(0.5);
  });
});

describe('median', () => {
  it('ignores a single stall', () => {
    expect(median([16, 17, 900, 16, 17])).toBe(17);
  });

  it('handles no readings', () => {
    expect(median([])).toBe(0);
  });
});
