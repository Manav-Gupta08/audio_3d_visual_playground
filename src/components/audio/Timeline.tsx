import { useRef, type PointerEvent } from 'react';
import { useAnimationFrame } from '@/hooks/useAnimationFrame';
import { audioEngine, usePlayerStore } from '@/store/playerStore';
import { clamp, damp } from '@/utils/math';
import { formatTimecode } from '@/utils/time';

/** How far the handle leans towards a hovering pointer, in pixels. */
const MAGNET_REACH = 64;
const MAGNET_PULL = 0.22;

/**
 * A hairline scrubber. Position is written straight to the DOM each frame, and
 * an invisible native range input on top supplies dragging and accessibility.
 */
export function Timeline() {
  const duration = usePlayerStore((state) => state.track?.duration ?? 0);
  const seekTo = usePlayerStore((state) => state.seekTo);

  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const elapsed = useRef<HTMLSpanElement>(null);
  const width = useRef(0);
  const pointerX = useRef<number | null>(null);
  const scrubbing = useRef(false);
  const pull = useRef(0);
  const shownSecond = useRef(-1);

  useAnimationFrame((delta) => {
    if (!root.current || !input.current || !elapsed.current) return;
    const time = scrubbing.current ? Number(input.current.value) : audioEngine.currentTime;
    const progress = duration > 0 ? clamp(time / duration) : 0;

    const handleX = progress * width.current;
    const distance = pointerX.current === null ? Infinity : pointerX.current - handleX;
    const attracted = Math.abs(distance) < MAGNET_REACH && !scrubbing.current;
    pull.current = damp(pull.current, attracted ? distance * MAGNET_PULL : 0, 14, delta);

    root.current.style.setProperty('--progress', String(progress));
    root.current.style.setProperty('--handle', `${handleX + pull.current}px`);

    if (!scrubbing.current) input.current.value = String(time);
    const second = Math.floor(time);
    if (second !== shownSecond.current) {
      shownSecond.current = second;
      elapsed.current.textContent = formatTimecode(time);
      input.current.setAttribute(
        'aria-valuetext',
        `${formatTimecode(time)} of ${formatTimecode(duration)}`,
      );
    }
  });

  // Listening on the window catches releases that land outside the track.
  const beginScrub = () => {
    scrubbing.current = true;
    const finish = () => {
      window.removeEventListener('pointerup', finish);
      window.removeEventListener('pointercancel', finish);
      scrubbing.current = false;
      if (input.current) seekTo(Number(input.current.value));
    };
    window.addEventListener('pointerup', finish);
    window.addEventListener('pointercancel', finish);
  };

  const trackPointer = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    width.current = bounds.width;
    pointerX.current = event.clientX - bounds.left;
  };

  const measure = (element: HTMLDivElement | null) => {
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      if (entry) width.current = entry.contentRect.width;
    });
    observer.observe(element);
    return () => observer.disconnect();
  };

  return (
    <div className="flex min-w-0 flex-1 items-center gap-3">
      <span ref={elapsed} className="timecode text-ink min-w-[4ch] text-right">
        0:00
      </span>
      <div
        ref={root}
        className="group relative h-10 min-w-16 flex-1"
        onPointerMove={trackPointer}
        onPointerLeave={() => (pointerX.current = null)}
      >
        <div ref={measure} className="pointer-events-none absolute inset-x-0 top-1/2 h-px">
          <div className="bg-hairline-strong absolute inset-0 rounded-full" />
          <div className="bg-accent absolute -inset-y-px left-0 w-full origin-left scale-x-(--progress) rounded-full" />
          <div className="bg-ink ease-glide absolute top-1/2 left-(--handle) size-2 -translate-1/2 scale-75 rounded-full transition-[scale] duration-500 group-focus-within:scale-150 group-hover:scale-150" />
        </div>
        <input
          ref={input}
          type="range"
          aria-label="Seek"
          data-timeline
          min={0}
          max={duration}
          step="any"
          defaultValue={0}
          disabled={duration === 0}
          className="absolute inset-0 size-full cursor-pointer opacity-0"
          onPointerDown={beginScrub}
          onInput={(event) => {
            if (!scrubbing.current) seekTo(Number(event.currentTarget.value));
          }}
        />
      </div>
      <span className="timecode text-mute min-w-[4ch]">{formatTimecode(duration)}</span>
    </div>
  );
}
