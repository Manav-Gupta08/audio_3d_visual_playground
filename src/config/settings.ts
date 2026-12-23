import { clamp } from '@/utils/math';
import { PALETTE_IDS, type PaletteId } from './palettes';
import { QUALITY_IDS, type QualityId } from './quality';

export interface VisualSettings {
  intensity: number;
  sensitivity: number;
  speed: number;
  density: number;
  palette: PaletteId;
  quality: QualityId;
  ambienceVolume: number;
}

export type SliderSetting = 'intensity' | 'sensitivity' | 'speed' | 'density' | 'ambienceVolume';

export const SETTING_RANGES: Record<SliderSetting, { min: number; max: number }> = {
  intensity: { min: 0, max: 1.5 },
  sensitivity: { min: 0.3, max: 1.7 },
  speed: { min: 0.1, max: 2 },
  density: { min: 0.1, max: 1 },
  ambienceVolume: { min: 0, max: 1 },
};

export const DEFAULT_SETTINGS: VisualSettings = {
  intensity: 1,
  sensitivity: 1,
  speed: 1,
  density: 0.8,
  palette: 'signature',
  quality: 'medium',
  ambienceVolume: 0.5,
};

const isOneOf = <T extends string>(options: readonly T[], value: unknown): value is T =>
  options.some((option) => option === value);

/** Accepts anything, such as stale or edited storage, and returns valid settings. */
export function sanitizeSettings(input: unknown): VisualSettings {
  const source: Record<string, unknown> =
    typeof input === 'object' && input !== null ? { ...input } : {};
  const settings = { ...DEFAULT_SETTINGS };

  for (const key of Object.keys(SETTING_RANGES) as SliderSetting[]) {
    const value = source[key];
    if (typeof value === 'number' && Number.isFinite(value)) {
      settings[key] = clamp(value, SETTING_RANGES[key].min, SETTING_RANGES[key].max);
    }
  }
  if (isOneOf(PALETTE_IDS, source.palette)) settings.palette = source.palette;
  if (isOneOf(QUALITY_IDS, source.quality)) settings.quality = source.quality;
  return settings;
}
