import { motion } from 'framer-motion';
import { useState } from 'react';
import { AudioPlayer } from '@/components/audio/AudioPlayer';
import { SettingsPanel } from '@/components/controls/SettingsPanel';
import { EnvironmentPlaque } from '@/components/navigation/EnvironmentPlaque';
import { TopBar } from '@/components/navigation/TopBar';
import { DURATION, EASE } from '@/config/motion';
import { useIdle } from '@/hooks/useIdle';
import { useExperienceStore } from '@/store/experienceStore';
import { usePlayerStore } from '@/store/playerStore';

const IDLE_MS = 3500;
const DIMMED_OPACITY = 0.28;

/** Floating chrome around the viewport. The layer itself never blocks the scene. */
export function ExperienceShell() {
  const playing = usePlayerStore((state) => state.status === 'playing' || state.live !== null);
  const hasError = usePlayerStore((state) => state.error !== null);
  const settingsOpen = useExperienceStore((state) => state.settingsOpen);
  const dimmed = useIdle(IDLE_MS, playing && !settingsOpen && !hasError);
  const [revealed, setRevealed] = useState(false);

  return (
    <motion.div
      className="shell pointer-events-none absolute inset-0 z-20 flex flex-col justify-between"
      initial={{ opacity: 0 }}
      animate={{ opacity: dimmed ? DIMMED_OPACITY : 1 }}
      transition={{
        duration: dimmed || !revealed ? DURATION.scene : DURATION.quick,
        ease: EASE,
        delay: revealed ? 0 : 0.5,
      }}
      onAnimationComplete={() => setRevealed(true)}
    >
      <TopBar />
      <SettingsPanel />
      <div className="grid items-end gap-5 xl:grid-cols-[1fr_minmax(0,44rem)_1fr]">
        <EnvironmentPlaque />
        <div className="flex justify-center">
          <AudioPlayer />
        </div>
      </div>
    </motion.div>
  );
}
