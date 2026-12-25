import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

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

function contrastRatio(a: string, b: string): number {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function parseTokens(css: string): Map<string, string> {
  const tokens = new Map<string, string>();
  const rootMatch = css.match(/:root\s*\{([\s\S]*?)\}/);
  if (!rootMatch) return tokens;
  for (const match of rootMatch[1]!.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
    tokens.set(match[1]!, match[2]!.trim());
  }
  return tokens;
}

function walkFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const info = statSync(full);
    if (info.isDirectory()) results.push(...walkFiles(full));
    else if (/\.(ts|tsx|css|html|svg)$/.test(entry)) results.push(full);
  }
  return results;
}

describe('Design tokens (Option A: Optical Cobalt & Neutral Lab)', () => {
  const tokensCss = readFileSync('packages/ui/src/styles/tokens.css', 'utf8');
  const tokens = parseTokens(tokensCss);

  it('defines all required semantic and OpenCV RGB tokens', () => {
    const required = [
      '--background',
      '--foreground',
      '--primary',
      '--primary-foreground',
      '--accent-hover',
      '--surface',
      '--paper',
      '--muted-foreground',
      '--border',
      '--input',
      '--ring',
      '--destructive',
      '--viewer',
      '--viewer-heading',
      '--viewer-measurement',
      '--channel-r',
      '--channel-g',
      '--channel-b',
      '--cat-color-bg',
      '--cat-color-fg',
      '--cat-smoothing-bg',
      '--cat-smoothing-fg',
      '--cat-thresholding-bg',
      '--cat-thresholding-fg',
      '--cat-edges-bg',
      '--cat-edges-fg',
      '--cat-morphology-bg',
      '--cat-morphology-fg',
      '--cat-geometry-bg',
      '--cat-geometry-fg',
      '--cat-combining-bg',
      '--cat-combining-fg',
      '--cat-analysis-bg',
      '--cat-analysis-fg',
      '--cat-restoration-bg',
      '--cat-restoration-fg',
    ];
    for (const key of required) {
      expect(tokens.has(key), `Missing CSS token ${key}`).toBe(true);
    }
  });

  it('passes WCAG 2.1 AA contrast ratios (>= 4.5:1 text, >= 3.0:1 control borders)', () => {
    const textPairs: [string, string][] = [
      ['--foreground', '--background'],
      ['--foreground', '--surface'],
      ['--muted-foreground', '--surface'],
      ['--muted-foreground', '--background'],
      ['--primary-foreground', '--primary'],
      ['--primary-foreground', '--accent-hover'],
      ['--accent-foreground', '--subtle'],
      ['--danger', '--danger-surface'],
      ['--warning', '--warning-surface'],
      ['--viewer-heading', '--viewer'],
      ['--viewer-measurement', '--viewer'],
      ['--cat-color-fg', '--cat-color-bg'],
      ['--cat-smoothing-fg', '--cat-smoothing-bg'],
      ['--cat-thresholding-fg', '--cat-thresholding-bg'],
      ['--cat-edges-fg', '--cat-edges-bg'],
      ['--cat-morphology-fg', '--cat-morphology-bg'],
      ['--cat-geometry-fg', '--cat-geometry-bg'],
      ['--cat-combining-fg', '--cat-combining-bg'],
      ['--cat-analysis-fg', '--cat-analysis-bg'],
      ['--cat-restoration-fg', '--cat-restoration-bg'],
    ];
    for (const [fgKey, bgKey] of textPairs) {
      const fg = tokens.get(fgKey)!;
      const bg = tokens.get(bgKey)!;
      const ratio = contrastRatio(fg, bg);
      expect(
        ratio,
        `Contrast ${fgKey} (${fg}) on ${bgKey} (${bg}) is ${ratio.toFixed(2)}:1 (< 4.5:1)`,
      ).toBeGreaterThanOrEqual(4.5);
    }

    const borderRatio = contrastRatio(tokens.get('--input')!, tokens.get('--paper')!);
    expect(
      borderRatio,
      `Control border contrast is ${borderRatio.toFixed(2)}:1`,
    ).toBeGreaterThanOrEqual(3.0);
  });

  it('contains no legacy botanical green hex values in source files', () => {
    const legacy = /#(3f694c|31573d|f4f5f1|f9faf6|28382d|5e6c57|edf1e9|242a26|90a39a|6a8c59)\b/i;
    const files = [...walkFiles('apps/web/src'), ...walkFiles('packages/ui/src')];
    for (const file of files) {
      const content = readFileSync(file, 'utf8');
      expect(legacy.test(content), `Found legacy botanical hex color in ${file}`).toBe(false);
    }
  });
});
