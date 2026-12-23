import type { ReactNode } from 'react';

interface ErrorStateProps {
  title: string;
  message: ReactNode;
  action?: { label: string; onClick: () => void };
}

export function ErrorState({ title, message, action }: ErrorStateProps) {
  return (
    <div role="alert" className="bg-void/90 absolute inset-0 z-30 grid place-items-center p-6">
      <div className="flex max-w-md flex-col items-center gap-4 text-center">
        <h2 className="font-display text-3xl leading-tight font-medium text-balance">{title}</h2>
        <p className="text-mute leading-relaxed text-pretty">{message}</p>
        {action && (
          <button
            type="button"
            onClick={action.onClick}
            className="panel label mt-3 rounded-full px-6 py-3"
          >
            {action.label}
          </button>
        )}
      </div>
    </div>
  );
}
