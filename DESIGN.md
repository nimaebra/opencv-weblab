---
name: OpenCV WebLab
description: A calm optical-lab contact-sheet workbench for learning image processing.
colors:
  accent: '#1d5fd6'
  accent-hover: '#164bb0'
  subtle: '#ebf2fe'
  focus: '#2563eb'
  danger: '#c83232'
  app-background: '#f6f7f9'
  surface: '#fbfdff'
  paper: '#ffffff'
  text: '#161b26'
  muted: '#525e73'
  line: '#e2e6ed'
  control-border: '#7c8b9e'
  control-hover: '#eef2f7'
  danger-surface: '#fdf2f2'
  panel-scrim: 'rgba(15, 23, 42, 0.45)'
  canvas: '#f0f2f6'
  viewer: '#181b20'
  viewer-heading: '#cbd5e1'
  viewer-measurement: '#94a3b8'
  node-border: '#cbd5e1'
  node-selected: '#1d5fd6'
  graph-connection: '#8b9bb0'
  channel-r: '#dc2626'
  channel-g: '#16a34a'
  channel-b: '#2563eb'
  color-surface: '#ebf2fe'
  color-text: '#1d4ed8'
  smoothing-surface: '#e8f1f8'
  smoothing-text: '#0369a1'
  thresholding-surface: '#fef3c7'
  thresholding-text: '#92400e'
  edges-surface: '#f3e8ff'
  edges-text: '#6b21a8'
  morphology-surface: '#ffedd5'
  morphology-text: '#9a3412'
  geometry-surface: '#ccfbf1'
  geometry-text: '#0f766e'
  combining-surface: '#fce7f3'
  combining-text: '#9d174d'
  analysis-surface: '#e0e7ff'
  analysis-text: '#3730a3'
  restoration-surface: '#ffe4e6'
  restoration-text: '#9f1239'
typography:
  brand:
    fontFamily: 'DM Sans Variable, DM Sans, sans-serif'
    fontSize: '25px'
    fontWeight: 600
    letterSpacing: '-1px'
  headline:
    fontFamily: 'DM Sans Variable, DM Sans, sans-serif'
    fontSize: '22px'
    fontWeight: 550
    letterSpacing: '-0.5px'
  title:
    fontFamily: 'DM Sans Variable, DM Sans, sans-serif'
    fontSize: '19px'
    fontWeight: 550
    letterSpacing: '-0.4px'
  panel-title:
    fontFamily: 'DM Sans Variable, DM Sans, sans-serif'
    fontSize: '13px'
    fontWeight: 650
  body:
    fontFamily: 'DM Sans Variable, DM Sans, sans-serif'
    fontSize: '13px'
  explanation:
    fontFamily: 'DM Sans Variable, DM Sans, sans-serif'
    fontSize: '12px'
    lineHeight: 1.75
  label:
    fontFamily: 'DM Sans Variable, DM Sans, sans-serif'
    fontSize: '12px'
    fontWeight: 550
  measurement:
    fontFamily: 'IBM Plex Mono, monospace'
    fontSize: '11px'
    lineHeight: 1.55
  code:
    fontFamily: 'IBM Plex Mono, monospace'
    fontSize: '11px'
rounded:
  compact: '3px'
  field: '4px'
  list-item: '5px'
  control: '6px'
  node: '7px'
  surface: '8px'
  modal: '14px'
spacing:
  '4': '4px'
  '6': '6px'
  '8': '8px'
  '10': '10px'
  '12': '12px'
  '16': '16px'
  '20': '20px'
  '24': '24px'
components:
  button-primary:
    backgroundColor: '{colors.accent}'
    textColor: '{colors.paper}'
    typography: '{typography.label}'
    rounded: '{rounded.control}'
    padding: '6px 10px'
  button-primary-hover:
    backgroundColor: '{colors.accent-hover}'
  button-ghost:
    backgroundColor: 'transparent'
    textColor: '{colors.text}'
    typography: '{typography.label}'
    rounded: '{rounded.control}'
    padding: '6px 10px'
  button-danger:
    backgroundColor: 'transparent'
    textColor: '{colors.danger}'
    typography: '{typography.label}'
    rounded: '{rounded.control}'
    padding: '6px 10px'
  search-field:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.text}'
    rounded: '{rounded.control}'
    padding: '0 9px'
    height: '34px'
  panel-navigation:
    backgroundColor: '{colors.surface}'
    height: '40px'
    padding: '3px 16px'
  category-chip:
    backgroundColor: '{colors.smoothing-surface}'
    textColor: '{colors.smoothing-text}'
    rounded: '{rounded.compact}'
    padding: '3px 6px'
  operation-node:
    backgroundColor: '{colors.paper}'
    rounded: '{rounded.node}'
    width: '180px'
  numeric-field:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.text}'
    rounded: '{rounded.field}'
    padding: '5px 3px'
    width: '59px'
  preview-frame:
    backgroundColor: '{colors.viewer}'
    rounded: '{rounded.surface}'
  dialog:
    backgroundColor: '{colors.surface}'
    rounded: '{rounded.modal}'
    padding: '26px'
    width: 'min(660px, 94vw)'
