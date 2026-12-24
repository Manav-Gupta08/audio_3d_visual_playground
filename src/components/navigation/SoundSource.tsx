import { useRef } from 'react';
import { signal } from '@/audio/signal';
import { useAnimationFrame } from '@/hooks/useAnimationFrame';
import { usePlayerStore } from '@/store/playerStore';

const BANDS = ['bass', 'mid', 'treble'] as const;

/** Shows whether sound is reaching the scene, with a small live meter. */
export function SoundSource() {
  const status = usePlayerStore((state) => state.status);
  const live = usePlayerStore((state) => state.live);
  const muted = usePlayerStore((state) => state.muted);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);

  useAnimationFrame(() => {
    BANDS.forEach((band, index) => {
      const bar = bars.current[index];
      if (bar) bar.style.transform = `scaleY(${0.12 + signal[band] * 0.88})`;
    });
  });

  let label = 'No track';
  if (status === 'paused') label = 'Paused';
  if (status === 'playing') label = muted ? 'Playing, muted' : 'Playing';
  if (live) label = live === 'microphone' ? 'Microphone' : 'Shared tab';

  return (
    <div className="text-mute flex items-center gap-2.5" role="status">
      <span aria-hidden className="flex h-3 items-end gap-[3px]">
        {BANDS.map((band, index) => (
          <span
            key={band}
            ref={(element) => {
              bars.current[index] = element;
            }}
            className="bg-ink block h-full w-px origin-bottom"
          />
        ))}
      </span>
      <span className="label whitespace-nowrap max-sm:sr-only">{label}</span>
    </div>
  );
}
