import { useEffect, useState } from 'react';

const EVENTS = ['pointermove', 'pointerdown', 'keydown', 'wheel', 'focusin'] as const;

/** True once `enabled` has held for `timeout` milliseconds without any input. */
export function useIdle(timeout: number, enabled: boolean) {
  const [idle, setIdle] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    let timer = 0;
    const wake = () => {
      setIdle(false);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setIdle(true), timeout);
    };
    wake();
    EVENTS.forEach((event) => window.addEventListener(event, wake, { passive: true }));
    return () => {
      window.clearTimeout(timer);
      setIdle(false);
      EVENTS.forEach((event) => window.removeEventListener(event, wake));
    };
  }, [timeout, enabled]);

  return idle;
}
