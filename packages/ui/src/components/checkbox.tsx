import type { ComponentPropsWithRef } from 'react';
import { Check } from 'lucide-react';
import { cn } from '../lib/utils';

type ToggleProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'role'>;

export function Checkbox({ className, ...props }: ToggleProps) {
  return (
    <span className={cn('ui-toggle ui-checkbox', className)}>
      <input {...props} type="checkbox" />
      <span className="ui-toggle-indicator" aria-hidden="true">
        <Check size={12} strokeWidth={2.5} />
      </span>
    </span>
  );
}
