import { type HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

const alertVariants = cva(
  'flex flex-col gap-2 rounded-[var(--control-radius)] border px-3 py-2.5 text-[12px] leading-relaxed',
  {
    variants: {
      variant: {
        default: 'border-[var(--border)] bg-[var(--secondary)] text-[var(--foreground)]',
        info: 'border-[var(--primary)]/25 bg-[var(--subtle)] text-[var(--accent-hover)]',
        warning:
          'border-[var(--warning-border)]/45 bg-[var(--warning-surface)] text-[var(--warning)]',
        destructive: 'border-[var(--danger)]/35 bg-[var(--danger-surface)] text-[var(--danger)]',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
);

export function Alert({
  className,
  variant,
  ...props
}: HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>) {
  return <div role="alert" className={cn(alertVariants({ variant }), className)} {...props} />;
}

export function AlertTitle({ className, children, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h5 className={cn('text-[12px] leading-tight font-semibold', className)} {...props}>
      {children}
    </h5>
  );
}

export function AlertDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-[12px] leading-relaxed', className)} {...props} />;
}
