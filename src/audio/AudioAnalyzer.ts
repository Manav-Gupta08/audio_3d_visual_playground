import { clamp, damp, dampAsymmetric } from '@/utils/math';
import { AdaptiveRange, BANDS, bandLevel, rootMeanSquare, toLogSpectrum } from './bands';
import { BeatDetector } from './BeatDetector';
import { SPECTRUM_SIZE, signal } from './signal';

const FFT_SIZE = 2048;
/** Log-spectrum values considered by the beat detector: roughly 32–500 Hz. */
const BEAT_BINS = 29;

const ATTACK = 16;
const RELEASE = 3.6;
const BEAT_RELEASE = 5.5;

/** Reads an AnalyserNode and writes damped values into the shared signal. */
export class AudioAnalyzer {
  readonly node: AnalyserNode;
  private readonly bins: Uint8Array<ArrayBuffer>;
  private readonly waveform: Uint8Array<ArrayBuffer>;
  private readonly raw = new Float32Array(SPECTRUM_SIZE);
  private readonly smooth = new Float32Array(SPECTRUM_SIZE);
  private readonly beats = new BeatDetector(BEAT_BINS);
  private readonly ranges = {
    bass: new AdaptiveRange(),
    mid: new AdaptiveRange(),
    treble: new AdaptiveRange(0.14),
    energy: new AdaptiveRange(0.08),
  };

  constructor(context: AudioContext) {
    this.node = context.createAnalyser();
    this.node.fftSize = FFT_SIZE;
    // Smoothing happens per frame below, with separate attack and release.
    this.node.smoothingTimeConstant = 0;
    this.node.minDecibels = -88;
    this.node.maxDecibels = -18;
    this.bins = new Uint8Array(this.node.frequencyBinCount);
    this.waveform = new Uint8Array(FFT_SIZE);
  }

  update(delta: number, sensitivity: number) {
    const { node, bins, waveform, raw, smooth, ranges } = this;
    const { sampleRate } = node.context;
    node.getByteFrequencyData(bins);
    node.getByteTimeDomainData(waveform);

    const follow = (current: number, level: number, range: AdaptiveRange) =>
      dampAsymmetric(
        current,
        clamp(range.normalize(level, delta) * sensitivity),
        ATTACK,
        RELEASE,
        delta,
      );

    signal.bass = follow(signal.bass, bandLevel(bins, sampleRate, BANDS.bass), ranges.bass);
    signal.mid = follow(signal.mid, bandLevel(bins, sampleRate, BANDS.mid), ranges.mid);
    signal.treble = follow(signal.treble, bandLevel(bins, sampleRate, BANDS.treble), ranges.treble);
    signal.energy = follow(signal.energy, rootMeanSquare(waveform), ranges.energy);

    toLogSpectrum(bins, sampleRate, raw);
    signal.beat = this.beats.update(raw, delta) ? 1 : damp(signal.beat, 0, BEAT_RELEASE, delta);

    for (let i = 0; i < SPECTRUM_SIZE; i++) {
      smooth[i] = dampAsymmetric(smooth[i] ?? 0, raw[i] ?? 0, 22, 6, delta);
      signal.spectrum[i] = Math.round(clamp((smooth[i] ?? 0) * sensitivity) * 255);
    }
  }

  /** Forgets the previous track so its loudness does not colour the next. */
  reset() {
    this.beats.reset();
    Object.values(this.ranges).forEach((range) => range.reset());
  }

  dispose() {
    this.node.disconnect();
  }
}
