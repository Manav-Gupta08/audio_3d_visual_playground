import { ENVIRONMENT_IDS, type EnvironmentId } from '@/config/environments';
import { clamp, smoothstep } from '@/utils/math';

/** Layers that fade independently: each environment plus the landing title and the type inside The Void. */
export type Layer = EnvironmentId | 'title' | 'voidType';

/** Eased 0–1 visibility per layer, referenced directly by materials. */
export const presence = Object.fromEntries(
  [...ENVIRONMENT_IDS, 'title' as const, 'voidType' as const].map((layer) => [layer, { value: 0 }]),
) as Record<Layer, { value: number }>;

const LAYERS = Object.keys(presence) as Layer[];
const FADE_SECONDS = 1.2;
const progress = Object.fromEntries(LAYERS.map((layer) => [layer, 0])) as Record<Layer, number>;

/**
 * Moves every layer towards shown or hidden at a constant rate. Because each
 * layer keeps its own progress, switching mid-fade reverses smoothly.
 */
export function advancePresence(active: EnvironmentId, landing: boolean, delta: number) {
  for (const layer of LAYERS) {
    let visible = layer === active;
    if (layer === 'title') visible = landing;
    if (layer === 'voidType') visible = active === 'void' && !landing;
    progress[layer] = clamp(progress[layer] + (visible ? delta : -delta) / FADE_SECONDS);
    presence[layer].value = smoothstep(progress[layer]);
  }
}
