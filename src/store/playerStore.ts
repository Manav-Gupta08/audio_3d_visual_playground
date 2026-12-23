import { create } from 'zustand';
import { AudioEngine } from '@/audio/AudioEngine';
import { AudioLoadError, type PlaybackStatus, type Track } from '@/audio/audioTypes';
import { useSettingsStore } from '@/store/settingsStore';
import { clamp } from '@/utils/math';

interface PlayerState {
  status: PlaybackStatus;
  loading: boolean;
  track: Track | null;
  error: string | null;
  volume: number;
  muted: boolean;
  /** Never persisted: sound must always follow a deliberate action. */
  ambience: boolean;
  loadFile: (file: File) => Promise<void>;
  togglePlay: () => void;
  seekTo: (seconds: number) => void;
  seekBy: (seconds: number) => void;
  setVolume: (volume: number) => void;
  toggleMute: () => void;
  toggleAmbience: () => void;
  dismissError: () => void;
}

const INITIAL_VOLUME = 0.8;

export const usePlayerStore = create<PlayerState>()((set, get) => ({
  status: 'empty',
  loading: false,
  track: null,
  error: null,
  volume: INITIAL_VOLUME,
  muted: false,
  ambience: false,

  loadFile: async (file) => {
    set({ loading: true, error: null });
    try {
      const track = await audioEngine.load(file);
      // A newer file was chosen while this one was loading; it owns the state now.
      if (!track) return;
      set({ track, status: 'paused', loading: false });
      await audioEngine.play();
    } catch (error) {
      set({
        loading: false,
        error:
          error instanceof AudioLoadError ? error.message : `${file.name} could not be opened.`,
      });
    }
  },

  togglePlay: () => {
    const { status } = get();
    if (status === 'playing') audioEngine.pause();
    else if (status === 'paused') void audioEngine.play();
  },

  seekTo: (seconds) => audioEngine.seek(seconds),
  seekBy: (seconds) => audioEngine.seek(audioEngine.currentTime + seconds),

  setVolume: (value) => {
    const volume = clamp(value);
    set({ volume, muted: false });
    audioEngine.setVolume(volume, false);
  },

  toggleMute: () => {
    const muted = !get().muted;
    set({ muted });
    audioEngine.setVolume(get().volume, muted);
  },

  toggleAmbience: () => {
    const ambience = !get().ambience;
    set({ ambience });
    if (ambience) audioEngine.startAmbience(useSettingsStore.getState().ambienceVolume);
    else audioEngine.stopAmbience();
  },

  dismissError: () => set({ error: null }),
}));

export const audioEngine = new AudioEngine({
  onPlayingChange: (playing) => {
    if (usePlayerStore.getState().track) {
      usePlayerStore.setState({ status: playing ? 'playing' : 'paused' });
    }
  },
  onDurationChange: (duration) => {
    const { track } = usePlayerStore.getState();
    if (track && duration > 0) usePlayerStore.setState({ track: { ...track, duration } });
  },
  onError: (error) => usePlayerStore.setState({ error, status: 'paused' }),
});
audioEngine.setVolume(INITIAL_VOLUME, false);

useSettingsStore.subscribe(({ ambienceVolume }, previous) => {
  if (ambienceVolume !== previous.ambienceVolume) audioEngine.setAmbienceVolume(ambienceVolume);
});
