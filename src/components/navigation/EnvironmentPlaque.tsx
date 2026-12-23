import { AnimatePresence, motion } from 'framer-motion';
import { ENVIRONMENTS } from '@/config/environments';
import { DURATION, EASE } from '@/config/motion';
import { useExperienceStore } from '@/store/experienceStore';

/** Gallery-style caption for the active environment. */
export function EnvironmentPlaque() {
  const environment = useExperienceStore((state) => state.environment);
  const { name, description } = ENVIRONMENTS[environment];

  return (
    <div aria-live="polite" className="max-w-[17rem] [text-shadow:0_0_14px_rgba(5,5,5,0.85)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={environment}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: DURATION.base, ease: EASE }}
        >
          <h2 className="font-display text-2xl leading-none font-medium tracking-[0.08em]">
            {name}
          </h2>
          <p className="text-mute mt-2 leading-snug text-pretty">{description}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
