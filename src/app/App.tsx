import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ExperienceShell } from '@/app/ExperienceShell';
import { ViewportLayer } from '@/app/ViewportLayer';
import { LandingHero } from '@/components/landing/LandingHero';
import { useExperienceStore } from '@/store/experienceStore';

export function App() {
  const phase = useExperienceStore((state) => state.phase);
  const enter = useExperienceStore((state) => state.enter);

  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-void relative h-full overflow-hidden">
        <ViewportLayer />
        <AnimatePresence>
          {phase === 'landing' && <LandingHero key="landing" onEnter={enter} />}
          {phase === 'experience' && <ExperienceShell key="shell" />}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
