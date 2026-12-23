import { Volume1, Volume2, VolumeX } from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton';
import { Slider } from '@/components/ui/Slider';
import { usePlayerStore } from '@/store/playerStore';

export function VolumeControl() {
  const volume = usePlayerStore((state) => state.volume);
  const muted = usePlayerStore((state) => state.muted);
  const setVolume = usePlayerStore((state) => state.setVolume);
  const toggleMute = usePlayerStore((state) => state.toggleMute);
  const silent = muted || volume === 0;

  return (
    <div className="flex items-center">
      <IconButton
        icon={silent ? VolumeX : volume < 0.5 ? Volume1 : Volume2}
        label={muted ? 'Unmute' : 'Mute'}
        aria-pressed={muted}
        onClick={toggleMute}
      />
      <Slider
        aria-label="Volume"
        className="hidden w-16 md:block"
        value={muted ? 0 : volume}
        onValueChange={setVolume}
      />
    </div>
  );
}
