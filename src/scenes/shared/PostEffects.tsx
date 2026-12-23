import { Bloom, EffectComposer, Noise, ToneMapping, Vignette } from '@react-three/postprocessing';
import { BlendFunction, ToneMappingMode } from 'postprocessing';
import { QUALITY } from '@/config/quality';
import { useSettingsStore } from '@/store/settingsStore';

/** Restrained finishing pass: only true highlights bloom, and grain hides banding. */
export function PostEffects() {
  const { multisampling, bloomLevels } = QUALITY[useSettingsStore((state) => state.quality)];

  return (
    <EffectComposer multisampling={multisampling}>
      <Bloom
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
