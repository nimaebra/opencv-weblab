import type { ComponentPropsWithRef } from 'react';
import { cn } from '../lib/utils';

type ToggleProps = Omit<ComponentPropsWithRef<'input'>, 'type' | 'role'>;

export function Switch({ className, ...props }: ToggleProps) {
  return (
    <span className={cn('ui-toggle ui-switch', className)}>
      <input {...props} type="checkbox" role="switch" />
      <span className="ui-toggle-indicator" aria-hidden="true" />
    </span>
  );
}