---

# Design System: OpenCV WebLab

## Overview

**Creative North Star: "The Optical-Lab Contact-Sheet Workbench"**

OpenCV WebLab uses pure neutral optical-paper chrome, OpenCV Cobalt Blue controls (`#1D5FD6`), and neutral darkroom image stages (`#181B20`) so pixel changes, hue shifts, and white-balance adjustments are evaluated without color cast. The interface feels like a crisp teaching lab: precise controls and measured outputs sit beside plain explanations, with OpenCV RGB channel colors (`#DC2626` / `#16A34A` / `#2563EB`) reserved for histograms, pixel readouts, and brand accents.

Components are built as reusable **shadcn/ui + Tailwind CSS v4** primitives in `@opencv-weblab/ui`, backed by semantic tokens in `packages/ui/src/styles/tokens.css` and tested via the interactive showcase at `/?design-system=1`, `tests/design-tokens.test.ts`, `tests/ui-components.test.tsx`, and `tests/e2e/design.spec.ts`.

The implemented world is dense, with quiet separators and small changes in surface tone. Images carry the visual weight. Interface typography remains restrained; code and measurements have a distinct monospaced voice. Motion is limited to short control feedback.

This system is extracted from the shipped code and desktop/mobile review captures. The approved direction preserves the original workbench layout and visual identity. The preview-first topology is a confirmed product constraint in `PRODUCT.md`.

**Key Characteristics:**

- Warm paper surfaces around dark image stages.
- Botanical green actions with small semantic category tints.
- Compact sans-serif controls and monospaced code and measurements.
- Comparison above the graph, with tools and explanations close at hand.
- Responsive panel navigation and visible keyboard focus.

## Colors

The palette is pale, warm, and low in saturation around the content; the primary action and selected graph state use botanical greens.

### Primary

- **Botanical Green** (`accent`): primary actions, the brand mark, saving feedback, and checkbox, switch, and caret accents. `accent-hover` deepens the same action on hover.
- **Leaf Wash** (`subtle`): the image-source action and supporting green surfaces.
- **Focus Green** (`focus`): the shared visible keyboard outline.

### Secondary

Category colors encode operation families in small chips and numbered library markers. They are supporting semantic colors, not competing primary actions: **Slate Blue** for smoothing, **Oat Gold** for thresholding, **Dusty Violet** for edges, **Clay** for morphology, **Eucalyptus** for geometry, and **Mauve** for combining. Each has a paired surface and text token; color operations retain the native green treatment.

**Brick Red** (`danger`) identifies the danger button variant. Runtime errors and requirements also use warm ochre surfaces, paired with written recovery or requirement text.

### Neutral

- **Warm Ground** (`app-background`): the application backdrop.
- **Paper Surface** (`surface`): headers, side panels, and dialogs.
- **White Paper** (`paper`): fields, graph nodes, and selected comparison controls.
- **Ink** (`text`) and **Muted Olive** (`muted`): primary and secondary interface text.
- **Paper Seam** (`line`): panel boundaries and internal separators.
- **Workbench Ground** (`canvas`): the central workspace.
- **Charcoal Stage** (`viewer`): image frames and the visual reference for graph thumbnails. `viewer-heading` and `viewer-measurement` keep their text visible on the dark stage.
- **Node Seam** (`node-border`), **Selected Leaf** (`node-selected`), and **Connection Sage** (`graph-connection`): graph structure and selection.

### Named Rules

**The Image Stage Rule.** Keep image content on dark stages and editing chrome on paper surfaces so outputs remain easy to compare.

**The Action and Category Rule.** Green carries the main action; category tints stay with the operation family they identify. Pair status and category color with words or an explicit state.

## Typography

**Interface Font:** DM Sans Variable, with DM Sans and sans-serif fallbacks, self-hosted through Fontsource.
**Code and Measurement Font:** IBM Plex Mono, with a monospace fallback, self-hosted at regular weight.

**Character:** DM Sans supplies a compact, approachable interface with modest weight changes. IBM Plex Mono separates functions, dimensions, timing, and zoom from instructional prose; data numerals are tabular.

### Hierarchy

