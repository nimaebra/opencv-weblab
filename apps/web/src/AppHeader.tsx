import {
  ArrowUpRight,
  FolderOpen,
  Undo2,
  Redo2,
  Check,
  Pencil,
  FlaskConical,
  BookOpen,
  Search,
} from 'lucide-react';
import {
  Button,
  Kbd,
  Select,
  TextInput,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@opencv-weblab/ui';
import { makeExample, lessons, type LessonKind } from '@opencv-weblab/pipeline';
import { useLab } from './store';
import type { WorkspaceController } from './useWorkspaceController';
import { GuidedExperiment } from './GuidedExperiment';
import { useState } from 'react';

function ProjectName({ name }: { name: string }) {
  const [draft, setDraft] = useState({ model: name, text: name });
  const text = draft.model === name ? draft.text : name;
  function rename(next: string) {
    if (next !== useLab.getState().document.name)
      useLab.getState().edit((doc) => ({ ...doc, name: next }), true, 'title');
  }
  return (
    <TextInput
      unstyled
      aria-label="Project name"
      title="Rename experiment"
      maxLength={100}
      value={text}
      onChange={(event) => {
        const next = event.target.value;
        const model = next.trim() ? next : name;
        setDraft({ model, text: next });
        if (next.trim()) rename(next);
      }}
      onBlur={() => {
        const next = text.trim() || 'Untitled experiment';
        setDraft({ model: next, text: next });
        rename(next);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Enter') event.currentTarget.blur();
      }}
    />
  );
}

export function AppHeader({
  controller,
  onOpenCommand,
}: {
  controller: WorkspaceController;
  onOpenCommand?: () => void;
}) {
  const { doc, past, future, saveStatus, setDialog, chooseDocument, openProjects } = controller;
  const saveLabel = {
    saved: 'Saved on this device',
    saving: 'Saving locally',
    temporary: 'Temporary session — download a backup',
    failed: 'Save failed — download a backup',
  }[saveStatus];

  return (
    <>
      <header className="app-header">
        <a className="brand" href={import.meta.env.BASE_URL} aria-label="OpenCV WebLab home">
          <span className="brand-mark">
            <FlaskConical size={21} />
          </span>
          OpenCV WebLab
          <span className="brand-divider" />
        </a>
        <div className="project-title">
          <Pencil size={13} aria-hidden="true" />
          <ProjectName key={doc.id} name={doc.name} />
          <span className="save-indicator" role="status" title={saveLabel}>
            <span className="sr-only">{saveLabel}</span>
            {saveStatus === 'saved' ? (
              <Check size={12} />
            ) : (
              <span className={`saving-dot ${saveStatus}`} />
            )}
          </span>
        </div>
        <div className="history-actions">
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                aria-label="Undo"
                disabled={!past}
                icon={<Undo2 size={16} />}
                onClick={() => useLab.getState().undo()}
              />
            </TooltipTrigger>
            <TooltipContent>Undo (⌘/Ctrl Z)</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                aria-label="Redo"
                disabled={!future}
                icon={<Redo2 size={16} />}
                onClick={() => useLab.getState().redo()}
              />
            </TooltipTrigger>
            <TooltipContent>Redo (⌘/Ctrl Shift Z)</TooltipContent>
          </Tooltip>
        </div>
        <div className="header-actions">
          {onOpenCommand && (
            <Button
              variant="outline"
              size="sm"
              aria-label="Open command palette"
              className="hidden sm:inline-flex"
              icon={<Search size={14} />}
              onClick={onOpenCommand}
            >
              <span className="text-[var(--muted-foreground)]">Quick add</span>
              <Kbd>⌘K</Kbd>
            </Button>
          )}
          <Button
            aria-label="Projects"
            icon={<FolderOpen size={16} />}
            onClick={() => void openProjects()}
          >
            <span>Projects</span>
          </Button>
          <Button
            variant="primary"
            icon={<ArrowUpRight size={16} />}
            onClick={() => setDialog('export')}
          >
            Export
          </Button>
        </div>
      </header>
      <div className="experiment-bar">
        <div className="row example-picker">
          <label className="examples-label" htmlFor="examples">
            <BookOpen size={15} aria-hidden="true" />
            Example pipelines
          </label>
          <Select
            id="examples"
            aria-label="Example pipeline"
            value=""
            placeholder="Choose an example"
            options={lessons.map((lesson) => ({ value: lesson.id, label: lesson.title }))}
            onValueChange={(value) => {
              void chooseDocument(makeExample(value as LessonKind)).catch((error) =>
                useLab.getState().notify(error.message),
              );
            }}
          />
        </div>
      </div>
      <GuidedExperiment doc={doc} />
    </>
  );
}
