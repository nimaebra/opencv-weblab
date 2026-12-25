import { Toaster as Sonner, toast, type ToasterProps } from 'sonner';

export { toast };

export function Toaster(props: ToasterProps) {
  return (
    <Sonner
      position="bottom-center"
      toastOptions={{
        className:
          'rounded-[var(--radius)] border border-[var(--border)] bg-[#161b26] text-white shadow-lg text-[12px]',
      }}
      {...props}
    />
  );
}
