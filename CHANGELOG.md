# Changelog

## 0.3.0 — 2026-12-25

### Dependencies & Security

- Upgrade dependencies across the monorepo (React 19.3, Vite 7.3.8, Vitest 5.1.2, Tailwind CSS 4.3.5, Playwright 1.66.1, Turbo 2.11, Zod 4.6, Zustand 5.1, Prettier 3.10, `typescript-eslint` 8.77, esbuild 0.28, Radix primitives) and apply scoped `pnpm` overrides to resolve all 15 audit advisories (0 known vulnerabilities).
- Add `pnpm audit --audit-level=moderate` script and weekly grouped npm/pnpm updates in Dependabot.

### Developer Experience & CI

- Enable `eslint-plugin-react-hooks`, `eslint-plugin-jsx-a11y`, `eslint-config-prettier`, and `@typescript-eslint/consistent-type-imports`, and add `prettier-plugin-tailwindcss` plus `.editorconfig`.
- Add Husky (`pre-commit`, `commit-msg`, `pre-push`), `lint-staged`, `commitlint` (Conventional Commits), and branch-name validation (`scripts/check-branch-name.mjs`).
- Add `pnpm audit --audit-level=high` and pull-request `commitlint` verification to CI, and document the workflow in `CONTRIBUTING.md`.

### Design System, Palette & UX

- Introduce the **Optical Cobalt & Neutral Lab** palette (`#1D5FD6` primary, neutral optical surfaces `#F6F7F9`/`#FBFDFF`/`#FFFFFF`, neutral darkroom stage `#181B20`, OpenCV RGB channel colors, and 9 WCAG AA operation category families including `Restoration`).
- Convert `@opencv-weblab/ui` into a reusable shadcn/ui + Tailwind CSS v4 component library (19 components, semantic tokens in `packages/ui/src/styles/tokens.css`, `cn()` utility, `components.json`) and split the monolithic stylesheet into modular files (`base`, `workbench`, `preview`, `graph`, `responsive`).
- Add a global `⌘K` / `Ctrl+K` quick-add Command Palette, a `?` Keyboard Shortcuts reference modal, streamlined header chrome with Undo/Redo tooltips, `A`/`B` pin badges and active Cobalt edges on graph nodes, one-click category filter chips in Tools, and `Badge`/`Alert`/Copy Python controls in Inspector.
- Update the app icon, PWA theme colors, and `DESIGN.md` to match the new design system.

### Design Testing & Accessibility

- Add an interactive lazy-loaded Design System showcase at `/?design-system=1` with live WCAG contrast badges and a Demo / Worst-case data toggle.
- Add `tests/e2e/design.spec.ts` (`@axe-core/playwright` WCAG 2.1 AA audits across desktop, mobile, dialogs, and showcase, responsive overflow checks across `320px–1600px`, and visual regression snapshots), `tests/design-tokens.test.ts`, and `tests/ui-components.test.tsx`.
- Fix ARIA issues caught by `axe-core` (`role="img"` on ReactFlow handles, `role="presentation"` on command separators, and accessible contrast on bypassed node showcase cards).

### Previous Unreleased Improvements Included in 0.3.0

- Refine workspace controls and transitions, with reduced-motion support and visible graph node borders in forced colors.
- Clarify preview and comparison feedback, including when a pinned node needs its source reconnected after a PNG export fails.
- Add Template matching, Inpaint, Flood selection, Pad image and Fourier spectrum, bringing the catalog to 52 tools.
- Add a guided template matching experiment, bringing the example library to 19.
- Add CLAHE, Crop / ROI, Perspective correction, Hough lines and circles, Top-hat, Black-hat, Shi–Tomasi corners, Distance transform and Color map.
- Add matching Python exports, geometry dimension checks, bounded worker allocations and deterministic annotated detector outputs.
- Add five guided experiments and three synthetic fixtures available offline (ten fixtures total).
- Name the app OpenCV WebLab across the interface, PWA, exports, packages and documentation.
- Publish to GitHub Pages after validation on pushes to `main` and published releases.
- Run CI in Chromium, Firefox and WebKit, and attach static-site downloads to releases.
- Preserve existing local experiments and accept the previous portable-backup format.

## 0.2.0 — 2026-10-28

- Adopt Apache-2.0 and document the educational purpose and contribution workflow.
- Replace optional accounts and cloud services with a static client-only application.
- Preserve existing local projects while removing obsolete cloud settings.
- Add searchable local projects, immutable image replacement and portable backups.
- Add offline caching and a save-before-update flow.
- Improve viewer zoom, comparison pins, pixel inspection and histograms.
- Add atomic graph insertion, selection actions, connection controls and automatic layout.
- Add channel extraction, HSV masks, equalization, normalization, sharpening, morphological gradient, absolute difference and XOR.
- Expand the example library to six guided experiments and retain Python/JSON/PNG exports.
