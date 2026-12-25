import { useEffect } from 'react';
import { Kbd, Modal } from '@opencv-weblab/ui';

const shortcuts = [
  { keys: ['⌘/Ctrl', 'K'], label: 'Open quick-add command palette' },
  { keys: ['/'], label: 'Focus tool library search' },
  { keys: ['⌘/Ctrl', 'Z'], label: 'Undo last graph change' },
  { keys: ['⌘/Ctrl', 'Shift', 'Z'], label: 'Redo graph change' },
  { keys: ['⌘/Ctrl', 'D'], label: 'Duplicate selected node (inside graph)' },
  { keys: ['Backspace', 'Delete'], label: 'Delete selected nodes or connections' },
  { keys: ['Arrow keys'], label: 'Resize focused panel seam or nudge slider (Shift: larger step)' },
  { keys: ['?'], label: 'Toggle this shortcuts reference' },
  { keys: ['Esc'], label: 'Close active dialog, menu, or mobile drawer' },
];

export function ShortcutsDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      if (
        (event.target as HTMLElement).closest(
          'input,textarea,select,[role="combobox"],[role="listbox"],[contenteditable]',
        )
      )
        return;
      if (event.key === '?') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title="Keyboard shortcuts"
      description="Navigate the workbench, add OpenCV operations, and edit pipelines without leaving the keyboard."
    >
      <div className="mt-4 flex flex-col divide-y divide-[var(--border)] rounded-[var(--radius)] border border-[var(--border)] bg-[var(--paper)]">
        {shortcuts.map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between gap-4 px-3.5 py-2.5 text-[12px]"
          >
            <span className="text-[var(--foreground)]">{item.label}</span>
            <span className="flex shrink-0 items-center gap-1">
              {item.keys.map((key) => (
                <Kbd key={key}>{key}</Kbd>
              ))}
            </span>
          </div>
        ))}
      </div>
    </Modal>
  );
}
