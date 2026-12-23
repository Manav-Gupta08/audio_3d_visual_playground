import { PALETTE_IDS, PALETTE_NAMES, resolvePalette } from '@/config/palettes';
import { useExperienceStore } from '@/store/experienceStore';
import { useSettingsStore } from '@/store/settingsStore';

export function ColorPaletteSelector() {
  const palette = useSettingsStore((state) => state.palette);
  const update = useSettingsStore((state) => state.update);
  const environment = useExperienceStore((state) => state.environment);

  return (
    <fieldset>
      <legend className="flex w-full items-baseline justify-between">
        <span>Colour</span>
        <span className="text-mute">{PALETTE_NAMES[palette]}</span>
      </legend>
      <div className="mt-3 flex justify-between">
        {PALETTE_IDS.map((id) => {
          const { accent, secondary } = resolvePalette(id, environment);
          return (
            <label key={id} title={PALETTE_NAMES[id]} className="cursor-pointer">
              <input
                type="radio"
                name="palette"
                aria-label={PALETTE_NAMES[id]}
                className="peer sr-only"
                checked={id === palette}
                onChange={() => update({ palette: id })}
              />
              <span className="peer-checked:border-ink peer-focus-visible:outline-accent hover:border-hairline-strong ease-glide grid size-8 place-items-center rounded-full border border-transparent transition-colors duration-500 peer-focus-visible:outline peer-focus-visible:outline-offset-2">
                <span
                  className="size-5 rounded-full"
                  style={{ background: `linear-gradient(135deg, ${accent} 50%, ${secondary} 50%)` }}
                />
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
