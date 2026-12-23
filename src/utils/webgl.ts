let supported: boolean | undefined;

/** Probes WebGL2 once and releases the probe context straight away. */
export function supportsWebGL2(): boolean {
  if (supported !== undefined) return supported;
  try {
    const context = document.createElement('canvas').getContext('webgl2');
    supported = context !== null;
    context?.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    supported = false;
  }
  return supported;
}
