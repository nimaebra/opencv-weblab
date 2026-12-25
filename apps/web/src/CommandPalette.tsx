import { useEffect } from 'react';
import {
  BookOpen,
  FolderOpen,
  ImagePlus,
  Keyboard,
  ArrowUpRight,
  Plus,
  SlidersHorizontal,
} from 'lucide-react';
import {
  Badge,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  type BadgeProps,
} from '@opencv-weblab/ui';
import { lessons, makeExample, operations, type LessonKind } from '@opencv-weblab/pipeline';
import { useLab } from './store';
import type { WorkspaceController } from './useWorkspaceController';

const categoryVariant = (category: string) =>
  `category-${category.toLowerCase()}` as BadgeProps['variant'];

export function CommandPalette({
  open,
  onOpenChange,
  controller,
  onOpenShortcuts,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  controller: WorkspaceController;
  onOpenShortcuts: () => void;
}) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  const tools = operations.filter((o) => o.id !== 'source');

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Search 52 operations, examples, or actions…" />
      <CommandList>
        <CommandEmpty>No matching operations or commands.</CommandEmpty>
        <CommandGroup heading="Workspace actions">
          <CommandItem
            value="add image upload png jpg webp"
            onSelect={() => {
              onOpenChange(false);
              document.getElementById('image-input')?.click();
            }}
          >
            <ImagePlus className="size-4 text-[var(--primary)]" aria-hidden="true" />
            <span>Add an image…</span>
          </CommandItem>
          <CommandItem
            value="export python json png backup"
            onSelect={() => {
              onOpenChange(false);
              controller.setDialog('export');
            }}
          >
            <ArrowUpRight className="size-4 text-[var(--primary)]" aria-hidden="true" />
            <span>Export experiment</span>
          </CommandItem>
          <CommandItem
            value="projects open saved local"
            onSelect={() => {
              onOpenChange(false);
              void controller.openProjects();
            }}
          >
            <FolderOpen className="size-4 text-[var(--primary)]" aria-hidden="true" />
            <span>Manage local projects</span>
          </CommandItem>
          <CommandItem
            value="keyboard shortcuts help cheatsheet"
            onSelect={() => {
              onOpenChange(false);
              onOpenShortcuts();
            }}
          >
            <Keyboard className="size-4 text-[var(--primary)]" aria-hidden="true" />
            <span>Keyboard shortcuts</span>
          </CommandItem>
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Add operation">
          {tools.map((op) => (
            <CommandItem
              key={op.id}
              value={`${op.label} ${op.fn} ${op.category} ${op.description}`}
              onSelect={() => {
                useLab.getState().add(op.id);
                onOpenChange(false);
              }}
            >
              <Plus className="size-3.5 text-[var(--muted-foreground)]" aria-hidden="true" />
              <span className="flex-1 truncate font-medium">{op.label}</span>
              <code className="text-[10px] text-[var(--muted-foreground)]">{op.fn}</code>
              <Badge variant={categoryVariant(op.category)}>{op.category}</Badge>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Example pipelines">
          {lessons.map((lesson) => (
            <CommandItem
              key={lesson.id}
              value={`example lesson ${lesson.title} ${lesson.objective}`}
              onSelect={() => {
                onOpenChange(false);
                void controller
                  .chooseDocument(makeExample(lesson.id as LessonKind))
                  .catch((error) => useLab.getState().notify(error.message));
              }}
            >
              <BookOpen className="size-3.5 text-[var(--muted-foreground)]" aria-hidden="true" />
              <span className="flex-1 truncate">{lesson.title}</span>
              <SlidersHorizontal
                className="size-3 text-[var(--muted-foreground)]"
                aria-hidden="true"
              />
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
