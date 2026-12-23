import { AnimatePresence } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { ErrorState } from '@/components/ui/ErrorState';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { useExperienceStore } from '@/store/experienceStore';
import { supportsWebGL2 } from '@/utils/webgl';

const ExperienceViewport = lazy(() => import('@/scenes/ExperienceViewport'));

/** Owns the canvas and every state in which the canvas cannot be shown. */
export function ViewportLayer() {
  const sceneReady = useExperienceStore((state) => state.sceneReady);

  if (!supportsWebGL2()) {
    return (
      <ErrorState
        title="This space needs WebGL 2"
        message="Your browser or graphics driver has it turned off. Try a current version of Chrome, Edge, Firefox or Safari with hardware acceleration enabled."
      />
    );
  }

  return (
    <ErrorBoundary
      fallback={(reset) => (
        <ErrorState
          title="The scene could not be drawn"
          message="Something went wrong while building the 3D view."
          action={{ label: 'Try again', onClick: reset }}
        />
      )}
    >
      <Suspense fallback={null}>
        <ExperienceViewport />
      </Suspense>
      <AnimatePresence>{!sceneReady && <LoadingScreen key="loading" />}</AnimatePresence>
    </ErrorBoundary>
  );
}
