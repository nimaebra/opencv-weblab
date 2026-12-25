import type { ComponentPropsWithRef } from 'react';
import { cn } from '../lib/utils';

export type InputProps = ComponentPropsWithRef<'input'> & { unstyled?: boolean };

export function Input({ className, unstyled, ...props }: InputProps) {
  return <input {...props} className={cn(!unstyled && 'ui-field', className)} />;
}

export const TextInput = Input;
