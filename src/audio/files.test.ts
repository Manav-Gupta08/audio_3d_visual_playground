import { describe, expect, it } from 'vitest';
import { AudioLoadError } from './audioTypes';
import { assertPlayable, extensionOf, titleFromName } from './files';

const file = (name: string, type = '', size = 1024) => ({ name, type, size });
const always = () => true;
const never = () => false;

describe('assertPlayable', () => {
  it('accepts supported audio by type or by extension alone', () => {
    expect(() => assertPlayable(file('song.mp3', 'audio/mpeg'), always)).not.toThrow();
    expect(() => assertPlayable(file('song.WAV'), always)).not.toThrow();
  });

  it('rejects files that are not audio', () => {
    expect(() => assertPlayable(file('photo.png', 'image/png'), always)).toThrow(AudioLoadError);
  });

  it('rejects empty files', () => {
    expect(() => assertPlayable(file('song.mp3', 'audio/mpeg', 0), always)).toThrow(/empty/);
  });

  it('names the format when the browser lacks a decoder', () => {
    expect(() => assertPlayable(file('song.flac', 'audio/flac'), never)).toThrow(/FLAC/);
  });
});

describe('file names', () => {
  it('derives readable titles', () => {
    expect(titleFromName('Night_Drive__v2.final.mp3')).toBe('Night Drive v2.final');
    expect(titleFromName('.mp3')).toBe('Untitled');
  });

  it('reads extensions case-insensitively', () => {
    expect(extensionOf('A.MP3')).toBe('mp3');
    expect(extensionOf('no-extension')).toBe('');
  });
});
