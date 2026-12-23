import { Camera } from 'lucide-react';
import { useEffect, useState } from 'react';
import { captureFrame } from '@/scenes/shared/capture';
import { useExperienceStore } from '@/store/experienceStore';

type SnapshotStatus = 'idle' | 'saving' | 'saved' | 'failed';

const LABELS: Record<SnapshotStatus, string> = {
  idle: 'Save this frame',
  saving: 'Saving frame',
  saved: 'Frame saved',
  failed: 'Could not save the frame',
};

const MESSAGE_MS = 2200;

function download(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  // The browser needs the URL to outlive this task while it starts the download.
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

/** Exports the scene, without the interface, as a PNG. */
export function SnapshotButton() {
  const environment = useExperienceStore((state) => state.environment);
  const contextLost = useExperienceStore((state) => state.contextLost);
  const [status, setStatus] = useState<SnapshotStatus>('idle');

  useEffect(() => {
    if (status !== 'saved' && status !== 'failed') return;
    const timer = window.setTimeout(() => setStatus('idle'), MESSAGE_MS);
    return () => window.clearTimeout(timer);
  }, [status]);

  const save = async () => {
    setStatus('saving');
    const blob = await captureFrame();
    if (blob) download(blob, `playground-${environment}.png`);
    setStatus(blob ? 'saved' : 'failed');
  };

  return (
    <button
      type="button"
      disabled={status === 'saving' || contextLost}
      onClick={() => void save()}
      className="border-hairline hover:border-hairline-strong ease-glide flex items-center justify-center gap-2.5 rounded-full border py-2.5 transition-colors duration-500 disabled:opacity-50"
    >
      <Camera aria-hidden size={15} strokeWidth={1.5} />
      <span aria-live="polite">{LABELS[status]}</span>
    </button>
  );
}
