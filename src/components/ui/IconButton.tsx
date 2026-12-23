import type { LucideIcon } from 'lucide-react';
import type { ButtonHTMLAttributes } from 'react';

interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  icon: LucideIcon;
  label: string;
}

export function IconButton({ icon: Icon, label, className = '', ...props }: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      className={`text-mute enabled:hover:text-ink ease-glide grid size-10 shrink-0 place-items-center rounded-full transition-colors duration-500 disabled:opacity-40 ${className}`}
      {...props}
    >
      <Icon aria-hidden size={16} strokeWidth={1.5} />
    </button>
  );
}
