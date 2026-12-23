import { useEffect, useState } from 'react';
import { useExperienceStore } from '@/store/experienceStore';
import { usePlayerStore } from '@/store/playerStore';

const carriesFiles = (event: DragEvent) => event.dataTransfer?.types.includes('Files') ?? false;

/** Accepts a file dropped anywhere in the window, on the landing view included. */
export function DropZone() {
  const [active, setActive] = useState(false);

  useEffect(() => {
    // Entering a child fires `dragenter` before the parent's `dragleave`, so
    // counting them is the reliable way to know when the pointer has left.
    let depth = 0;

    const handleEnter = (event: DragEvent) => {
      if (!carriesFiles(event)) return;
      event.preventDefault();
      depth += 1;
      setActive(true);
    };
    const handleOver = (event: DragEvent) => {
      if (!carriesFiles(event)) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
    };
    const handleLeave = (event: DragEvent) => {
      if (!carriesFiles(event)) return;
      depth = Math.max(0, depth - 1);
      if (depth === 0) setActive(false);
    };
    const handleDrop = (event: DragEvent) => {
      if (!carriesFiles(event)) return;
      event.preventDefault();
      depth = 0;
      setActive(false);
      const file = event.dataTransfer?.files[0];
      if (!file) return;
      useExperienceStore.getState().enter();
      void usePlayerStore.getState().loadFile(file);
    };

    window.addEventListener('dragenter', handleEnter);
    window.addEventListener('dragover', handleOver);
    window.addEventListener('dragleave', handleLeave);
    window.addEventListener('drop', handleDrop);
    return () => {
      window.removeEventListener('dragenter', handleEnter);
      window.removeEventListener('dragover', handleOver);
      window.removeEventListener('dragleave', handleLeave);
      window.removeEventListener('drop', handleDrop);
    };
  }, []);

  return (
    <div
      aria-hidden={!active}
      className={`bg-void/75 backdrop-blur-xl pointer-events-none absolute inset-0 z-50 grid place-items-center transition-opacity ${
        active ? 'opacity-100 duration-75' : 'opacity-0 duration-500'
      }`}
    >
      <div className="border-hairline-strong absolute inset-4 rounded-2xl border" />
      <p className="font-display text-[clamp(1.75rem,4vw,3rem)] italic">Let go to listen.</p>
    </div>
  );
}
