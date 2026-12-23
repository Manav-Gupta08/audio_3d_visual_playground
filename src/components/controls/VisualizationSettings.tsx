import { Slider } from '@/components/ui/Slider';
import { QUALITY, QUALITY_IDS } from '@/config/quality';
import { SETTING_RANGES, type SliderSetting } from '@/config/settings';
import { useSettingsStore } from '@/store/settingsStore';

const CONTROLS: { key: SliderSetting; label: string }[] = [
  { key: 'intensity', label: 'Visual intensity' },
  { key: 'sensitivity', label: 'Sensitivity' },
  { key: 'speed', label: 'Motion speed' },
  { key: 'density', label: 'Particle density' },
];

export function SettingSlider({ setting, label }: { setting: SliderSetting; label: string }) {
  const value = useSettingsStore((state) => state[setting]);
  const update = useSettingsStore((state) => state.update);
  const percent = `${Math.round(value * 100)}%`;

  return (
    <label className="block">
      <span className="flex items-baseline justify-between">
        <span>{label}</span>
        <span className="timecode text-mute">{percent}</span>
      </span>
      <Slider
        {...SETTING_RANGES[setting]}
        className="w-full"
        value={value}
        aria-valuetext={percent}
        onValueChange={(next) => update({ [setting]: next })}
      />
    </label>
  );
}

function QualitySelector() {
  const quality = useSettingsStore((state) => state.quality);
  const update = useSettingsStore((state) => state.update);

  return (
    <fieldset>
      <legend className="mb-2.5">Quality</legend>
      <div className="border-hairline grid grid-cols-3 rounded-full border p-0.5">
        {QUALITY_IDS.map((id) => (
          <label
            key={id}
            className="text-mute hover:text-ink has-checked:bg-ink/10 has-checked:text-ink has-focus-visible:outline-accent ease-glide cursor-pointer rounded-full py-1.5 text-center transition-colors duration-500 has-focus-visible:outline"
          >
            <input
              type="radio"
              name="quality"
              className="sr-only"
              checked={id === quality}
              onChange={() => update({ quality: id })}
            />
            {QUALITY[id].name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function VisualizationSettings() {
  return (
    <div className="flex flex-col gap-4">
      {CONTROLS.map(({ key, label }) => (
        <SettingSlider key={key} setting={key} label={label} />
      ))}
      <QualitySelector />
    </div>
  );
}
