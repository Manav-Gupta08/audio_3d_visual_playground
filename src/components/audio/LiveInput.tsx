import { Mic, MonitorSpeaker, Square, type LucideIcon } from 'lucide-react';
import { LIVE_INPUTS, supportsLiveInput, type LiveInput } from '@/audio/liveInput';
import { IconButton } from '@/components/ui/IconButton';
import { usePlayerStore } from '@/store/playerStore';

const INPUTS: Record<LiveInput, { icon: LucideIcon; label: string; status: string }> = {
  microphone: {
    icon: Mic,
    label: 'Use the microphone',
    status: 'Listening to the microphone',
  },
  tab: {
    icon: MonitorSpeaker,
    label: 'Use sound from another tab',
    status: 'Listening to another tab',
  },
};

/** Only offers what this browser can do: phones, for example, cannot share a tab. */
export function LiveInputButtons() {
  const listen = usePlayerStore((state) => state.listen);

  return LIVE_INPUTS.filter(supportsLiveInput).map((input) => (
    <IconButton
      key={input}
      icon={INPUTS[input].icon}
      label={INPUTS[input].label}
      onClick={() => void listen(input)}
    />
  ));
}

/** Replaces the transport while live, since there is nothing to pause or seek. */
export function ListeningStatus({ input }: { input: LiveInput }) {
  const stopListening = usePlayerStore((state) => state.stopListening);
  const { icon: Icon, status } = INPUTS[input];

  return (
    <div className="panel flex items-center gap-3 rounded-full py-1.5 pr-1.5 pl-5">
      <Icon aria-hidden size={15} strokeWidth={1.5} />
      <p role="status" className="whitespace-nowrap">
        {status}
      </p>
      <button
        type="button"
        onClick={stopListening}
        className="border-hairline-strong hover:bg-ink hover:text-void ease-glide ml-2 flex h-10 items-center gap-2.5 rounded-full border px-4 transition-colors duration-500"
      >
        <Square aria-hidden size={10} strokeWidth={0} fill="currentColor" />
        Stop
      </button>
    </div>
  );
}
