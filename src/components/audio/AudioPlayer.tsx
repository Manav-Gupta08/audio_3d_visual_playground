import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { IconButton } from '@/components/ui/IconButton';
import { DURATION, EASE } from '@/config/motion';
import { usePlayerStore } from '@/store/playerStore';
import { AudioUploader } from './AudioUploader';
import { ListeningStatus, LiveInputButtons } from './LiveInput';
import { PlaybackControls } from './PlaybackControls';
import { TrackInformation } from './TrackInformation';
import { VolumeControl } from './VolumeControl';

/** The bottom dock. Collapses to a single invitation until a track is loaded. */
export function AudioPlayer() {
  const hasTrack = usePlayerStore((state) => state.track !== null);
  const live = usePlayerStore((state) => state.live);
  const error = usePlayerStore((state) => state.error);
  const dismissError = usePlayerStore((state) => state.dismissError);

  return (
    <section
      aria-label="Audio player"
      className="pointer-events-auto flex w-full max-w-[44rem] flex-col items-center gap-3"
    >
      <AnimatePresence>
        {error && (
          <motion.div
            role="alert"
            className="panel flex max-w-full items-center gap-1 rounded-full py-0.5 pr-1 pl-5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: DURATION.quick, ease: EASE }}
          >
            <p className="py-2 leading-snug">{error}</p>
            <IconButton icon={X} label="Dismiss" onClick={dismissError} />
          </motion.div>
        )}
      </AnimatePresence>

      {live ? (
        <ListeningStatus input={live} />
      ) : hasTrack ? (
        <div className="panel grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 rounded-3xl px-3 py-2 md:flex md:rounded-full md:py-1.5 md:pr-2 md:pl-1.5">
          <div className="col-span-2 row-start-2 flex min-w-0 items-center gap-3 md:order-1 md:flex-1">
            <PlaybackControls />
          </div>
          <div className="min-w-0 pl-1 md:order-2 md:max-w-44">
            <TrackInformation />
          </div>
          <div className="flex items-center md:order-3">
            <VolumeControl />
            <LiveInputButtons />
            <AudioUploader />
          </div>
        </div>
      ) : (
        <div className="panel flex items-center rounded-full pr-1.5">
          <AudioUploader variant="prompt" />
          <LiveInputButtons />
        </div>
      )}
    </section>
  );
}
