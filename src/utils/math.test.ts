import { describe, expect, it } from 'vitest';
import { clamp, damp, dampAsymmetric, smoothstep } from './math';

describe('damp', () => {
  it('converges to the same value regardless of frame rate', () => {
    const run = (fps: number) => {
      let value = 0;
      for (let i = 0; i < fps; i++) value = damp(value, 1, 4, 1 / fps);
      return value;
    };
    expect(run(30)).toBeCloseTo(run(144), 10);
  });

  it('never overshoots, even after a long stall', () => {
    expect(damp(0, 1, 8, 10)).toBeLessThanOrEqual(1);
  });
});

describe('dampAsymmetric', () => {
  it('rises faster than it falls', () => {
    const rise = dampAsymmetric(0, 1, 20, 3, 1 / 60);
    const fall = 1 - dampAsymmetric(1, 0, 20, 3, 1 / 60);
    expect(rise).toBeGreaterThan(fall);
  });
});

describe('clamp and smoothstep', () => {
  it('stay within bounds', () => {
    expect(clamp(4)).toBe(1);
    expect(clamp(-4)).toBe(0);
    expect(smoothstep(-1)).toBe(0);
    expect(smoothstep(0.5)).toBeCloseTo(0.5);
    expect(smoothstep(2)).toBe(1);
  });
});
