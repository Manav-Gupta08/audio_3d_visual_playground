import { Color, DataTexture, LinearFilter, RedFormat, UnsignedByteType } from 'three';
import { SPECTRUM_SIZE, signal } from '@/audio/signal';

const spectrumTexture = new DataTexture(
  signal.spectrum,
  SPECTRUM_SIZE,
  1,
  RedFormat,
  UnsignedByteType,
);
spectrumTexture.minFilter = LinearFilter;
spectrumTexture.magFilter = LinearFilter;

/**
 * Every material references these same objects, so one write per frame
 * updates the whole scene.
 */
export const uniforms = {
  uTime: { value: 0 },
  uBass: { value: 0 },
  uMid: { value: 0 },
  uTreble: { value: 0 },
  uEnergy: { value: 0 },
  uBeat: { value: 0 },
  uPulse: { value: 0 },
  uIntensity: { value: 1 },
  uFocus: { value: 8 },
  uViewHeight: { value: 1080 },
  uAccent: { value: new Color('#8b5cf6') },
  uSecondary: { value: new Color('#38bdf8') },
  uDeep: { value: new Color('#0b0918') },
  uSpectrum: { value: spectrumTexture },
};
