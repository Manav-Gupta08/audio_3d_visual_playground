export const SPECTRUM_SIZE = 64;

/**
 * The live audio signal, written once per frame and read inside `useFrame`.
 * It is deliberately a plain mutable object so playback never re-renders React.
 */
export const signal = {
  bass: 0,
  mid: 0,
  treble: 0,
  energy: 0,
  /** Transient envelope: jumps to 1 on a beat, then decays. */
  beat: 0,
  /** Log-spaced magnitudes, 0–255, uploaded directly as a texture. */
  spectrum: new Uint8Array(SPECTRUM_SIZE),
};