- **Brand:** the lowercase wordmark; it is the largest persistent interface text. Narrow screens reduce its size to (21px).
- **Headline:** dialog titles. On narrow screens they reduce to (19px).
- **Title:** the selected operation name. Its category sits beside it in the same wrapping row.
- **Panel title:** tools, inspector, and preview headings; compact preview and graph contexts use smaller local variants.
- **Body:** the root interface size.
- **Explanation:** parameter descriptions, explanations, and instructional empty-state copy. Preserve this readable role when adding controls.
- **Label:** buttons and parameter labels, with medium weight rather than all-capital emphasis.
- **Measurement:** preview dimensions and timings. Graph metadata uses its own (1.4) line height and compensates for graph zoom.
- **Code:** the selected OpenCV function. Numeric fields use a smaller local monospaced size (10px).

### Named Rules

**The Measurement Voice Rule.** Use the monospaced family for code, numeric values, dimensions, timings, and zoom. Keep explanations and action labels in the interface family.

**The Readable Instruction Rule.** Parameter help and teaching text use the explanation role. Graph titles compensate for zoom; metadata disappears below a graph zoom of (0.6) instead of shrinking into unreadable marks.

## Layout

The desktop editor uses a five-column grid: tool library (224px), resize seam (4px), a flexible central workbench, resize seam (4px), and inspector (284px). The center stacks comparison over graph; the preview starts at `clamp(300px, 47vh, 510px)`. Desktop workspace height is `calc(100dvh - 150px)` with a minimum of (500px). Side panels scroll independently.

The application header is (64px), the experiment strip (56px), and the status bar (30px). Major padding follows the recorded spacing scale; control groups use the smaller steps, panel sections use the larger ones. Preview frames share two equal columns with a (12px) gap. Inspector section boundaries use rules and vertical separation instead of nested containers.

At widths of at least (1600px), side panels widen to (248px) and (310px). At widths of at most (1150px), they tighten to (195px) and (252px), with secondary hints and some header detail hidden.

At widths of at most (950px), Tools / Workspace / Inspector navigation replaces the persistent sidebars. Tools opens a left overlay up to (320px); Inspector opens a right overlay up to (340px). The graph retains compact Undo / Redo controls. Preview height becomes (43vh), and workspace minimum height becomes (550px).

At widths of at most (600px), the header becomes (58px), the experiment strip (48px), and panel navigation (39px). The preview uses (340px) height and a (7px) frame gap; captions stack vertically. The workspace minimum height is (560px). Project and project actions use icons with explicit accessible labels, while Export and panel navigation retain visible words. Dialog padding becomes (20px), and dialog footers stack.

**The Preview-First Rule.** In the editor, comparison remains above the graph. Narrow layouts expose the supporting panels through named navigation without moving them into the image stage.

## Elevation & Depth

Most chrome is flat, separated by surface tone and thin seams. Small soft shadows support graph nodes and the selected comparison segment; larger offset shadows identify temporary drawers, toasts, and dialogs. The graph's dotted background belongs to the editable canvas.

### Shadow Vocabulary

- **Graph node:** `0 3px 8px #293d2510`; selected nodes use `0 3px 12px #38532d20` with a stronger border.
- **Selected comparison segment:** `0 1px 3px #26312515`.
- **Range thumb:** `0 1px 3px #29402330`.
- **Panel drawer:** `6px 0 24px #293a2820` from the left, reversed horizontally for the inspector.
- **Toast:** `0 6px 24px #18271626`.
- **Dialog:** `0 20px 70px #172b2130` over a translucent botanical overlay.

**The Temporary Layer Rule.** Keep persistent panel chrome flat. Reserve broad shadows for temporary foreground surfaces; graph nodes and compact controls use only their small local depth treatments.

## Shapes

The form language is softly squared. Use the control radius for buttons and search, the field radius for numeric inputs, the node radius for operation cards, and the surface radius for image frames. Dialogs carry the larger modal radius. Small category chips use the compact radius; they remain short rectangles.

Thin, solid seams organize paper surfaces. The image-source action uses a dashed border to distinguish adding content. Circular geometry is functional: status dots, graph ports, and slider thumbs. Images clip cleanly inside their stages; the comparison wipe uses a straight vertical divider.

## Components

### Buttons

Compact and direct. The primary variant uses Botanical Green and White Paper; ghost controls sit transparently in the surrounding chrome, with a pale green hover surface. Danger uses Brick Red text. The shared control has a minimum height of (32px), icon gap of (7px), and the recorded label typography.

Primary hover deepens the green. Button color/background feedback lasts (150ms) with `ease`. Keyboard focus uses a (2px) outline offset by (3px). Disabled buttons use (0.45) opacity and a blocked cursor. The base danger variant has no separate hover fill. Reduced-motion preferences remove transitions.

### Chips

Small category rectangles identify operation families through paired text and surface colors. In the inspector, the category sits beside the operation title and may wrap with it. The library uses matching category tints in numbered markers. Chips are informational, not selectable filters.

### Cards / Containers

Paper panels are flat structural regions. The signature operation card is a fixed-width graph node with a compact title row, dark thumbnail stage, and monospaced output metadata. A stronger leaf border and a small local shadow identify selection. Bypassed nodes dim to (0.65) opacity; errors add an alert icon and warm border. Actual image content remains visible inside the thumbnail.

