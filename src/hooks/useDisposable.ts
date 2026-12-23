import { useEffect, useMemo, type DependencyList } from 'react';

/**
 * Creates GPU-backed objects once per dependency change and disposes them on
 * unmount. Accepts anything three.js can dispose: geometries, materials, textures.
 */
export function useDisposable<T extends { dispose: () => void }>(
  create: () => T,
  dependencies: DependencyList,
): T {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const resource = useMemo(create, dependencies);
  useEffect(() => () => resource.dispose(), [resource]);
  return resource;
}
