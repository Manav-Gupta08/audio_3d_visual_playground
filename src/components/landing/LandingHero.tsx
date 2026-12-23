import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { DURATION, EASE } from '@/config/motion';

interface LandingHeroProps {
  onEnter: () => void;
}

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: DURATION.scene, ease: EASE, delay },
});

export function LandingHero({ onEnter }: LandingHeroProps) {
  return (
    <motion.section
      aria-labelledby="title"
      className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-end gap-[min(18vh,10rem)] px-6 pb-[max(9vh,3rem)] text-center"
      exit={{ opacity: 0, y: -18 }}
      transition={{ duration: 0.9, ease: EASE }}
    >
      <motion.h1
        id="title"
        className="font-display flex flex-col items-center font-medium uppercase"
        {...rise(0.1)}
      >
        <span className="text-[clamp(2.75rem,12vw,10rem)] leading-[0.95] tracking-[0.08em]">
          Immersive
        </span>
        <span className="text-[clamp(0.95rem,2.9vw,2.4rem)] tracking-[0.2em]">
          3D Audio-Visual Playground
        </span>
      </motion.h1>

      <div className="flex flex-col items-center gap-3">
        <motion.p
          className="font-display text-[clamp(1.25rem,2.2vw,1.75rem)] leading-tight text-balance italic"
          {...rise(0.35)}
        >
          Where sound becomes something you can see.
        </motion.p>
        <motion.p className="text-mute" {...rise(0.5)}>
          An interactive audiovisual playground.
        </motion.p>
        <motion.div className="pt-5" {...rise(0.65)}>
          <button
            type="button"
            onClick={onEnter}
            className="panel label group text-ink pointer-events-auto flex items-center gap-3 rounded-full py-3.5 pr-5 pl-6"
          >
            Enter experience
            <ArrowRight
              aria-hidden
              size={14}
              strokeWidth={1.5}
              className="ease-glide transition-transform duration-500 group-hover:translate-x-1"
            />
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
