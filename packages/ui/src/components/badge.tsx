import type { ComponentPropsWithRef, HTMLAttributes } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

export const badgeVariants = cva(
  'inline-flex items-center justify-center gap-1 rounded-[3px] px-1.5 py-[2px] text-[10px] leading-tight font-[600] whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'bg-[var(--primary)] text-[var(--primary-foreground)]',
        secondary: 'bg-[var(--secondary)] text-[var(--secondary-foreground)]',
        outline: 'border border-[var(--border)] bg-[var(--paper)] text-[var(--muted-foreground)]',
        destructive: 'bg-[var(--danger-surface)] text-[var(--danger)]',
        success: 'bg-[var(--success-surface)] text-[var(--success)]',
        warning: 'bg-[var(--warning-surface)] text-[var(--warning)]',
        'pin-a': 'rounded-[4px] bg-[var(--primary)] px-1.5 py-0.5 font-mono text-[9px] text-white',
        'pin-b': 'rounded-[4px] bg-[#0f172a] px-1.5 py-0.5 font-mono text-[9px] text-white',
        'category-color': 'category-color bg-[var(--cat-color-bg)] text-[var(--cat-color-fg)]',
        'category-smoothing':
          'category-smoothing bg-[var(--cat-smoothing-bg)] text-[var(--cat-smoothing-fg)]',
        'category-thresholding':
          'category-thresholding bg-[var(--cat-thresholding-bg)] text-[var(--cat-thresholding-fg)]',
        'category-edges': 'category-edges bg-[var(--cat-edges-bg)] text-[var(--cat-edges-fg)]',
        'category-morphology':
          'category-morphology bg-[var(--cat-morphology-bg)] text-[var(--cat-morphology-fg)]',
        'category-geometry':
          'category-geometry bg-[var(--cat-geometry-bg)] text-[var(--cat-geometry-fg)]',
        'category-combining':
          'category-combining bg-[var(--cat-combining-bg)] text-[var(--cat-combining-fg)]',
        'category-analysis':
          'category-analysis bg-[var(--cat-analysis-bg)] text-[var(--cat-analysis-fg)]',
        'category-restoration':
          'category-restoration bg-[var(--cat-restoration-bg)] text-[var(--cat-restoration-fg)]',
      },
    },
    defaultVariants: {
      variant: 'secondary',
    },
  },
);

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export function Kbd({ className, ...props }: ComponentPropsWithRef<'kbd'>) {
  return (
    <kbd
      {...props}
      className={cn(
        'inline-flex min-w-[20px] items-center justify-center rounded-[4px] border border-[var(--border)] bg-[var(--secondary)] px-1 py-0.5 font-mono text-[10px] font-medium text-[var(--muted-foreground)]',
        className,
      )}
    />
  );
}
