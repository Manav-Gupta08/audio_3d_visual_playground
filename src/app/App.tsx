import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ExperienceShell } from '@/app/ExperienceShell';
import { ViewportLayer } from '@/app/ViewportLayer';
import { DropZone } from '@/components/audio/DropZone';
import { LandingHero } from '@/components/landing/LandingHero';
import { useExperienceStore } from '@/store/experienceStore';

export function App() {
  const phase = useExperienceStore((state) => state.phase);
  const enter = useExperienceStore((state) => state.enter);

  return (
    <MotionConfig reducedMotion="user">
      <main className="bg-void relative h-full overflow-hidden">
        <ViewportLayer />
        <DropZone />
        <AnimatePresence>
          {phase === 'landing' && <LandingHero key="landing" onEnter={enter} />}
          {phase === 'experience' && <ExperienceShell key="shell" />}
        </AnimatePresence>
      </main>
    </MotionConfig>
  );
}
