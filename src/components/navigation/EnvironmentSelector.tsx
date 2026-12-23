import { motion } from 'framer-motion';
import { useEffect, useRef } from 'react';
import { ENVIRONMENTS, ENVIRONMENT_IDS } from '@/config/environments';
import { DURATION, EASE } from '@/config/motion';
import { useExperienceStore } from '@/store/experienceStore';

export function EnvironmentSelector() {
  const active = useExperienceStore((state) => state.environment);
  const setEnvironment = useExperienceStore((state) => state.setEnvironment);

  // On narrow screens the row scrolls, so bring the active name into view.
  const activeButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    activeButton.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [active]);

  return (
    <nav aria-label="Environments" className="panel max-w-full rounded-full p-1">
      <ul className="no-scrollbar flex overflow-x-auto rounded-full">
        {ENVIRONMENT_IDS.map((id) => (
          <li key={id} className="shrink-0">
            <button
              ref={id === active ? activeButton : undefined}
              type="button"
              aria-pressed={id === active}
              onClick={() => setEnvironment(id)}
              className="label text-mute hover:text-ink aria-pressed:text-ink relative rounded-full px-3.5 py-2 whitespace-nowrap transition-colors duration-500"
            >
              {ENVIRONMENTS[id].name}
              {id === active && (
                <motion.span
                  layoutId="environment-indicator"
                  className="bg-accent absolute inset-x-3.5 bottom-1 h-px"
                  transition={{ duration: DURATION.base, ease: EASE }}
                />
              )}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
