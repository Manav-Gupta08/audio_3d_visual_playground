import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { IconButton } from '@/components/ui/IconButton';
import { DURATION, EASE } from '@/config/motion';
import { useExperienceStore } from '@/store/experienceStore';
import { useSettingsStore } from '@/store/settingsStore';
import { AmbienceControl } from './AmbienceControl';
import { ColorPaletteSelector } from './ColorPaletteSelector';
import { ShortcutLegend } from './ShortcutLegend';
import { SnapshotButton } from './SnapshotButton';
import { VisualizationSettings } from './VisualizationSettings';

export const SETTINGS_PANEL_ID = 'settings-panel';

function PanelContent() {
  const panel = useRef<HTMLElement>(null);
  const setSettingsOpen = useExperienceStore((state) => state.setSettingsOpen);
  const reset = useSettingsStore((state) => state.reset);

  // Take focus while open and hand it back to the trigger on close.
  useEffect(() => {
    const trigger = document.activeElement;
    panel.current?.focus({ preventScroll: true });
    return () => {
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <motion.aside
      ref={panel}
      id={SETTINGS_PANEL_ID}
      role="dialog"
      aria-label="Scene settings"
      tabIndex={-1}
      className="panel no-scrollbar pointer-events-auto absolute top-30 right-(--gutter) z-30 flex max-h-[calc(100%-15.5rem)] w-[min(19rem,calc(100%-2*var(--gutter)))] flex-col gap-6 overflow-y-auto rounded-2xl !bg-(--panel-raised) p-5 lg:top-22 lg:max-h-[calc(100%-12rem)] !outline-none"
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24 }}
      transition={{ duration: DURATION.base, ease: EASE }}
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl leading-none font-medium tracking-[0.06em]">Scene</h2>
        <IconButton
          icon={X}
          label="Close settings"
          className="-m-2"
          onClick={() => setSettingsOpen(false)}
        />
      </div>
      <VisualizationSettings />
      <ColorPaletteSelector />
      <AmbienceControl />
      <SnapshotButton />
      <ShortcutLegend />
      <button
        type="button"
        onClick={reset}
        className="text-mute hover:text-ink ease-glide self-start transition-colors duration-500"
      >
        Reset to defaults
      </button>
    </motion.aside>
  );
}

/** Side drawer, closed until asked for. */
export function SettingsPanel() {
  const open = useExperienceStore((state) => state.settingsOpen);
  return <AnimatePresence>{open && <PanelContent key="settings" />}</AnimatePresence>;
}
