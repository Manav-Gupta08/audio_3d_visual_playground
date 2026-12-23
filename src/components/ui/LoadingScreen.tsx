import { motion } from 'framer-motion';
import { DURATION, EASE } from '@/config/motion';

export function LoadingScreen() {
  return (
    <motion.div
      role="status"
      className="bg-void absolute inset-0 z-40 grid place-items-center"
      exit={{ opacity: 0 }}
      transition={{ duration: DURATION.scene, ease: EASE }}
    >
      <div className="flex flex-col items-center gap-5">
        <span className="bg-hairline relative block h-px w-32 overflow-hidden">
          <span className="loading-sweep bg-ink absolute inset-y-0 left-0 w-1/3" />
        </span>
        <span className="label text-mute">Preparing the space</span>
      </div>
    </motion.div>
  );
}
