import { describe, expect, it } from 'vitest';
import { DEFAULT_SETTINGS, sanitizeSettings } from './settings';

describe('sanitizeSettings', () => {
  it.each([undefined, null, 'text', 4, []])('falls back to defaults for %s', (input) => {
    expect(sanitizeSettings(input)).toEqual(DEFAULT_SETTINGS);
  });

  it('keeps valid values', () => {
    const settings = { ...DEFAULT_SETTINGS, intensity: 0.4, palette: 'cyan', quality: 'high' };
    expect(sanitizeSettings(settings)).toEqual(settings);
  });

  it('clamps numbers and drops unknown options', () => {
    const settings = sanitizeSettings({
      intensity: 90,
      speed: -3,
      density: Number.NaN,
      palette: 'plaid',
      quality: 'ultra',
      extra: true,
    });
    expect(settings.intensity).toBe(1.5);
    expect(settings.speed).toBe(0.1);
    expect(settings).toMatchObject({
      density: DEFAULT_SETTINGS.density,
      palette: DEFAULT_SETTINGS.palette,
      quality: DEFAULT_SETTINGS.quality,
    });
    expect(settings).not.toHaveProperty('extra');
  });
});
