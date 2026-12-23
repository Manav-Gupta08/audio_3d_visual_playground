export interface Track {
  title: string;
  /** Short container label, for example `MP3`. */
  format: string;
  /** Seconds. Zero until the browser can determine it. */
  duration: number;
}

export type PlaybackStatus = 'empty' | 'paused' | 'playing';

export class AudioLoadError extends Error {
  override name = 'AudioLoadError';
}
