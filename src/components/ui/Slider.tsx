import type { CSSProperties, InputHTMLAttributes } from 'react';

interface SliderProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'value' | 'min' | 'max' | 'onChange'
> {
  value: number;
  min?: number;
  max?: number;
  onValueChange: (value: number) => void;
}

export function Slider({
  value,
  min = 0,
  max = 1,
  step = 0.01,
  onValueChange,
  className = '',
  ...props
}: SliderProps) {
  const style = { '--value': (value - min) / (max - min) } as CSSProperties;
  return (
    <input
      type="range"
      className={`slider ${className}`}
      style={style}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => onValueChange(Number(event.target.value))}
      {...props}
    />
  );
}
