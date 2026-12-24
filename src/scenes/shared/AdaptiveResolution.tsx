import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { nextResolution } from './resolution';

/** Two scenes are drawn during a cross-fade, so its frame times mean nothing. */
const SETTLE_SECONDS = 1.6;
/**
 * Averaged rather than sampled, because an overloaded GPU can let several quick
 * frames through and then stall. Only the average shows the real rate.
 */
const WINDOW_SECONDS = 1;
/** Gaps this long come from a hidden tab, not from drawing. */
const IGNORED_SECONDS = 1;

interface AdaptiveResolutionProps {
  share: number;
  floor: number;
  onChange: (share: number) => void;
}

/** Watches frame times and lowers resolution when they stay slow. Key it by workload. */
export function AdaptiveResolution({ share, floor, onChange }: AdaptiveResolutionProps) {
  const settled = useRef(0);
  const reading = useRef({ seconds: 0, frames: 0 });

  useFrame((_, delta) => {
    if (delta > IGNORED_SECONDS) return;
    settled.current += delta;
    if (settled.current < SETTLE_SECONDS) return;
    reading.current.seconds += delta;
    reading.current.frames += 1;
    const { seconds, frames } = reading.current;
    if (seconds < WINDOW_SECONDS) return;

    reading.current = { seconds: 0, frames: 0 };
    const next = nextResolution(share, (seconds / frames) * 1000, floor);
    if (next < share) onChange(next);
  });

  return null;
}
