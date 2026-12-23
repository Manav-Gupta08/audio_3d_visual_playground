import { ENVIRONMENT_IDS, type EnvironmentId } from '@/config/environments';

/** Layers that fade independently: each environment plus the landing title. */
export type Layer = EnvironmentId | 'title';

/** Eased 0–1 visibility per layer, referenced directly by materials. */
export const presence = Object.fromEntries(
  [...ENVIRONMENT_IDS, 'title' as const].map((layer) => [layer, { value: 0 }]),
) as Record<Layer, { value: number }>;
