import { motion } from 'framer-motion';
import { AudioPlayer } from '@/components/audio/AudioPlayer';
import { SettingsPanel } from '@/components/controls/SettingsPanel';
import { EnvironmentPlaque } from '@/components/navigation/EnvironmentPlaque';
import { TopBar } from '@/components/navigation/TopBar';
import { DURATION, EASE } from '@/config/motion';

/** Floating chrome around the viewport. The layer itself never blocks the scene. */
export function ExperienceShell() {
  return (
    <motion.div
      className="shell pointer-events-none absolute inset-0 z-20 flex flex-col justify-between"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: DURATION.scene, ease: EASE, delay: 0.5 }}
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
