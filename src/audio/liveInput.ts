import { AudioLoadError } from './audioTypes';

export const LIVE_INPUTS = ['microphone', 'tab'] as const;
export type LiveInput = (typeof LIVE_INPUTS)[number];

/** Voice processing would flatten music, so it is switched off. */
const UNPROCESSED: MediaTrackConstraints = {
  echoCancellation: false,
  noiseSuppression: false,
  autoGainControl: false,
};

const NEEDS_HTTPS = 'Live sound needs a secure page. Open this site over HTTPS or on localhost.';
const NO_SHARED_SOUND =
  'No sound was shared. Pick a tab and turn on its audio. Only Chrome and Edge can share tab sound.';

export function supportsLiveInput(input: LiveInput) {
  // Missing altogether on pages that are not served securely.
  const devices = navigator.mediaDevices as Partial<MediaDevices> | undefined;
  return input === 'tab'
    ? typeof devices?.getDisplayMedia === 'function'
    : typeof devices?.getUserMedia === 'function';
}

/**
 * Asks for a live stream. Must follow a user gesture. Resolves to null when the
 * viewer closes the tab picker, which is a choice and not an error.
 */
export async function requestLiveInput(input: LiveInput): Promise<MediaStream | null> {
  if (!supportsLiveInput(input)) throw new AudioLoadError(NEEDS_HTTPS);
  try {
    if (input === 'microphone') {
      return await navigator.mediaDevices.getUserMedia({ audio: UNPROCESSED });
    }
    // Browsers only offer tab sound together with its picture, which is never
    // shown, so the smallest and slowest one keeps the capture cheap.
    const stream = await navigator.mediaDevices.getDisplayMedia({
      video: { width: 160, height: 90, frameRate: 1 },
      audio: UNPROCESSED,
    });
    if (stream.getAudioTracks().length > 0) return stream;
    stopStream(stream);
  } catch (error) {
    const message = describeLiveError(input, error);
    if (message === null) return null;
    throw new AudioLoadError(message);
  }
  throw new AudioLoadError(NO_SHARED_SOUND);
}

export function stopStream(stream: MediaStream) {
  stream.getTracks().forEach((track) => track.stop());
}

/** A message the viewer can act on, or null when they simply changed their mind. */
export function describeLiveError(input: LiveInput, error: unknown): string | null {
  const name = error instanceof Error ? error.name : '';
  if (input === 'tab') {
    return name === 'NotAllowedError' || name === 'AbortError'
      ? null
      : 'That tab could not be shared.';
  }
  switch (name) {
    case 'NotAllowedError':
      return 'The microphone is blocked. Allow it for this site in your browser, then try again.';
    case 'NotFoundError':
      return 'No microphone was found.';
    case 'NotReadableError':
      return 'The microphone is being used by another app.';
    default:
      return 'The microphone could not be opened.';
  }
}
