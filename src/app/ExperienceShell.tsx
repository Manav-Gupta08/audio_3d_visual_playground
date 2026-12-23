import { motion } from 'framer-motion';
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
      <EnvironmentPlaque />
    </motion.div>
  );
}
