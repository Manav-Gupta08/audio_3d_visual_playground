import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ExperienceShell } from '@/app/ExperienceShell';
import { ViewportLayer } from '@/app/ViewportLayer';
import { DropZone } from '@/components/audio/DropZone';
import { LandingHero } from '@/components/landing/LandingHero';
import { useAccentColor } from '@/hooks/useAccentColor';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { useExperienceStore } from '@/store/experienceStore';

export function App() {
  const phase = useExperienceStore((state) => state.phase);
  const enter = useExperienceStore((state) => state.enter);

  useAccentColor();
  useKeyboardShortcuts();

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
