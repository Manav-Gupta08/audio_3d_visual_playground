import { Upload } from 'lucide-react';
import { useRef } from 'react';
import { ACCEPTED_AUDIO } from '@/audio/files';
import { IconButton } from '@/components/ui/IconButton';
import { usePlayerStore } from '@/store/playerStore';

interface AudioUploaderProps {
  /** `prompt` spells the action out for the empty state. */
  variant?: 'icon' | 'prompt';
}

export function AudioUploader({ variant = 'icon' }: AudioUploaderProps) {
  const input = useRef<HTMLInputElement>(null);
  const loadFile = usePlayerStore((state) => state.loadFile);
  const loading = usePlayerStore((state) => state.loading);
  const openPicker = () => input.current?.click();

  return (
    <>
      <input
        ref={input}
        type="file"
        accept={ACCEPTED_AUDIO}
        aria-label="Audio file"
        hidden
        onChange={(event) => {
          const file = event.target.files?.[0];
          // Clearing the value lets the same file be chosen again.
          event.target.value = '';
          if (file) void loadFile(file);
        }}
      />
      {variant === 'icon' ? (
        <IconButton
          icon={Upload}
          label="Choose another track"
          disabled={loading}
          onClick={openPicker}
        />
      ) : (
        <button
          type="button"
          disabled={loading}
          onClick={openPicker}
          className="flex items-center gap-3 rounded-full px-5 py-3 whitespace-nowrap"
        >
          <Upload aria-hidden size={15} strokeWidth={1.5} />
          {loading ? 'Opening track' : 'Choose a track'}
          <span className="text-mute hidden sm:inline">or drop an MP3 or WAV anywhere</span>
        </button>
      )}
    </>
  );
}
