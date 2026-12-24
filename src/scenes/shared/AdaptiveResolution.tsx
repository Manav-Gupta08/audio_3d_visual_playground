import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import { median, nextResolution } from './resolution';

/** Two scenes are drawn during a cross-fade, so its frame times mean nothing. */
const SETTLE_SECONDS = 1.6;
const SAMPLES = 30;
/** Gaps this long come from a hidden tab or a stall, not from drawing. */
const IGNORED_SECONDS = 0.5;

interface AdaptiveResolutionProps {
  share: number;
  floor: number;
  onChange: (share: number) => void;
}

/** Watches frame times and lowers resolution when they stay slow. Key it by workload. */
export function AdaptiveResolution({ share, floor, onChange }: AdaptiveResolutionProps) {
  const settled = useRef(0);
  const samples = useRef<number[]>([]);

  useFrame((_, delta) => {
    if (delta > IGNORED_SECONDS) return;
    settled.current += delta;
    if (settled.current < SETTLE_SECONDS) return;
    samples.current.push(delta * 1000);
    if (samples.current.length < SAMPLES) return;

    const next = nextResolution(share, median(samples.current), floor);
    samples.current = [];
    if (next < share) onChange(next);
  });

  return null;
}
