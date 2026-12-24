import { clamp, damp } from '@/utils/math';
import { AmbienceSynth } from './AmbienceSynth';
import { AudioAnalyzer } from './AudioAnalyzer';
import { AudioLoadError, type Track } from './audioTypes';
import { assertPlayable, extensionOf, titleFromName } from './files';
import { requestLiveInput, stopStream, type LiveInput } from './liveInput';
import { signal } from './signal';

const PROBE_TIMEOUT_MS = 15_000;
/** Seconds for gain changes to settle, short enough to feel instant. */
const GAIN_RAMP = 0.03;

interface AudioGraph {
  context: AudioContext;
  analyzer: AudioAnalyzer;
  gain: GainNode;
}

export interface AudioEngineEvents {
  onPlayingChange: (playing: boolean) => void;
  onDurationChange: (duration: number) => void;
  onError: (message: string) => void;
  /** Listening stopped, whether from the page or from the browser's own controls. */
  onLiveEnd: () => void;
}

/**
 * Owns playback and the Web Audio graph:
 *
 *   media element → analyser
 *                 → gain → speakers
 *   live input    → analyser
 *
 * Live input never reaches the speakers, where it would echo or feed back.
 * The analyser sits before the gain, so volume and mute never flatten the scene.
 */
export class AudioEngine {
  private readonly element = new Audio();
  private graph: AudioGraph | null = null;
  private objectUrl: string | null = null;
  private volume = 1;
  private muted = false;
  private loadId = 0;
  private live: { stream: MediaStream; source: MediaStreamAudioSourceNode } | null = null;
  private liveId = 0;
  private ambience: AmbienceSynth | null = null;

  constructor(private readonly events: AudioEngineEvents) {
    this.element.preload = 'auto';
    this.element.addEventListener('play', () => events.onPlayingChange(true));
    this.element.addEventListener('pause', () => events.onPlayingChange(false));
    this.element.addEventListener('durationchange', () => events.onDurationChange(this.duration));
    this.element.addEventListener('error', () => {
      if (this.objectUrl) events.onError('Playback stopped because the file could not be decoded.');
    });
  }

  get currentTime() {
    return this.element.currentTime;
  }

  get duration() {
    return Number.isFinite(this.element.duration) ? this.element.duration : 0;
  }

  /**
   * Replaces the current track. The new file is probed first, so a file that
   * fails to decode leaves whatever is already playing untouched.
   * Resolves to null when a newer load has superseded this one.
   */
  async load(file: File): Promise<Track | null> {
    assertPlayable(file, (mime) => this.element.canPlayType(mime) !== '');

    const id = ++this.loadId;
    const url = URL.createObjectURL(file);
    let duration: number;
    try {
      duration = await probe(url, file.name);
    } catch (error) {
      URL.revokeObjectURL(url);
      if (id !== this.loadId) return null;
      throw error;
    }
    if (id !== this.loadId) {
      URL.revokeObjectURL(url);
      return null;
    }

    const previousUrl = this.objectUrl;
    this.objectUrl = url;
    this.element.src = url;
    if (previousUrl) URL.revokeObjectURL(previousUrl);
    this.graph?.analyzer.reset();

    return {
      title: titleFromName(file.name),
      format: extensionOf(file.name).toUpperCase() || 'AUDIO',
      duration,
    };
  }

  /** Must follow a user gesture: browsers keep audio suspended until then. */
  async play() {
    if (!this.objectUrl) return;
    this.stopListening();
    const { context } = this.connect();
    try {
      if (context.state === 'suspended') await context.resume();
      await this.element.play();
    } catch (error) {
      // A pause or new source during start-up aborts the promise harmlessly,
      // and a blocked start simply leaves the player paused.
      if (error instanceof DOMException && ['AbortError', 'NotAllowedError'].includes(error.name)) {
        return;
      }
      this.events.onError('This track could not be played.');
    }
  }

  /**
   * Lets the scene follow a microphone or another tab instead of a file. Must
   * follow a user gesture. Resolves to false when nothing was started.
   */
  async listen(input: LiveInput): Promise<boolean> {
    const { context, analyzer } = this.connect();
    const id = ++this.liveId;
    const stream = await requestLiveInput(input);
    if (!stream) return false;
    // A file was played, or another input chosen, while permission was pending.
    if (id !== this.liveId) {
      stopStream(stream);
      return false;
    }

    this.element.pause();
    this.releaseLive();
    analyzer.reset();
    const source = context.createMediaStreamSource(stream);
    source.connect(analyzer.node);
    this.live = { stream, source };
    stream.getAudioTracks()[0]?.addEventListener('ended', () => {
      if (this.live?.stream === stream) this.stopListening();
    });
    await context.resume();
    return true;
  }

  stopListening() {
    this.liveId++;
    if (!this.live) return;
    this.releaseLive();
    this.graph?.analyzer.reset();
    this.events.onLiveEnd();
  }

  pause() {
    this.element.pause();
  }

  seek(seconds: number) {
    if (!this.objectUrl) return;
    this.element.currentTime = clamp(seconds, 0, this.duration);
  }

  setVolume(volume: number, muted: boolean) {
    this.volume = clamp(volume);
    this.muted = muted;
    if (this.graph) {
      const { context, gain } = this.graph;
      gain.gain.setTargetAtTime(this.outputGain, context.currentTime, GAIN_RAMP);
    }
  }

  /** Must follow a user gesture, like `play`. */
  startAmbience(volume: number) {
    const { context } = this.connect();
    void context.resume();
    this.ambience ??= new AmbienceSynth(context);
    this.ambience.setVolume(volume);
  }

  stopAmbience() {
    this.ambience?.stop();
    this.ambience = null;
  }

  setAmbienceVolume(volume: number) {
    this.ambience?.setVolume(volume);
  }

  /** Advances the shared signal by one frame. */
  sample(delta: number, sensitivity: number) {
    if (this.graph) {
      this.graph.analyzer.update(delta, sensitivity);
      return;
    }
    signal.beat = damp(signal.beat, 0, 5, delta);
  }

  private releaseLive() {
    if (!this.live) return;
    this.live.source.disconnect();
    stopStream(this.live.stream);
    this.live = null;
  }

  /** Perceived loudness is roughly quadratic in slider position. */
  private get outputGain() {
    return this.muted ? 0 : this.volume ** 2;
  }

  private connect(): AudioGraph {
    if (this.graph) return this.graph;
    const context = new AudioContext();
    const source = context.createMediaElementSource(this.element);
    const analyzer = new AudioAnalyzer(context);
    const gain = context.createGain();
    gain.gain.value = this.outputGain;
    source.connect(analyzer.node);
    source.connect(gain).connect(context.destination);
    this.graph = { context, analyzer, gain };
    return this.graph;
  }
}

/** Confirms that a file decodes, and resolves to its duration. */
function probe(url: string, name: string): Promise<number> {
  return new Promise((resolve, reject) => {
    const element = new Audio();
    const finish = (settle: () => void) => {
      window.clearTimeout(timer);
      element.onloadedmetadata = null;
      element.onerror = null;
      element.removeAttribute('src');
      settle();
    };
    const fail = () =>
      finish(() =>
        reject(
          new AudioLoadError(`${name} could not be decoded. It may be damaged or mislabelled.`),
        ),
      );
    const timer = window.setTimeout(fail, PROBE_TIMEOUT_MS);
    element.onloadedmetadata = () => {
      const { duration } = element;
      finish(() => resolve(Number.isFinite(duration) ? duration : 0));
    };
    element.onerror = fail;
    element.preload = 'metadata';
    element.src = url;
  });
}
