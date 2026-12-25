# OpenCV WebLab

[![CI and Deploy](https://github.com/nimaebra/opencv-weblab/actions/workflows/ci.yml/badge.svg)](https://github.com/nimaebra/opencv-weblab/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/nimaebra/opencv-weblab?label=Release&color=1d5fd6)](https://github.com/nimaebra/opencv-weblab/releases)
[![Live Demo](https://img.shields.io/badge/Demo-GitHub%20Pages-1d5fd6)](https://nimaebra.github.io/opencv-weblab/)
[![License: Apache-2.0](https://img.shields.io/badge/License-Apache--2.0-blue.svg)](LICENSE)
[![OpenCV](https://img.shields.io/badge/OpenCV-4.13.0%20WASM-16a34a)](https://docs.opencv.org/4.13.0/d5/d10/tutorial_js_root.html)
[![React](https://img.shields.io/badge/React-19-087ea4)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-v4-06b6d4)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/UI-shadcn%2Fui-161b26)](https://ui.shadcn.com)
[![Node.js](https://img.shields.io/badge/Node.js-24-339933)](.nvmrc)

**A visual playground for learning image processing with OpenCV.**  
Connect operations, tune parameters, compare pixels, and export Python — **100% locally** in WebAssembly.

**[Open Live App](https://nimaebra.github.io/opencv-weblab/)** · [Latest Release](https://github.com/nimaebra/opencv-weblab/releases/latest) · [Report a Bug](https://github.com/nimaebra/opencv-weblab/issues/new/choose) · [Deployment Guide](docs/deployment.md)

![OpenCV WebLab v0.3.0 workspace showing Optical Cobalt theme, Gaussian blur inspector, and pipeline graph](docs/images/workspace.png)

---

## Highlights

- **52 OpenCV Tools** — Color, Smoothing, Thresholding, Edges, Morphology, Geometry, Combining, Analysis, and Restoration.
- **19 Guided Experiments** — Optional _Predict → Try → Compare → Reflect_ lessons with 10 built-in offline sample fixtures.
- **100% Local & Private** — Runs in a WebAssembly worker; no accounts, APIs, uploads, or analytics.
- **Live Comparison** — Split/wipe view, stable **A / B** node pins, synchronized pan/zoom, histograms, and pixel inspector.
- **One-Click Exports** — Full-resolution **PNG**, reproducible **Python / OpenCV**, **Pipeline JSON**, and image-inclusive **Portable Backups**.
- **Offline PWA** — Reopens offline after first visit with safe update prompts.
- **Optical Cobalt UI** — Neutral darkroom stage (`#181B20`), reusable `shadcn/ui` + Tailwind CSS v4 components, and WCAG 2.1 AA contrast.

---

## Quick Start

Requires **Node.js 24** and **pnpm 11.28.9** (see `.nvmrc`).

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open [http://localhost:5173](http://localhost:5173). OpenCV `4.13.0` and all sample images are bundled — no CDN required.

---

## Core Features

### Pipeline Graph & Inspector

- **Click** a tool to append after the selected node, **drag** onto the canvas, or **drop onto a connection** to insert.
- Use **`⌘/Ctrl + K`** to quick-add any of the 52 operations, switch examples, or run workspace actions.
- Every node shows live dimensions, color mode, and **`A` / `B`** comparison pin badges.
- The **Inspector** explains inputs, outputs, parameter ranges, and OpenCV docs, with **one-click Copy Python**.

### Explain a Pixel & 3-Value Comparison

- **Explain a pixel** — Inspect the neighborhood, kernel weights, contributions, and clipping for grayscale _Box blur_, _Gaussian blur_, and _Sharpen_ (up to 7×7, `BORDER_REFLECT_101`).
- **Compare three values** — Preview three parameter settings side by side without modifying your graph, then apply one in a single undoable step.

### Object Analysis & Measurements

- **Connected components** & **Contour analysis** with preview tables, bounding-box highlighting, and **Measure full resolution / CSV**.
- **Filter objects by area** and **Apply mask** for complete _segment → filter → measure → isolate_ workflows.
- See the [object-analysis guide](docs/object-analysis.md) for definitions and Python parity details.

### 19 Guided Experiments

<details>
<summary><strong>View all 19 built-in experiments</strong></summary>

| Experiment                  | Focus                                                    |
| --------------------------- | -------------------------------------------------------- |
| Finding a patch in an image | Cropping a template and locating it in a larger image    |
| Contrast close to home      | Local CLAHE vs. global histogram equalization            |
| Bright and dark details     | Top-hat and Black-hat across neighborhood sizes          |
| Straightening a skewed grid | Cropping vs. perspective correction                      |
| Finding image geometry      | Hough lines/circles and Shi–Tomasi corners               |
| Inside an object            | Distance transform and false-color mapping               |
| Finding the edges           | Smoothing and Canny thresholds                           |
| Shapes from light           | Thresholding and closing small gaps                      |
| Two ways to see             | Gaussian vs. median smoothing                            |
| Finding a color             | HSV ranges and color isolation                           |
| Reading the histogram       | Equalization vs. normalization                           |
| What sharpening changes     | Difference image revealing affected pixels               |
| A noisy neighborhood        | Median vs. Gaussian blur on isolated noise               |
| Light is not even           | Global vs. adaptive thresholds under uneven illumination |
| Closing the gaps            | Kernel shape and size on thin splits and holes           |
| A narrow range of light     | Contrast transformations on a controlled ramp            |
| When pixels belong together | 4- vs. 8-connectivity and object counts                  |
| Two meanings of area        | Pixel counts vs. outer contour area and perimeter        |
| Keep the useful objects     | Area filtering followed by masking original pixels       |

Progress saves locally in your browser. See the [learner-session guide](docs/learning-validation.md).

</details>

### Mobile Layout

<details>
<summary><strong>Preview narrow/mobile layout</strong></summary>

<p align="center">
  <img src="docs/images/mobile.png" alt="OpenCV WebLab mobile layout" width="320" />
</p>

</details>

---

## Exports & Storage

All experiments autosave locally in **IndexedDB** (with clear _Saved / Temporary / Failed_ status indicators).

| Format                       | Includes                                               |
| ---------------------------- | ------------------------------------------------------ |
| **Portable backup** (`.zip`) | Full pipeline + original images (schema-v1 compatible) |
| **Pipeline JSON** (`.json`)  | Graph structure & source references                    |
| **Python / OpenCV** (`.py`)  | Standalone script with helpers & color conversions     |
| **PNG** (`.png`)             | Full-resolution output **B**                           |

---

## Keyboard Shortcuts

Press **`?`** inside the app anytime to view the full reference.

| Action                    | Shortcut                                    |
| ------------------------- | ------------------------------------------- |
| Quick-add command palette | `⌘/Ctrl + K`                                |
| Search tool library       | `/`                                         |
| Undo / Redo               | `⌘/Ctrl + Z` / `⌘/Ctrl + Shift + Z`         |
| Duplicate selected nodes  | `⌘/Ctrl + D` (graph focused)                |
| Delete selection          | `Delete` / `Backspace`                      |
| Viewer pan / zoom / fit   | Arrows / `+` `-` / `F` (fit) / `1` (`100%`) |
| Shortcuts cheat sheet     | `?`                                         |
| Close dialog / drawer     | `Esc`                                       |

---

## Development & Testing

```sh
pnpm dev                  # Start dev server (localhost:5173)
pnpm check                # Lint, typecheck, unit/UI tests, production build
pnpm format:check         # Verify Prettier + Tailwind class sorting
pnpm audit                # Check dependency vulnerabilities (0 known)
pnpm test:design          # Run Playwright axe-core WCAG 2.1 AA + visual snapshots
pnpm test:e2e             # Run full Chromium / Firefox / WebKit E2E suite
```

- **Design System Showcase:** Open `/?design-system=1` to inspect tokens, live WCAG contrast ratios, component states, and worst-case data stress tests.
- **Python Parity:** Install `tests/requirements.txt` in a Python venv and run `OPENCV_WEBLAB_PYTHON=/path/to/python pnpm test:parity`.
- **Git Hooks (Husky):** `pre-commit` (`lint-staged`), `commit-msg` (`commitlint`), and `pre-push` (branch check + typecheck + tests).

---

## Self-Hosting

```sh
pnpm build
pnpm start
```

Deploy **`apps/web/dist`** to any static HTTPS host (no backend or secrets needed).  
For subpath hosting:

```sh
OPENCV_WEBLAB_BASE_PATH=/opencv-weblab/ pnpm build
```

See [docs/deployment.md](docs/deployment.md) for GitHub Pages, releases, and rollback details.

---

## Limits & Scope

- **Inputs:** PNG, JPEG, still WebP — max `20 MiB`, `16 MP`, `16,384 px` per edge.
- **Project size:** Max `100` nodes, `250` connections, `20` sources.
- **Memory caps:** `128 MiB` intermediate cache, `256 MiB` working matrices, `60s` watchdog.
- **Browsers:** Current Chromium, Firefox, or Safari with WebAssembly, Workers, `OffscreenCanvas`, and `ImageBitmap`.
- **Out of scope:** Camera/video, accounts, collaboration, and industrial guarantees.

---

## Documentation & License

- [CONTRIBUTING.md](CONTRIBUTING.md) · [DESIGN.md](DESIGN.md) · [ARCHITECTURE.md](ARCHITECTURE.md) · [ROADMAP.md](ROADMAP.md) · [CHANGELOG.md](CHANGELOG.md)
- [docs/object-analysis.md](docs/object-analysis.md) · [docs/learning-validation.md](docs/learning-validation.md) · [docs/validation.md](docs/validation.md) · [docs/deployment.md](docs/deployment.md)
- Licensed under **[Apache-2.0](LICENSE)**. See [NOTICE](NOTICE) for OpenCV, sample, and font attributions.
