import * as SliderPrimitive from '@radix-ui/react-slider';
import { cn } from '../lib/utils';

export function Slider({ className, ...props }: SliderPrimitive.SliderProps) {
  return (
    <SliderPrimitive.Root className={cn('range', className)} {...props}>
      <SliderPrimitive.Track className="range-track">
        <SliderPrimitive.Range className="range-fill" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb className="range-thumb" />
    </SliderPrimitive.Root>
  );
}

export function Range({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  disabled = false,
  describedBy,
  className,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  disabled?: boolean;
  describedBy?: string;
  className?: string;
}) {
  return (
    <SliderPrimitive.Root
      aria-label={label}
      className={cn('range', className)}
      value={[value]}
      min={min}
      max={max}
      step={step}
      onValueChange={(v) => onChange(v[0]!)}
      disabled={disabled}
    >
      <SliderPrimitive.Track className="range-track">
        <SliderPrimitive.Range className="range-fill" />
      </SliderPrimitive.Track>
      <SliderPrimitive.Thumb
        aria-label={label}
        aria-describedby={describedBy}
        className="range-thumb"
      />
    </SliderPrimitive.Root>
  );
}
