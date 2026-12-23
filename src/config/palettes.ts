import type { EnvironmentId } from './environments';

export interface PaletteColors {
  /** Single hue adopted by active interface states and key light. */
  accent: string;
  /** Supporting hue, used sparingly inside the scene. */
  secondary: string;
  /** Near-black tint for backdrops and fog. */
  deep: string;
}

export const PALETTE_IDS = [
  'signature',
  'violet',
  'blue',
  'cyan',
  'magenta',
  'indigo',
  'mono',
] as const;

export type PaletteId = (typeof PALETTE_IDS)[number];

type FixedPaletteId = Exclude<PaletteId, 'signature'>;

const PALETTES: Record<FixedPaletteId, PaletteColors> = {
  violet: { accent: '#8b5cf6', secondary: '#38bdf8', deep: '#0b0918' },
  blue: { accent: '#38bdf8', secondary: '#818cf8', deep: '#07111d' },
  cyan: { accent: '#67e8f9', secondary: '#3b82f6', deep: '#05141a' },
  magenta: { accent: '#e06fd0', secondary: '#7c5cf6', deep: '#140817' },
  indigo: { accent: '#7c86ff', secondary: '#c084fc', deep: '#0a0c1e' },
  mono: { accent: '#e6eaf2', secondary: '#94a3b8', deep: '#0b0d12' },
};

const SIGNATURE: Record<EnvironmentId, FixedPaletteId> = {
  void: 'violet',
  nebula: 'magenta',
  abyss: 'cyan',
  fracture: 'blue',
  horizon: 'indigo',
};

export const PALETTE_NAMES: Record<PaletteId, string> = {
  signature: 'Signature',
  violet: 'Electric violet',
  blue: 'Neon blue',
  cyan: 'Soft cyan',
  magenta: 'Magenta',
  indigo: 'Deep indigo',
  mono: 'Monochrome',
};

/** `signature` follows whichever environment is active. */
export function resolvePalette(palette: PaletteId, environment: EnvironmentId): PaletteColors {
  return PALETTES[palette === 'signature' ? SIGNATURE[environment] : palette];
}
