import { afterEach, describe, expect, it, vi } from 'vitest';
import { describeLiveError, requestLiveInput, supportsLiveInput } from './liveInput';

const failure = (name: string) => Object.assign(new Error(name), { name });
const provide = (mediaDevices: object | undefined) => vi.stubGlobal('navigator', { mediaDevices });

function fakeStream(audioTracks: number) {
  const tracks = Array.from({ length: audioTracks + 1 }, () => ({ stop: vi.fn() }));
  return { getTracks: () => tracks, getAudioTracks: () => tracks.slice(1) };
}

afterEach(() => vi.unstubAllGlobals());

describe('describeLiveError', () => {
  it('treats closing the tab picker as a choice', () => {
    expect(describeLiveError('tab', failure('NotAllowedError'))).toBeNull();
  });

  it('explains a blocked or missing microphone', () => {
    expect(describeLiveError('microphone', failure('NotAllowedError'))).toMatch(/blocked/);
    expect(describeLiveError('microphone', failure('NotFoundError'))).toMatch(/No microphone/);
  });

  it('always has an answer for anything else', () => {
    expect(describeLiveError('microphone', 'odd')).toBeTruthy();
    expect(describeLiveError('tab', failure('TypeError'))).toBeTruthy();
  });
});

describe('requestLiveInput', () => {
  it('reports a page without media access', async () => {
    provide(undefined);
    expect(supportsLiveInput('microphone')).toBe(false);
    await expect(requestLiveInput('microphone')).rejects.toThrow(/HTTPS/);
  });

  it('rejects a tab shared without sound, and stops sharing it', async () => {
    const stream = fakeStream(0);
    provide({ getDisplayMedia: () => Promise.resolve(stream) });
    await expect(requestLiveInput('tab')).rejects.toThrow(/No sound was shared/);
    expect(stream.getTracks()[0]?.stop).toHaveBeenCalled();
  });

  it('returns a tab that has sound', async () => {
    const stream = fakeStream(1);
    provide({ getDisplayMedia: () => Promise.resolve(stream) });
    await expect(requestLiveInput('tab')).resolves.toBe(stream);
  });

  it('resolves to null when the picker is closed', async () => {
    provide({ getDisplayMedia: () => Promise.reject(failure('NotAllowedError')) });
    await expect(requestLiveInput('tab')).resolves.toBeNull();
  });
});
