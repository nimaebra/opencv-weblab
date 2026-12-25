import { useState } from 'react';
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
  Input,
  Kbd,
  Range,
  Select,
  Separator,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  ToggleGroup,
  ToggleGroupItem,
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  type BadgeProps,
} from '@opencv-weblab/ui';
import { ArrowLeft, AlertCircle, Check, FlaskConical, SlidersHorizontal } from 'lucide-react';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = Number.parseInt(full, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function luminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrastRatio(fg: string, bg: string): number {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

const colorPairs = [
  { name: 'Primary Button', token: '--primary', bg: '#1d5fd6', fg: '#ffffff' },
  { name: 'Primary Hover', token: '--accent-hover', bg: '#164bb0', fg: '#ffffff' },
  { name: 'App Ground / Ink', token: '--background', bg: '#f6f7f9', fg: '#161b26' },
  { name: 'Surface / Muted', token: '--surface', bg: '#fbfdff', fg: '#525e73' },
  { name: 'Soft Cobalt / Ink', token: '--subtle', bg: '#ebf2fe', fg: '#164bb0' },
  { name: 'Danger Surface', token: '--danger-surface', bg: '#fdf2f2', fg: '#c83232' },
  { name: 'Warning Surface', token: '--warning-surface', bg: '#fef3c7', fg: '#92400e' },
  { name: 'Darkroom Stage / Heading', token: '--viewer', bg: '#181b20', fg: '#cbd5e1' },
  { name: 'Darkroom Stage / Meta', token: '--viewer', bg: '#181b20', fg: '#94a3b8' },
];

const categoryPairs: { name: string; variant: BadgeProps['variant']; bg: string; fg: string }[] = [
  { name: 'Color', variant: 'category-color', bg: '#ebf2fe', fg: '#1d4ed8' },
  { name: 'Smoothing', variant: 'category-smoothing', bg: '#e8f1f8', fg: '#0369a1' },
  { name: 'Thresholding', variant: 'category-thresholding', bg: '#fef3c7', fg: '#92400e' },
  { name: 'Edges', variant: 'category-edges', bg: '#f3e8ff', fg: '#6b21a8' },
  { name: 'Morphology', variant: 'category-morphology', bg: '#ffedd5', fg: '#9a3412' },
  { name: 'Geometry', variant: 'category-geometry', bg: '#ccfbf1', fg: '#0f766e' },
  { name: 'Combining', variant: 'category-combining', bg: '#fce7f3', fg: '#9d174d' },
  { name: 'Analysis', variant: 'category-analysis', bg: '#e0e7ff', fg: '#3730a3' },
  { name: 'Restoration', variant: 'category-restoration', bg: '#ffe4e6', fg: '#9f1239' },
];

export default function DesignSystemPage() {
  const [worstCase, setWorstCase] = useState(false);
  const [kernel, setKernel] = useState(5);
  const [method, setMethod] = useState('gaussian');
  const [checked, setChecked] = useState(true);
  const [enabled, setEnabled] = useState(true);
  const [mode, setMode] = useState('split');

  const nodeTitle = worstCase
    ? 'Ultra-Long Adaptive Gaussian Bilateral Thresholding Pipeline Step With Extra Descriptive Context'
    : 'Gaussian blur';
  const projectDims = worstCase ? '99999 × 99999 px · 12345.6 ms' : '512 × 480 px · 1.8 ms';

  return (
    <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/95 px-6 py-4 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex size-9 items-center justify-center rounded-[8px] bg-[var(--primary)] text-white">
              <FlaskConical size={18} aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-[18px] leading-tight font-semibold tracking-tight">
                OpenCV WebLab Design System
              </h1>
              <p className="text-[12px] text-[var(--muted-foreground)]">
                Option A — Optical Cobalt &amp; Neutral Lab · shadcn/ui + Tailwind CSS v4
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <label
              htmlFor="worst-case-toggle"
              className="flex cursor-pointer items-center gap-2 rounded-[6px] border border-[var(--border)] bg-[var(--paper)] px-3 py-1.5 text-[12px] font-medium"
            >
              <Switch
                id="worst-case-toggle"
                checked={worstCase}
                onChange={(e) => setWorstCase(e.target.checked)}
              />
              <span>{worstCase ? 'Worst-case data' : 'Demo data'}</span>
            </label>
            <a
              href={import.meta.env.BASE_URL}
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-[6px] border border-[var(--control-border)] bg-[var(--paper)] px-3 py-1.5 text-[12px] font-medium text-[var(--foreground)] hover:bg-[var(--control-hover)]"
            >
              <ArrowLeft size={14} aria-hidden="true" />
              Back to lab
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-8">
        {/* Foundations: Color & Live Contrast */}
        <section aria-labelledby="ds-colors" className="flex flex-col gap-4">
          <div>
            <h2 id="ds-colors" className="text-[16px] font-semibold">
              Color Tokens &amp; Live WCAG Contrast
            </h2>
            <p className="mt-1 text-[12px] text-[var(--muted-foreground)]">
              Neutral optical surfaces remove color bias around image previews. Every
              foreground/background pair passes WCAG 2.1 AA (≥ 4.5:1).
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {colorPairs.map((pair) => {
              const ratio = contrastRatio(pair.fg, pair.bg);
              const tier = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'FAIL';
              return (
                <div
                  key={pair.name}
                  className="overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--card)]"
                >
                  <div
                    className="flex items-center justify-between px-4 py-5"
                    style={{ background: pair.bg, color: pair.fg }}
                  >
                    <span className="text-[13px] font-semibold">{pair.name}</span>
                    <span className="font-mono text-[11px] font-medium">
                      {ratio.toFixed(2)}:1 · {tier}
                    </span>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 font-mono text-[10.5px] text-[var(--muted-foreground)]">
                    <span>{pair.token}</span>
                    <span>
                      {pair.fg} on {pair.bg}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-4">
            <h3 className="mb-3 text-[13px] font-semibold">
              Operation Category Chips (9 Families)
            </h3>
            <div className="flex flex-wrap gap-2">
              {categoryPairs.map((cat) => {
                const ratio = contrastRatio(cat.fg, cat.bg);
                return (
                  <div
                    key={cat.name}
                    className="flex items-center gap-2 rounded-[6px] border border-[var(--border)] px-2.5 py-1.5"
                  >
                    <Badge variant={cat.variant}>{cat.name}</Badge>
                    <span className="font-mono text-[10px] text-[var(--muted-foreground)]">
                      {ratio.toFixed(1)}:1
                    </span>
                  </div>
                );
              })}
              <div className="flex items-center gap-2 rounded-[6px] border border-[var(--border)] px-2.5 py-1.5">
                <Badge variant="pin-a">A</Badge>
                <Badge variant="pin-b">B</Badge>
                <span className="text-[11px] text-[var(--muted-foreground)]">Comparison pins</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-4">
            <span className="text-[12px] font-semibold">OpenCV RGB Channels:</span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
              <span className="size-3 rounded-full bg-[var(--channel-r)]" /> R #dc2626
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
              <span className="size-3 rounded-full bg-[var(--channel-g)]" /> G #16a34a
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
              <span className="size-3 rounded-full bg-[var(--channel-b)]" /> B #2563eb
            </span>
          </div>
        </section>

        <Separator />

        {/* Typography */}
        <section aria-labelledby="ds-type" className="flex flex-col gap-4">
          <h2 id="ds-type" className="text-[16px] font-semibold">
            Typography Scale
          </h2>
          <div className="flex flex-col divide-y divide-[var(--border)] rounded-[8px] border border-[var(--border)] bg-[var(--card)]">
            <div className="flex flex-wrap items-baseline justify-between gap-3 px-4 py-3">
              <span className="text-[25px] font-semibold tracking-tight">OpenCV WebLab</span>
              <code className="text-[11px] text-[var(--muted-foreground)]">
                DM Sans Variable · 25px / 600
              </code>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-3 px-4 py-3">
              <span className="text-[19px] font-[550] tracking-tight">{nodeTitle}</span>
              <code className="text-[11px] text-[var(--muted-foreground)]">Title · 19px / 550</code>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-3 px-4 py-3">
              <span className="text-[13px]">
                Compact workbench prose and controls stay crisp at 13px with generous contrast.
              </span>
              <code className="text-[11px] text-[var(--muted-foreground)]">Body · 13px / 400</code>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-3 px-4 py-3">
              <span className="font-mono text-[12px] tabular-nums">
                cv.GaussianBlur(img, (5, 5), 0) · {projectDims}
              </span>
              <code className="text-[11px] text-[var(--muted-foreground)]">
                IBM Plex Mono · tabular-nums
              </code>
            </div>
          </div>
        </section>

        <Separator />

        {/* Components Matrix */}
        <section aria-labelledby="ds-components" className="flex flex-col gap-6">
          <h2 id="ds-components" className="text-[16px] font-semibold">
            Reusable Components (`@opencv-weblab/ui`)
          </h2>

          {/* Buttons */}
          <div className="flex flex-col gap-3 rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-4">
            <h3 className="text-[13px] font-semibold">Buttons</h3>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="primary" icon={<Check size={14} />}>
                Primary
              </Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="subtle">Subtle</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="primary" disabled>
                Disabled
              </Button>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="outline" size="sm">
                    Hover for tooltip <Kbd>⌘K</Kbd>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Instant keyboard shortcut hint</TooltipContent>
              </Tooltip>
            </div>
          </div>

          {/* Form Controls */}
          <div className="grid gap-4 rounded-[8px] border border-[var(--border)] bg-[var(--card)] p-4 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              <h3 className="text-[13px] font-semibold">Inputs &amp; Select</h3>
              <label htmlFor="ds-input" className="flex flex-col gap-1 text-[12px] font-medium">
                Node name
                <Input
                  id="ds-input"
                  defaultValue={worstCase ? nodeTitle : 'Gaussian blur'}
                  placeholder="Enter node name…"
                />
              </label>
              <label htmlFor="ds-invalid" className="flex flex-col gap-1 text-[12px] font-medium">
                Invalid input state
                <Input id="ds-invalid" aria-invalid="true" defaultValue="Invalid value" />
              </label>
              <label htmlFor="ds-select" className="flex flex-col gap-1 text-[12px] font-medium">
                Border method
                <Select
                  id="ds-select"
                  value={method}
                  onValueChange={setMethod}
                  options={[
                    { value: 'gaussian', label: 'Gaussian weighted' },
                    { value: 'mean', label: 'Mean neighborhood' },
                    { value: 'reflect', label: 'Reflect border' },
                  ]}
                />
              </label>
              <label htmlFor="ds-textarea" className="flex flex-col gap-1 text-[12px] font-medium">
                Reflection notes
                <Textarea
                  id="ds-textarea"
                  rows={2}
                  defaultValue={
                    worstCase
                      ? 'Long reflection note verifying wrapping and scroll behavior across narrow mobile screens and desktop inspector panels.'
                      : 'Edges appear cleaner after smoothing.'
                  }
                />
              </label>
            </div>

            <div className="flex flex-col gap-4">
              <h3 className="text-[13px] font-semibold">Sliders, Toggles &amp; Tabs</h3>
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between text-[12px]">
                  <span className="font-medium">Kernel size</span>
                  <code className="font-mono text-[11px]">{kernel} px</code>
                </div>
                <Range
                  label="Demo kernel size"
                  value={kernel}
                  min={1}
                  max={31}
                  step={2}
                  onChange={setKernel}
                />
              </div>
              <div className="flex flex-wrap items-center gap-6">
                <label
                  htmlFor="ds-check"
                  className="flex cursor-pointer items-center gap-2 text-[12px]"
                >
                  <Checkbox
                    id="ds-check"
                    checked={checked}
                    onChange={(e) => setChecked(e.target.checked)}
                  />
                  B follows selection
                </label>
                <label
                  htmlFor="ds-switch"
                  className="flex cursor-pointer items-center gap-2 text-[12px]"
                >
                  <Switch
                    id="ds-switch"
                    checked={enabled}
                    onChange={(e) => setEnabled(e.target.checked)}
                  />
                  Enable operation
                </label>
              </div>
              <div>
                <ToggleGroup
                  type="single"
                  value={mode}
                  onValueChange={(v) => v && setMode(v)}
                  aria-label="Demo comparison mode"
                >
                  <ToggleGroupItem value="split">Split</ToggleGroupItem>
                  <ToggleGroupItem value="wipe">Wipe</ToggleGroupItem>
                  <ToggleGroupItem value="overlay">Overlay</ToggleGroupItem>
                </ToggleGroup>
              </div>
              <Tabs defaultValue="python">
                <TabsList>
                  <TabsTrigger value="python">Python / OpenCV</TabsTrigger>
                  <TabsTrigger value="json">Pipeline JSON</TabsTrigger>
                </TabsList>
                <TabsContent value="python">
                  <pre className="rounded-[6px] border border-[var(--border)] bg-[var(--secondary)] p-2.5 font-mono text-[11px]">
                    <code>
                      cv2.GaussianBlur(img, ({kernel}, {kernel}), 0)
                    </code>
                  </pre>
                </TabsContent>
                <TabsContent value="json">
                  <pre className="rounded-[6px] border border-[var(--border)] bg-[var(--secondary)] p-2.5 font-mono text-[11px]">
                    <code>{`{ "kernel": ${kernel} }`}</code>
                  </pre>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Alerts & Dialog */}
          <div className="grid gap-3 md:grid-cols-3">
            <Alert variant="info">
              <AlertTitle>Local processing</AlertTitle>
              <AlertDescription>All images stay on your device via WebAssembly.</AlertDescription>
            </Alert>
            <Alert variant="warning">
              <AlertTitle>Grayscale input required</AlertTitle>
              <AlertDescription>Insert a Grayscale conversion before Canny edges.</AlertDescription>
            </Alert>
            <Alert variant="destructive">
              <AlertTitle>Connection rejected</AlertTitle>
              <AlertDescription>Cycles are not allowed in pipeline graphs.</AlertDescription>
            </Alert>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">Open sample Dialog</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogTitle className="text-[18px] font-semibold">Sample Modal</DialogTitle>
                <DialogDescription className="mt-1 text-[12px] text-[var(--muted-foreground)]">
                  Accessible Radix dialog with backdrop scrim, Escape dismissal, and focus return.
                </DialogDescription>
              </DialogContent>
            </Dialog>
          </div>
        </section>

        <Separator />

        {/* Domain Recipes */}
        <section aria-labelledby="ds-recipes" className="flex flex-col gap-4">
          <h2 id="ds-recipes" className="text-[16px] font-semibold">
            WebLab Graph Node States
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { state: 'Default', cls: 'border-[var(--node-border)]', pin: 'A' as const },
              {
                state: 'Selected',
                cls: 'border-[var(--node-selected)] shadow-[0_3px_12px_rgba(29,95,214,0.18)]',
                pin: 'B' as const,
              },
              { state: 'Bypassed', cls: 'border-dashed border-[var(--control-border)]', pin: null },
              { state: 'Error', cls: 'border-[#d97706]', pin: null },
            ].map((card) => (
              <div
                key={card.state}
                className={`overflow-hidden rounded-[7px] border bg-[var(--paper)] ${card.cls}`}
              >
                <div className="flex items-center gap-1.5 px-2.5 py-2 text-[11px] font-semibold">
                  <SlidersHorizontal size={12} aria-hidden="true" />
                  <span className="min-w-0 flex-1 truncate">{nodeTitle}</span>
                  {card.pin === 'A' && <Badge variant="pin-a">A</Badge>}
                  {card.pin === 'B' && <Badge variant="pin-b">B</Badge>}
                  {card.state === 'Bypassed' && <Badge variant="outline">Off</Badge>}
                </div>
                <div
                  className={`flex h-20 items-center justify-center bg-[var(--viewer)] text-[var(--viewer-heading)] ${card.state === 'Bypassed' ? 'bg-[var(--viewer-surface)]' : ''}`}
                >
                  {card.state === 'Error' ? (
                    <AlertCircle size={20} className="text-[#fbbf24]" aria-hidden="true" />
                  ) : (
                    <span className="font-mono text-[10px]">{card.state} stage</span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 font-mono text-[10px] text-[var(--muted-foreground)]">
                  <span className="truncate">{projectDims}</span>
                  <span>GRAY</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
