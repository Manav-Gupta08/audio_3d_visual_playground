import { Bloom, EffectComposer, Noise, ToneMapping, Vignette } from '@react-three/postprocessing';
import {
  BlendFunction,
  ToneMappingMode,
  type BloomEffect,
  type EffectComposer as Composer,
} from 'postprocessing';
import { RGBFormat } from 'three';
import { QUALITY } from '@/config/quality';
import { useSettingsStore } from '@/store/settingsStore';

/**
 * Blending full-screen layers into a multisampled half-float buffer is what
 * integrated graphics struggle with most. Packed HDR colour is half the size,
 * and the alpha it drops is never read. No effect reads depth either, so
 * resolving that is skipped.
 */
function slimBuffers(composer: Composer | null) {
  if (!composer) return;
  const canPack = composer.getRenderer().extensions.has('EXT_color_buffer_float');
  for (const buffer of [composer.inputBuffer, composer.outputBuffer]) {
    buffer.resolveDepthBuffer = false;
    if (canPack) {
      buffer.texture.format = RGBFormat;
      buffer.texture.internalFormat = 'R11F_G11F_B10F';
    }
    buffer.dispose();
  }
}

/** The bright pass is blurred straight away, so half resolution looks the same. */
function halveBrightPass(bloom: BloomEffect | null) {
  if (bloom) bloom.luminancePass.resolution.scale = 0.5;
}

/** Restrained finishing pass: only true highlights bloom, and grain hides banding. */
export function PostEffects() {
  const { multisampling, bloomLevels } = QUALITY[useSettingsStore((state) => state.quality)];

  return (
    <EffectComposer ref={slimBuffers} multisampling={multisampling}>
      <Bloom
        ref={halveBrightPass}
        mipmapBlur
        levels={bloomLevels}
        intensity={0.7}
        radius={0.72}
        luminanceThreshold={0.55}
        luminanceSmoothing={0.4}
      />
      <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
      <Vignette offset={0.25} darkness={0.62} />
      <Noise premultiply blendFunction={BlendFunction.ADD} opacity={0.18} />
    </EffectComposer>
  );
}
