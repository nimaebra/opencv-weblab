import { useRef, type ReactNode, type RefObject } from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './button';

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogPortal = DialogPrimitive.Portal;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;

export function DialogOverlay({ className, ...props }: DialogPrimitive.DialogOverlayProps) {
  return <DialogPrimitive.Overlay className={cn('dialog-overlay', className)} {...props} />;
}

export function DialogContent({ className, ...props }: DialogPrimitive.DialogContentProps) {
  return <DialogPrimitive.Content className={cn('dialog-content', className)} {...props} />;
}

export function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  className,
  alert = false,
  fallbackFocus,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
  alert?: boolean;
  fallbackFocus?: RefObject<HTMLElement | null>;
}) {
  const returnFocus = useRef<HTMLElement | null>(null);
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="dialog-overlay" />
        <DialogPrimitive.Content
          className={cn('dialog-content', className)}
          role={alert ? 'alertdialog' : 'dialog'}
          aria-modal="true"
          onInteractOutside={alert ? (event) => event.preventDefault() : undefined}
          onOpenAutoFocus={() => {
            returnFocus.current = document.activeElement as HTMLElement;
          }}
          onCloseAutoFocus={(event) => {
            const target = returnFocus.current?.isConnected
              ? returnFocus.current
              : fallbackFocus?.current;
            if (target) {
              event.preventDefault();
              target.focus({ preventScroll: true });
            }
          }}
        >
          <div className="dialog-heading">
            <DialogPrimitive.Title>{title}</DialogPrimitive.Title>
            {!alert && (
              <DialogPrimitive.Close asChild>
                <Button aria-label="Close dialog" icon={<X size={18} />} />
              </DialogPrimitive.Close>
            )}
          </div>
          <DialogPrimitive.Description>{description}</DialogPrimitive.Description>
          {children}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
