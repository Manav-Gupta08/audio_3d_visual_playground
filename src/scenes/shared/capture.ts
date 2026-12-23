type Resolver = (blob: Blob | null) => void;

let pending: Resolver | null = null;

/**
 * Resolves with a PNG of the next rendered frame. Reading the canvas in the
 * same frame it was drawn avoids the cost of `preserveDrawingBuffer`.
 */
export function captureFrame(): Promise<Blob | null> {
  return new Promise((resolve) => {
    pending?.(null);
    pending = resolve;
  });
}

/** Called by the scene immediately after rendering. */
export function fulfilCapture(canvas: HTMLCanvasElement) {
  if (!pending) return;
  const resolve = pending;
  pending = null;
  canvas.toBlob(resolve, 'image/png');
}
