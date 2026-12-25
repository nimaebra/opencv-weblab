import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../lib/utils';

export const buttonVariants = cva(
  'button inline-flex min-h-[var(--control-height)] items-center justify-center gap-[7px] rounded-[var(--control-radius)] px-2.5 py-1.5 text-[12px] font-[550] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--focus)] disabled:cursor-not-allowed disabled:opacity-45',
  {
    variants: {
      variant: {
        default:
          'bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--accent-hover)]',
        primary:
          'primary bg-[var(--primary)] text-[var(--primary-foreground)] hover:bg-[var(--accent-hover)]',
        secondary:
          'bg-[var(--secondary)] text-[var(--secondary-foreground)] hover:bg-[var(--control-hover)]',
        outline:
          'border border-[var(--control-border)] bg-[var(--paper)] text-[var(--text)] hover:bg-[var(--control-hover)]',
        ghost: 'ghost bg-transparent text-[var(--text)] hover:bg-[var(--control-hover)]',
        subtle: 'bg-[var(--subtle)] text-[var(--accent-hover)] hover:bg-[var(--control-hover)]',
        destructive: 'danger bg-transparent text-[var(--danger)] hover:bg-[var(--danger-surface)]',
        danger: 'danger bg-transparent text-[var(--danger)] hover:bg-[var(--danger-surface)]',
      },
      size: {
        xs: 'min-h-[26px] px-2 py-1 text-[11px]',
        sm: 'min-h-[28px] px-2 py-1 text-[11.5px]',
        default: 'min-h-[var(--control-height)] px-2.5 py-1.5',
        icon: 'size-[var(--control-height)] p-0',
      },
    },
    defaultVariants: {
      variant: 'ghost',
      size: 'default',
    },
  },
);

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & {
    icon?: ReactNode;
    static?: boolean;
  };

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'ghost',
      size = 'default',
      icon,
      children,
      static: isStatic,
      className,
      type = 'button',
      ...props
    },
    ref,
  ) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        buttonVariants({ variant, size }),
        icon ? (children ? 'with-icon' : 'icon-only') : '',
        className,
      )}
      data-static={isStatic ? '' : undefined}
      {...props}
    >
      {icon && (
        <span className="button-icon" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </button>
  ),
);
Button.displayName = 'Button';
