import { usePlayerStore } from '@/store/playerStore';
import { SettingSlider } from './VisualizationSettings';

/** Optional background drone, off until switched on, with its own volume. */
export function AmbienceControl() {
  const ambience = usePlayerStore((state) => state.ambience);
  const toggleAmbience = usePlayerStore((state) => state.toggleAmbience);

  return (
    <div className="flex flex-col gap-4">
      <button
        type="button"
        role="switch"
        aria-checked={ambience}
        onClick={toggleAmbience}
        className="group flex items-center justify-between"
      >
        Ambient drone
        <span className="border-hairline-strong group-aria-checked:border-accent ease-glide relative h-5 w-9 rounded-full border transition-colors duration-500">
          <span className="bg-mute group-aria-checked:bg-ink ease-glide absolute top-1/2 left-1 size-2.5 -translate-y-1/2 rounded-full transition-all duration-500 group-aria-checked:translate-x-4" />
        </span>
      </button>
      {ambience && <SettingSlider setting="ambienceVolume" label="Drone volume" />}
    </div>
  );
}
