import {
  AdditiveBlending,
  ShaderMaterial,
  type IUniform,
  type ShaderMaterialParameters,
} from 'three';
import { presence, type Layer } from './presence';
import { uniforms } from './uniforms';

interface SceneMaterialOptions extends Omit<ShaderMaterialParameters, 'uniforms'> {
  layer: Layer;
  uniforms?: Record<string, IUniform>;
  /** Light-emitting surfaces add to what is behind them and never occlude. */
  glow?: boolean;
}

/** A shader material wired to the shared uniforms and its layer's cross-fade. */
export function createMaterial({
  layer,
  uniforms: own,
  glow = false,
  ...parameters
}: SceneMaterialOptions) {
  return new ShaderMaterial({
    transparent: true,
    ...(glow && { blending: AdditiveBlending, depthWrite: false }),
    ...parameters,
    uniforms: { ...uniforms, uPresence: presence[layer], ...own },
  });
}
