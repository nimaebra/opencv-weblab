import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Command as CommandPrimitive } from 'cmdk';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { Search } from 'lucide-react';
import { cn } from '../lib/utils';

export function Command({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive>) {
  return (
    <CommandPrimitive
      className={cn(
        'flex h-full w-full flex-col overflow-hidden rounded-[var(--radius)] bg-[var(--popover)] text-[var(--popover-foreground)]',
        className,
      )}
      {...props}
    />
  );
}

export function CommandDialog({
  open,
  onOpenChange,
  title = 'Command palette',
  description = 'Search operations, example pipelines, and workspace actions.',
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="dialog-overlay" />
        <DialogPrimitive.Content
          aria-modal="true"
          className="fixed top-[15%] left-1/2 z-[75] w-[min(560px,92vw)] -translate-x-1/2 overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--popover)] shadow-[0_24px_72px_rgba(15,23,42,0.28)] outline-none"
        >
          <DialogPrimitive.Title className="sr-only">{title}</DialogPrimitive.Title>
          <DialogPrimitive.Description className="sr-only">
            {description}
          </DialogPrimitive.Description>
          <Command className="[&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[10.5px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-[var(--muted-foreground)] [&_[cmdk-group-heading]]:uppercase">
            {children}
          </Command>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

export function CommandInput({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Input>) {
  return (
    <div className="flex items-center gap-2 border-b border-[var(--border)] px-3.5">
      <Search className="size-4 shrink-0 text-[var(--muted-foreground)]" aria-hidden="true" />
      <CommandPrimitive.Input
        className={cn(
          'flex h-12 w-full bg-transparent text-[13.5px] text-[var(--foreground)] outline-none placeholder:text-[var(--muted-foreground)]',
          className,
        )}
        {...props}
      />
    </div>
  );
}

export function CommandList({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      className={cn('max-h-[380px] overflow-x-hidden overflow-y-auto p-1.5', className)}
      {...props}
    />
  );
}

export function CommandEmpty({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      className={cn('py-8 text-center text-[12.5px] text-[var(--muted-foreground)]', className)}
      {...props}
    />
  );
}

export function CommandGroup({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      className={cn('overflow-hidden py-1 text-[var(--foreground)]', className)}
      {...props}
    />
  );
}

export function CommandSeparator({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      role="presentation"
      aria-hidden="true"
      className={cn('-mx-1.5 my-1 h-px bg-[var(--border)]', className)}
      {...props}
    />
  );
}

export function CommandItem({
  className,
  ...props
}: ComponentPropsWithoutRef<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      className={cn(
        'flex cursor-pointer items-center gap-2.5 rounded-[6px] px-2.5 py-2 text-[12.5px] text-[var(--foreground)] outline-none select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-[var(--subtle)] data-[selected=true]:text-[var(--accent-hover)]',
        className,
      )}
      {...props}
    />
  );
}
