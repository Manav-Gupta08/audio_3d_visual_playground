import { AudioLoadError } from './audioTypes';

const MIME_BY_EXTENSION: Record<string, string> = {
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  flac: 'audio/flac',
  ogg: 'audio/ogg',
  oga: 'audio/ogg',
  opus: 'audio/ogg; codecs=opus',
  m4a: 'audio/mp4',
  aac: 'audio/aac',
  weba: 'audio/webm',
};

export const ACCEPTED_AUDIO = [
  'audio/*',
  ...Object.keys(MIME_BY_EXTENSION).map((extension) => `.${extension}`),
].join(',');

type FileLike = Pick<File, 'name' | 'type' | 'size'>;

export const extensionOf = (name: string) => /\.([a-z0-9]+)$/i.exec(name)?.[1]?.toLowerCase() ?? '';

export const titleFromName = (name: string) =>
  name
    .replace(/\.[a-z0-9]+$/i, '')
    .replace(/_+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim() || 'Untitled';

/**
 * Rejects files the browser certainly cannot play, with a message a listener
 * can act on. Anything plausible is left for the decoder to judge.
 */
export function assertPlayable(file: FileLike, canPlay: (mime: string) => boolean) {
  const extension = extensionOf(file.name);
  const known = MIME_BY_EXTENSION[extension];

  if (!file.type.startsWith('audio/') && !known) {
    throw new AudioLoadError(`${file.name} is not an audio file. Try an MP3 or WAV.`);
  }
  if (file.size === 0) {
    throw new AudioLoadError(`${file.name} is empty.`);
  }
  if (known && !canPlay(known) && !(file.type && canPlay(file.type))) {
    throw new AudioLoadError(
      `This browser cannot play ${extension.toUpperCase()} files. Try an MP3 or WAV.`,
    );
  }
}
