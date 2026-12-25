import { lazy, Suspense, useState } from 'react';
import { TooltipProvider } from '@opencv-weblab/ui';
import { useWorkspaceController } from './useWorkspaceController';
import { AppHeader } from './AppHeader';
import { Workspace } from './Workspace';
import { StatusBar } from './StatusBar';
import { AssetInputs } from './AssetInputs';
import { ExportDialog } from './ExportDialog';
import { ProjectsDialog } from './ProjectsDialog';
import { OfflineNotice } from './OfflineNotice';
import { CommandPalette } from './CommandPalette';
import { ShortcutsDialog } from './ShortcutsDialog';

const DesignSystemPage = lazy(() => import('./design-system/DesignSystemPage'));

function MainApp() {
  const controller = useWorkspaceController();
  const [commandOpen, setCommandOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  return (
    <TooltipProvider delayDuration={300}>
      <a
        className="skip-link"
        href="#workspace-content"
        onClick={() => controller.setPanel('workspace')}
      >
        Skip to workspace
      </a>
      <AppHeader controller={controller} onOpenCommand={() => setCommandOpen(true)} />
      <Workspace controller={controller} />
      <StatusBar controller={controller} onOpenShortcuts={() => setShortcutsOpen(true)} />
      <AssetInputs controller={controller} />
      <ExportDialog controller={controller} />
      <ProjectsDialog controller={controller} />
      <OfflineNotice controller={controller} />
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        controller={controller}
        onOpenShortcuts={() => setShortcutsOpen(true)}
      />
      <ShortcutsDialog open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
    </TooltipProvider>
  );
}

export default function App() {
  const isDesignSystem =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('design-system') === '1';

  if (isDesignSystem) {
    return (
      <TooltipProvider delayDuration={300}>
        <Suspense
          fallback={
            <div className="flex min-h-screen items-center justify-center bg-[var(--background)] text-sm text-[var(--muted-foreground)]">
              Loading design system showcase…
            </div>
          }
        >
          <DesignSystemPage />
        </Suspense>
      </TooltipProvider>
    );
  }

  return <MainApp />;
}
