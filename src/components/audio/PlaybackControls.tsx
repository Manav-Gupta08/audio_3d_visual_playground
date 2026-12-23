import { Pause, Play } from 'lucide-react';
import { usePlayerStore } from '@/store/playerStore';
import { Timeline } from './Timeline';

export function PlaybackControls() {
  const playing = usePlayerStore((state) => state.status === 'playing');
  const togglePlay = usePlayerStore((state) => state.togglePlay);
  const Icon = playing ? Pause : Play;

  return (
    <>
      <button
        type="button"
        aria-label={playing ? 'Pause' : 'Play'}
        onClick={togglePlay}
        className="border-hairline-strong hover:bg-ink hover:text-void ease-glide grid size-11 shrink-0 place-items-center rounded-full border transition-colors duration-500"
      >
        <Icon
          aria-hidden
          size={15}
          strokeWidth={0}
          fill="currentColor"
          className={playing ? '' : 'translate-x-px'}
        />
      </button>
      <Timeline />
    </>
  );
}
