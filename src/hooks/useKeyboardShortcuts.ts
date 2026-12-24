import { useEffect } from 'react';
import { useExperienceStore } from '@/store/experienceStore';
import { usePlayerStore } from '@/store/playerStore';

const SEEK_SECONDS = 5;

const isTyping = (target: HTMLElement) =>
  target.isContentEditable ||
  target.matches('textarea, select, input:not([type="range"]):not([type="file"])');

/** Space, arrows, M and Escape, without stealing keys from focused controls. */
export function useKeyboardShortcuts() {
  useEffect(() => {
    // Buttons keep focus after a click. Space should then play or pause, but
    // when a button was reached with the keyboard, Space must press it.
    let focusFromPointer = false;
    const handlePointerDown = () => (focusFromPointer = true);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Tab') focusFromPointer = false;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;

      const target = event.target instanceof HTMLElement ? event.target : document.body;
      if (isTyping(target)) return;

      const { settingsOpen, setSettingsOpen, phase } = useExperienceStore.getState();
      const player = usePlayerStore.getState();

      if (event.key === 'Escape') {
        if (settingsOpen) setSettingsOpen(false);
        return;
      }
      if (phase === 'landing' || !(player.track ?? player.live)) return;

      switch (event.key) {
        case ' ': {
          const button = target.closest('button, a');
          if (button && !focusFromPointer) return;
          event.preventDefault();
          if (button) target.blur();
          if (!event.repeat) player.togglePlay();
          return;
        }
        case 'ArrowLeft':
        case 'ArrowRight': {
          // Other sliders use the arrows to change their own value.
          if (target.matches('input[type="range"]:not([data-timeline])')) return;
          event.preventDefault();
          player.seekBy(event.key === 'ArrowLeft' ? -SEEK_SECONDS : SEEK_SECONDS);
          return;
        }
        case 'm':
        case 'M':
          if (!event.repeat) player.toggleMute();
      }
    };

    window.addEventListener('pointerdown', handlePointerDown, true);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown, true);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
}
