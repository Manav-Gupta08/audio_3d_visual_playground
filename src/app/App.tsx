import { AnimatePresence, MotionConfig } from 'framer-motion';
import { LandingHero } from '@/components/landing/LandingHero';
import { useExperienceStore } from '@/store/experienceStore';

export function App() {
  const phase = useExperienceStore((state) => state.phase);
  const enter = useExperienceStore((state) => state.enter);

  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-void relative h-full overflow-hidden">
        <AnimatePresence>
          {phase === 'landing' && <LandingHero key="landing" onEnter={enter} />}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
