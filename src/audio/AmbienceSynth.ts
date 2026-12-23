import { clamp } from '@/utils/math';

const FADE_SECONDS = 1.4;
const PEAK_GAIN = 0.16;
/** An open fifth with an octave, low enough to sit beneath any track. */
const VOICES = [
  { hertz: 55, level: 0.5, detune: -4 },
  { hertz: 82.4, level: 0.32, detune: 3 },
  { hertz: 110, level: 0.2, detune: 6 },
];

/**
 * A quiet synthesised drone. It goes straight to the speakers and never passes
 * through the analyser, so it cannot be mistaken for the listener's music.
 */
export class AmbienceSynth {
  private readonly output: GainNode;
  private readonly sources: (OscillatorNode | AudioBufferSourceNode)[] = [];

  constructor(private readonly context: AudioContext) {
    this.output = context.createGain();
    this.output.gain.value = 0;
    this.output.connect(context.destination);

    for (const { hertz, level, detune } of VOICES) {
      const oscillator = context.createOscillator();
      oscillator.frequency.value = hertz;
      oscillator.detune.value = detune;
      const gain = context.createGain();
      gain.gain.value = level;

      // Each voice breathes at its own rate so the chord never settles.
      const breath = context.createOscillator();
      breath.frequency.value = 0.03 + this.sources.length * 0.011;
      const breathDepth = context.createGain();
      breathDepth.gain.value = level * 0.45;
      breath.connect(breathDepth).connect(gain.gain);

      oscillator.connect(gain).connect(this.output);
      this.sources.push(oscillator, breath);
    }

    const air = context.createBufferSource();
    air.buffer = createNoiseBuffer(context);
    air.loop = true;
    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 320;
    const airGain = context.createGain();
    airGain.gain.value = 0.5;
    air.connect(filter).connect(airGain).connect(this.output);
    this.sources.push(air);

    this.sources.forEach((source) => source.start());
  }

  setVolume(volume: number) {
    this.output.gain.setTargetAtTime(
      clamp(volume) ** 2 * PEAK_GAIN,
      this.context.currentTime,
      FADE_SECONDS / 4,
    );
  }

  /** Fades out, then releases every node. */
  stop() {
    this.setVolume(0);
    const end = this.context.currentTime + FADE_SECONDS;
    this.sources.forEach((source) => source.stop(end));
    window.setTimeout(() => this.output.disconnect(), FADE_SECONDS * 1000 + 100);
  }
}

function createNoiseBuffer(context: AudioContext) {
  const buffer = context.createBuffer(1, context.sampleRate * 4, context.sampleRate);
  const samples = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < samples.length; i++) {
    // Leaky integration of white noise gives a soft brown rumble.
    last = last * 0.985 + (Math.random() * 2 - 1) * 0.06;
    samples[i] = last;
  }
  // Cross-fade the tail into the head so the loop has no click.
  const overlap = Math.floor(context.sampleRate * 0.25);
  for (let i = 0; i < overlap; i++) {
    const mix = i / overlap;
    const tail = samples.length - overlap + i;
    samples[tail] = (samples[tail] ?? 0) * (1 - mix) + (samples[i] ?? 0) * mix;
  }
  return buffer;
}
