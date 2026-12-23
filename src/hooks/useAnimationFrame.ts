import { useEffect, useRef } from 'react';

/** Runs a callback every display frame while `active`, without re-rendering. */
export function useAnimationFrame(callback: (delta: number) => void, active = true) {
  const latest = useRef(callback);
  useEffect(() => {
    latest.current = callback;
  });

  useEffect(() => {
    if (!active) return;
    let previous = performance.now();
    let handle = requestAnimationFrame(function tick(now) {
      latest.current(Math.min((now - previous) / 1000, 0.1));
      previous = now;
      handle = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(handle);
  }, [active]);
}
