import { useOffline } from './offline';
import { Keyboard, RefreshCw, X } from 'lucide-react';
import { Button } from '@opencv-weblab/ui';
import { useLab } from './store';
import { useRuntime, restartRuntime } from './runtime';
import type { WorkspaceController } from './useWorkspaceController';
function runtimeLabel(status: string, message: string) {
  switch (status) {
    case 'error':
      return message;
    case 'loading':
      return 'Loading OpenCV 4.13.0…';
    case 'processing':
      return 'Updating preview…';
    case 'exporting':
      return 'Rendering full-resolution PNG…';
    default:
      return 'OpenCV 4.13.0 · WebAssembly';
  }
}
const offlineLabels = {
  ready: 'Ready offline',
  preparing: 'Preparing offline access…',
  unavailable: 'Offline cache unavailable',
  development: 'Local development',
};
export function StatusBar({
  controller,
  onOpenShortcuts,
}: {
  controller: WorkspaceController;
  onOpenShortcuts?: () => void;
}) {
  const { notice } = controller;
  const offline = useOffline((s) => s.status);
  const status = useRuntime((s) => s.status),
    message = useRuntime((s) => s.message),
    stats = useRuntime((s) => s.stats);
  return (
    <>
      <footer className="status-bar">
        <div className="row">
          <span className={`status-dot ${status}`} />
          <span role="status" aria-live="polite">
            {runtimeLabel(status, message)}
          </span>
          {status === 'error' && (
            <Button icon={<RefreshCw size={12} />} onClick={restartRuntime}>
              Restart engine
            </Button>
          )}
        </div>
        <div className="row status-stats">
          {stats && (
            <>
              <span>{stats.elapsed.toFixed(0)} ms</span>
              <span className="runtime-cache">
                {stats.computed} computed · {stats.cached} cached
              </span>
            </>
          )}
          <span className="local-processing">Processing on your device</span>
          <span className="offline-status">{offlineLabels[offline]}</span>
          {onOpenShortcuts && (
            <button
              type="button"
              className="hidden items-center gap-1 rounded px-1.5 py-0.5 text-[10px] font-medium text-[var(--muted-foreground)] hover:bg-[var(--control-hover)] hover:text-[var(--foreground)] sm:inline-flex"
              aria-label="Keyboard shortcuts"
              onClick={onOpenShortcuts}
            >
              <Keyboard size={11} aria-hidden="true" />
              Shortcuts
            </button>
          )}
          <span className="footer-version">v0.3</span>
        </div>
      </footer>
      {notice && (
        <div className="toast" role="status">
          <span>{notice}</span>
          <Button
            aria-label="Dismiss message"
            icon={<X size={15} />}
            onClick={() => useLab.getState().notify('')}
          />
        </div>
      )}
    </>
  );
}
