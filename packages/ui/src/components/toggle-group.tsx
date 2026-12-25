import * as ToggleGroupPrimitive from '@radix-ui/react-toggle-group';
import { cn } from '../lib/utils';

export function ToggleGroup({
  className,
  ...props
}: ToggleGroupPrimitive.ToggleGroupSingleProps | ToggleGroupPrimitive.ToggleGroupMultipleProps) {
  return (
    <ToggleGroupPrimitive.Root
      className={cn(
        'inline-flex items-center gap-0.5 rounded-[var(--control-radius)] border border-[var(--border)] bg-[var(--secondary)] p-[2px]',
        className,
      )}
      {...props}
    />
  );
}

export function ToggleGroupItem({
  className,
  ...props
}: ToggleGroupPrimitive.ToggleGroupItemProps) {
  return (
    <ToggleGroupPrimitive.Item
      className={cn(
        'inline-flex min-h-[26px] items-center justify-center gap-1.5 rounded-[4px] px-2 py-1 text-[11.5px] font-[550] text-[var(--muted-foreground)] transition-colors hover:text-[var(--foreground)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] data-[state=on]:bg-[var(--paper)] data-[state=on]:text-[var(--accent-hover)] data-[state=on]:shadow-xs',
        className,
      )}
      {...props}
    />
  );
}
