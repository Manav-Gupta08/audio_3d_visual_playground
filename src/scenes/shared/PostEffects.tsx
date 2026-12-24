import { Bloom, EffectComposer, Noise, ToneMapping, Vignette } from '@react-three/postprocessing';
import {
  BlendFunction,
  ToneMappingMode,
  type BloomEffect,
  type EffectComposer as Composer,
} from 'postprocessing';
import { QUALITY } from '@/config/quality';
import { useSettingsStore } from '@/store/settingsStore';

/** No effect reads depth, so resolving it from the multisampled buffer is wasted. */
function skipDepthResolve(composer: Composer | null) {
  if (!composer) return;
  composer.inputBuffer.resolveDepthBuffer = false;
  composer.outputBuffer.resolveDepthBuffer = false;
}

/** The bright pass is blurred straight away, so half resolution looks the same. */
function halveBrightPass(bloom: BloomEffect | null) {
  if (bloom) bloom.luminancePass.resolution.scale = 0.5;
}

/** Restrained finishing pass: only true highlights bloom, and grain hides banding. */
export function PostEffects() {
  const { multisampling, bloomLevels } = QUALITY[useSettingsStore((state) => state.quality)];

  return (
    <EffectComposer ref={skipDepthResolve} multisampling={multisampling}>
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