### Inputs / Fields

Fields use white paper, thin sage borders, and softly squared corners. Search combines an SVG magnifier, editable text, and a small shortcut keycap in one row. Numeric parameters pair a labeled numeric field with a green range track and circular thumb.

Select menus open next to the trigger and flip when space is tight. Options use a leaf-wash highlight and a checkmark for the current value. Keyboard interaction includes arrow navigation, typeahead, and Escape to return to the trigger. Checkboxes show a checkmark and switches use thumb position to communicate state. Pointer-opened menus and toggle indicators use short CSS motion that respects reduced-motion preferences.

Use `Select`, `Checkbox`, `Switch`, `TextInput`, `TextArea`, and `Range` from `@opencv-weblab/ui`. Shared CSS properties such as `--control-height`, `--control-radius`, `--control-bg`, and `--control-selected` control their appearance. Use `className` for local sizing and `menuClassName` to customize a select's portaled menu. Connect field labels and help with native labels and `aria-describedby`.

### Navigation

Desktop navigation lives in the header and permanent side panels. Narrow-screen panel navigation uses three text buttons; the selected panel has a pale green fill and darker green text. It exposes the selected state through `aria-pressed`. Header actions may collapse to icons, retaining accessible names such as Projects and Export.

### Image Comparison

Two dark frames provide a shared reference system, each with an A/B slot, node name, image, and readable measurement caption. Panning and zoom stay synchronized. A compact segmented control switches between split and wipe; wipe requires matching dimensions. The wipe overlays frames behind a straight movable divider. Quality text explains the relationship between preview and full-resolution export.

### Dialogs and Feedback

Dialogs use a paper surface, the larger modal radius, centered constrained width, and a dark translucent overlay. Their title and description precede controls; a drawn close icon stays visible. Local project actions and portable backup controls retain visible labels within the dialog. Toasts sit above the status bar as compact dark notices with an optional action.

## Do's and Don'ts

### Do:

- **Do** preserve the dark-stage and paper-chrome relationship when adding image tools.
- **Do** keep readable help beside parameter controls and use the recorded explanation role.
- **Do** use category colors consistently in library markers and the category beside the operation title.
- **Do** preserve named panel navigation, explicit input labels, and visible keyboard focus at narrow widths.
- **Do** show measurements and code in IBM Plex Mono with tabular numeric treatment.
- **Do** use Lucide or authored SVG for icons, matching the incumbent thin-stroke icon language.

### Don't:

- **Don't** introduce a decorative hero or brand animation into the operating workspace.
- **Don't** use category tints as competing primary action colors.
- **Don't** shrink teaching copy or graph measurements to imitate density.
- **Don't** rely on color alone for category, runtime, error, or selection meaning.
- **Don't** place a category eyebrow above the selected operation title; keep the implemented adjacent label.
- **Don't** turn the paper panels into stacks of decorative cards or apply modal shadows to persistent chrome.

## Local learning lab additions

The viewer now separates Fit and 100%, offers output-B inspection and a compact optional histogram, and uses an image-transparency checkerboard only on image stages. A/B pins can remain stable while selecting graph nodes. The existing dark stages, paper chrome, typography and category colors are retained. Learning objectives sit in a compact disclosure below the example selector.

Connection editing and selection actions remain adjacent to the graph. Local project dialogs contain search, rename, duplicate and inline deletion confirmation. A persistent warm notice names storage failure and offers a portable backup; updates wait for a save or backup before reload.

## Interaction and accessibility refinements

Keep desktop controls compact. At widths up to 950px, use 44px minimum button and disclosure targets, 14px instructional text, and 16px text and numeric inputs. Coarse-pointer desktop controls also use 44px targets. Form boundaries use `control-border`; quiet separators keep `line`. Focus uses the existing green token, including disclosure summaries and compound search fields.

Narrow-screen supporting panels have explicit close actions and a dismissible scrim. Opening a panel moves focus into it; covered workbench controls are inert until it closes. Escape also works inside fields, and closing restores the panel trigger. The expanded image viewer contains keyboard focus and returns it to its expand action. A skip link precedes the header controls.

On phones, allow the document to scroll while keeping a definite workspace height of at least 820px so the graph retains its rendering area. The image preview starts at 460px, with at least 430px of space for controls, frames and captions. Parameter comparisons remain scrollable within the workbench.

Resize handles move in 10px arrow-key steps, 40px with Shift, and expose their measured size; Home and End reach the limits. Parameter fields and sliders reference the same help, including their valid range. Automatic numeric corrections are announced locally. Tool search trims spaces, reveals matching groups and provides a clear action and result count. Editable project names permit an empty draft and apply the fallback only on blur.
