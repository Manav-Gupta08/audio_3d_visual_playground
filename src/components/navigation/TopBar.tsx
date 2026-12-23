import { EnvironmentSelector } from './EnvironmentSelector';
import { SoundSource } from './SoundSource';

export function TopBar() {
  return (
    <header className="pointer-events-auto grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 lg:grid-cols-[1fr_auto_1fr]">
      <p className="font-display text-[13px] leading-[1.15] tracking-[0.1em] uppercase">
        Immersive 3D
        <br />
        Audio-Visual Playground
      </p>
      <div className="flex items-center justify-end gap-3 lg:col-start-3 lg:row-start-1">
        <SoundSource />
      </div>
      <div className="col-span-2 row-start-2 flex min-w-0 justify-center lg:col-span-1 lg:col-start-2 lg:row-start-1">
        <EnvironmentSelector />
      </div>
    </header>
  );
}
