import { usePlayerStore } from '@/store/playerStore';

export function TrackInformation() {
  const track = usePlayerStore((state) => state.track);
  if (!track) return null;

  return (
    <div className="flex min-w-0 items-baseline gap-2.5">
      <p className="truncate" title={track.title}>
        {track.title}
      </p>
      <span className="timecode text-faint shrink-0">{track.format}</span>
    </div>
  );
}
