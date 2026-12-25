import { existsSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page, type TestInfo } from '@playwright/test';

async function expectNoAxeViolations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
    .analyze();
  expect(
    results.violations,
    results.violations.map((v) => `${v.id}: ${v.help} (${v.nodes.length} nodes)`).join('\n'),
  ).toEqual([]);
}

async function expectVisualSnapshot(page: Page, testInfo: TestInfo, name: string) {
  const shouldCompare =
    existsSync(testInfo.snapshotPath(name)) ||
    testInfo.config.updateSnapshots === 'all' ||
    testInfo.config.updateSnapshots === 'missing';
  if (!shouldCompare) return;
  await expect(page).toHaveScreenshot(name, {
    animations: 'disabled',
    fullPage: false,
    maxDiffPixelRatio: 0.02,
  });
}

test('design system showcase passes WCAG 2.1 AA contrast & worst-case stress toggle', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/?design-system=1');
  await expect(page.getByRole('heading', { name: 'OpenCV WebLab Design System' })).toBeVisible();
  await expectNoAxeViolations(page);
  await expectVisualSnapshot(page, testInfo, 'design-system-desktop.png');

  await page.getByRole('switch', { name: /Demo data|Worst-case data/ }).click();
  await expect(page.getByText('Worst-case data')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await expectNoAxeViolations(page);
});

test('workspace desktop & dialogs pass WCAG 2.1 AA and visual snapshot', async ({
  page,
}, testInfo) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await expect(page.locator('.status-dot.ready')).toBeVisible({ timeout: 30000 });
  await expectNoAxeViolations(page);
  await expectVisualSnapshot(page, testInfo, 'workspace-desktop.png');

  // Command Palette (⌘K / Ctrl+K)
  await page.getByRole('button', { name: 'Open command palette' }).click();
  await expect(page.getByPlaceholder(/Search 52 operations/)).toBeVisible();
  await expect(page.getByRole('dialog')).toHaveCSS('opacity', '1');
  await expectNoAxeViolations(page);
  await page.keyboard.press('Escape');

  // Shortcuts modal
  await page.getByRole('button', { name: 'Keyboard shortcuts' }).click();
  const shortcutsDialog = page.getByRole('dialog', { name: 'Keyboard shortcuts' });
  await expect(shortcutsDialog).toBeVisible();
  await expect(shortcutsDialog).toHaveCSS('opacity', '1');
  await expectNoAxeViolations(page);
  await page.keyboard.press('Escape');

  // Export dialog
  await page.getByRole('button', { name: 'Export', exact: true }).click();
  const exportDialog = page.getByRole('dialog', { name: 'Export experiment' });
  await expect(exportDialog).toBeVisible();
  await expect(exportDialog).toHaveCSS('opacity', '1');
  await expectNoAxeViolations(page);
  await page.keyboard.press('Escape');
});

test('responsive viewports have zero horizontal overflow and mobile passes WCAG 2.1 AA', async ({
  page,
}, testInfo) => {
  for (const width of [320, 375, 768, 1024, 1440, 1600]) {
    await page.setViewportSize({ width, height: 812 });
    await page.goto('/');
    await expect(page.locator('.app-header')).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
      `Horizontal overflow detected at ${width}px`,
    ).toBe(true);
  }

  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.status-dot.ready')).toBeVisible({ timeout: 30000 });
  await expectNoAxeViolations(page);
  await expectVisualSnapshot(page, testInfo, 'workspace-mobile.png');
});
