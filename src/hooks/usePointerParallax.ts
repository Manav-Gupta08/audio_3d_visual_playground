import { useEffect } from 'react';
import { interaction } from '@/scenes/shared/interaction';

/** Tracks the mouse for camera parallax. Touch is ignored: it is reserved for dragging. */
export function usePointerParallax() {
  useEffect(() => {
    const handleMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      interaction.pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
      interaction.pointer.y = 1 - (event.clientY / window.innerHeight) * 2;
    };
    const handleLeave = () => {
      interaction.pointer.x = 0;
      interaction.pointer.y = 0;
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', handleLeave);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.documentElement.removeEventListener('pointerleave', handleLeave);
      handleLeave();
    };
  }, []);
}
