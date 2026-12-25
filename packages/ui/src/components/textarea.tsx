import type { ComponentPropsWithRef } from 'react';
import { cn } from '../lib/utils';

export function Textarea({ className, ...props }: ComponentPropsWithRef<'textarea'>) {
  return <textarea {...props} className={cn('ui-field', className)} />;
}

export const TextArea = Textarea;
