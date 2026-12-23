import { useThree } from '@react-three/fiber';
import { useEffect } from 'react';
import { useExperienceStore } from '@/store/experienceStore';

/** Allows the browser to restore a lost context and tells the interface about it. */
export function ContextGuard() {
  const canvas = useThree((state) => state.gl.domElement);

  useEffect(() => {
    const { setContextLost } = useExperienceStore.getState();
    const handleLost = (event: Event) => {
      // Without this the browser never fires `webglcontextrestored`.
      event.preventDefault();
      setContextLost(true);
    };
    const handleRestored = () => setContextLost(false);

    canvas.addEventListener('webglcontextlost', handleLost);
    canvas.addEventListener('webglcontextrestored', handleRestored);
    return () => {
      canvas.removeEventListener('webglcontextlost', handleLost);
      canvas.removeEventListener('webglcontextrestored', handleRestored);
    };
  }, [canvas]);

  return null;
}
