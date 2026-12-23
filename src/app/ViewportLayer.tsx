import { AnimatePresence } from 'framer-motion';
import { lazy, Suspense, useState } from 'react';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { ErrorState } from '@/components/ui/ErrorState';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { useExperienceStore } from '@/store/experienceStore';
import { supportsWebGL2 } from '@/utils/webgl';

const ExperienceViewport = lazy(() => import('@/scenes/ExperienceViewport'));

/** Owns the canvas and every state in which the canvas cannot be shown. */
export function ViewportLayer() {
  const sceneReady = useExperienceStore((state) => state.sceneReady);

  const contextLost = useExperienceStore((state) => state.contextLost);
  const [canvasKey, setCanvasKey] = useState(0);

  const rebuildCanvas = () => {
    const { setContextLost, setSceneReady } = useExperienceStore.getState();
    setSceneReady(false);
    setContextLost(false);
    setCanvasKey((key) => key + 1);
  };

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
        <ExperienceViewport key={canvasKey} />
      </Suspense>
      {contextLost && (
        <ErrorState
          title="The graphics context was interrupted"
          message="The browser paused 3D rendering, often after sleep or a driver reset. It usually returns within a few seconds. Your track keeps playing."
          action={{ label: 'Rebuild the scene', onClick: rebuildCanvas }}
        />
      )}
      <AnimatePresence>{!sceneReady && <LoadingScreen key="loading" />}</AnimatePresence>
    </ErrorBoundary>
  );
}
