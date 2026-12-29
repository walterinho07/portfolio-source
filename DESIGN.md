# DESIGN.md -- Walter Fida Portfolio & `/admin` Workspace

> **Binding Stack:** React 19, TypeScript 5.8, TanStack Start (SSR), TanStack Router, TanStack Query, Vite 7, Tailwind CSS v4 (`@tailwindcss/vite`), Radix UI (`dialog`, `slot`), shadcn/ui (`cva`, `clsx`, `tailwind-merge`), Lucide React, Sonner, Three.js (Hero desktop only).
> **Constraint:** Do not install additional UI, icon, CSS, or animation/3D libraries (no Framer Motion, GSAP, or extra icon packs) without explicit approval.

---

## 1. Visual Theme & Atmosphere

Walter Fida's platform embodies **Graphite & Warm Brass** (derived from `Modern Minimalist` + calibrated warm accent from `Golden Hour` in `04-theme-factory`) — a dark-mode-native architectural blueprint interface where every pixel serves clarity, speed, and structural precision. Unlike generic AI dark-cyan templates, warm graphite surfaces (`#0A0A0B` -> `#131315` -> `#1C1C20`) paired with paper-white typography (`#F4F3EE`) and a single restrained **Warm Brass (`#E5A93B`)** signature accent communicate senior craftsmanship and quiet authority.

The system serves **two distinct user contexts** using the same token foundation and component primitives:
- **Public Portfolio (recruiter / client in micro-pauses):** Scannable, clear, and trustworthy, layered over a pure-CSS multi-layer technical background (slate/anthracite gradient `#0B1220` -> `#0D111A` -> `#0A0B0F`, visible `56px`/`28px` blueprint grid + dot pattern, slow transform-drifting cyan/brass/slate radial meshes, subtle SVG noise) and a single lazy-loaded Three.js hero centerpiece on desktop.
- **`/admin` Workspace (daily power user):** Ultra-fast, flat, keyboard-first, and operational — solid `#0A0A0B` canvas, zero WebGL, zero ambient meshes, zero entrance animations, prioritizing tables, filters, drafts, and safe destructive confirmations.

**Key Characteristics:**
- Multi-layer atmospheric technical background on public portfolio (`#0B1220` / `#0D111A` / `#0A0B0F` + blueprint grid + slow CSS-drifting meshes + micro-grain); flat `#0A0A0B` in `/admin`
- Crisp `1px solid` warm paper-white alpha borders (`rgba(244, 243, 238, 0.08)` -> `0.19` on hover/focus)
- Strict **2-font maximum** typography system: **`Bricolage Grotesque`** (Display — large headlines only) + **`Instrument Sans`** (single unified typeface for all body copy, subtitles, UI, badges, forms, and metadata) — zero third font, zero numbered `01 / 02` lists, `<= 65ch` prose measure
- Strict 60-30-10 color discipline: 60% graphite surfaces, 30% warm paper/stone typography, 10% **Warm Brass (`#E5A93B`)** focal accent only
- Gestalt-locked semantic colors: green (`#22C55E`) strictly for positive live states (*Disponibile*, *Completato*, *Copiato*), slate-blue (`#60A5FA`) for *In sviluppo*, red (`#EF4444`) for errors/destructive actions — never used decoratively on categories
- Strict Performance Budget: single lazy-loaded WebGL canvas (`Interactive3DHeroCore`) on desktop Hero (`>= 1024px`) only; static fallback on mobile and `prefers-reduced-motion`; zero WebGL and zero `backdrop-blur` on cards or `/admin`

---

## 2. Color Palette & Roles

All colors are mapped to Tailwind v4 `@theme inline` tokens in `src/styles.css` (stored in `oklch` equivalents with unified warm hue) and pass **WCAG AA/AAA** contrast requirements (`>= 4.5:1` for body text, `>= 3:1` for large text and UI controls).

### Primary
- **Paper White Primary** (`#F4F3EE`): `--color-primary` -- Primary CTA button background and high-emphasis solid actions (paired with `#0A0A0B` foreground; contrast `17.5:1`)
- **Primary Foreground** (`#0A0A0B`): `--color-primary-foreground` -- Text and icons inside primary CTA buttons
- **Secondary Surface** (`#1C1C20`): `--color-secondary` -- Secondary button fills, active tab pills, and subtle interactive backgrounds

### Accent
- **Warm Brass** (`#E5A93B`): `--color-accent` -- Section indices (`01 //`), focus rings, active tab counters, hover rails, and 3D Core accent (used sparingly; contrast `9.2:1` on `#0A0A0B`)
- **Warm Brass Hover** (`#F0C36A`): `--color-accent-hover` -- Hover state for inline accent links and highlighted controls (contrast `11.7:1` on `#0A0A0B`)

### Interactive
- **Link Default** (`#E5A93B`): `--color-link` -- Inline text links and active highlights
- **Link Hover** (`#F0C36A`): `--color-link-hover` -- Link hover state (paired with underline)
- **Focus Ring** (`#E5A93B`): `--color-ring` -- Universal `2px` keyboard `focus-visible` indicator across public site and `/admin`

### Semantic Status (Gestalt-locked: always paired with Lucide icon + text label, never decorative)
- **Success** (`#22C55E`): `--color-success` -- Completed projects, active availability, clipboard confirmations (contrast `8.5:1` on `#131315`)
- **In Progress / Info** (`#60A5FA`): `--color-info` -- Projects in development, informational badges (distinct from Warm Brass accent; contrast `7.4:1` on `#131315`)
- **Warning** (`#FB923C`): `--color-warning` -- Upcoming renewals and cautionary notices in `/admin` (contrast `8.2:1` on `#131315`)
- **Destructive / Error** (`#EF4444`): `--color-destructive` -- Validation errors, irreversible delete actions in `/admin` (contrast `4.7:1` on `#131315`)

### Neutral Scale (Unified Warm Graphite Undertone)
- **Graphite 950 / Canvas** (`#0A0A0B`): `--color-background` -- Primary page background (never pure `#000000`)
- **Graphite 900 / Surface** (`#131315`): `--color-card` -- Elevated sections, panels, modals, drawers, and form areas
- **Graphite 850 / Surface Hover** (`#1C1C20`): `--color-surface-hover` -- Hovered rows/tiles, active tabs, secondary buttons, and table row hover
- **Graphite 700 / Structural Index** (`#4A4844`): `--color-index-ghost` -- Oversized monospace indices (`01`–`04`); passes WCAG 3:1 large graphic contrast (`3.1:1` on `#0A0A0B`)
- **Stone 500 / Subtle Text** (`#73706B`): `--color-neutral-500` -- Placeholders, timestamps, disabled labels (`4.55:1` on `#0A0A0B`)
- **Stone 400 / Muted Text** (`#A3A09A`): `--color-muted-foreground` -- Secondary body copy, descriptions, metadata (`7.4:1` on `#0A0A0B`)
- **Paper 100 / Primary Text** (`#F4F3EE`): `--color-foreground` -- Headings, primary body copy, active navigation links (`17.5:1` on `#0A0A0B`)

### Surface & Borders
- **Surface Primary** (`#0A0A0B`): `--background` -- Main canvas background
- **Surface Elevated** (`#131315`): `--card` / `--popover` -- Panels, dialogs, dropdowns
- **Surface Interactive** (`#1C1C20`): `--surface-hover` -- Hovered interactive rows, active tabs
- **Border Default** (`rgba(244, 243, 238, 0.08)`): `--border` -- Standard `1px solid` structural border on blueprint grid, inputs, and section dividers
- **Border Hover / Focus** (`rgba(244, 243, 238, 0.19)`): `--border-hover` -- Emphasized `1px solid` border on hover or active state
- **Overlay Backdrop** (`rgba(0, 0, 0, 0.80)`): `--overlay-backdrop` -- Radix Dialog backdrop for focus isolation

### Shadow Colors
- **Shadow SM** (`rgba(0, 0, 0, 0.25)`): `--shadow-color-sm` -- Minimal separation for floating controls
- **Shadow MD** (`rgba(0, 0, 0, 0.45)`): `--shadow-color-md` -- Dropdowns, popovers, and sticky bars
- **Shadow LG** (`rgba(0, 0, 0, 0.70)`): `--shadow-color-lg` -- Dialogs, modals, and Sonner toast notifications

---

## 3. Typography Rules

> **Hard Rule: Maximum 2 fonts across the entire site.** Never load or apply a third font family (no extra editorial serif, no separate monospace webfont).

**Font 1 — Display (Large Headlines Only):** `Bricolage Grotesque`, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif (`--font-display`)
**Font 2 — Primary (Everything Else — Body, Subtitles, UI, Badges & Metadata):** `Instrument Sans`, -apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif (`--font-sans`)

**OpenType Features:**
- Both families (`Bricolage Grotesque` & `Instrument Sans`): `font-feature-settings: 'liga' 1, 'calt' 1;`
- Numeric metadata, counters, and `/admin` tables use `Instrument Sans` with tabular numerals (`font-variant-numeric: tabular-nums; font-feature-settings: 'tnum' 1;`) instead of introducing a third monospace font.

**Typography Guardrails:**
- **Strict 2-font discipline:**
  1. `Bricolage Grotesque` (`--font-display`, weights `500/600/700`) is reserved exclusively for large display headlines (`h1`, section `h2`, primary project/pillar `h3` titles, modal titles).
  2. `Instrument Sans` (`--font-sans`, weights `400/500/600`, plus italic `400`) handles every other text role on the site: lead introductions, body copy, operational headings, navigation, buttons, form labels, stack tags, status badges, and coordinates — differentiated cleanly through size, weight, italic emphasis, and luminance contrast (`foreground` vs `muted-foreground`).
- Do not add `font-mono` or a third font family on public UI badges, labels, or metadata.
- No numbered indexing prefixes (`01`, `02`, `03`...) on sections, cards, services, or FAQ items.
- Generic/banned fonts (`Inter`, `Roboto`, `Arial`, `Plus Jakarta Sans`, `Space Grotesk`, `Comic Sans`, `Papyrus`) are strictly excluded.

### Type Scale

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|---|---|---|---|---|---|---|
| Display / Hero (`h1`) | Bricolage Grotesque | 34px–108px (`clamp`) | 600 | 0.94 | -0.045em | Homepage hero headline only |
| Section Display (`h2`) | Bricolage Grotesque | 32px–80px (`clamp`) | 600 | 0.94 | -0.04em | Major section headers |
| Primary Card Title (`h3`) | Bricolage Grotesque | 24px–36px | 600 | 1.06 | -0.03em | Project names, domain pillars, modal titles |
| Lead / Subtitle | Instrument Sans | 18px–22px | 400 / 500 | 1.50 | -0.01em | Hero sub-claim (italic), section masthead intros, About bio (`max-w: 46ch`) |
| Operational Heading (`h3`) | Instrument Sans | 18px–20px | 600 | 1.30 | -0.015em | Services, architecture layers, FAQ questions |
| Body | Instrument Sans | 16px / 1rem | 400 | 1.60 | 0 | Default reading text (`max-w: 65ch`) |
| UI Label & Controls | Instrument Sans | 12px–14px | 500 | 1.40 | 0.01em | Nav links, form labels, filter tabs, buttons |
| Badges & Metadata | Instrument Sans | 12px / 0.75rem | 500 | 1.40 | 0.02em | Stack pills, protocols, status badges, coordinates (`tabular-nums`) |

---

## 4. Component Stylings

All interactive components reuse existing shadcn/ui primitives (`button.tsx`, `badge.tsx`, `dialog.tsx`, `input.tsx`, `textarea.tsx`, `sonner.tsx`) styled via `cva` and `cn` so public and `/admin` views share identical behavioral affordances.

### Buttons

**Primary Button (`variant="default"`)**
- Default: `bg: #E4E4E7; color: #09090B; padding: 10px 20px; border-radius: 6px; border: 1px solid transparent; font-weight: 500; font-size: 14px;`
- Hover: `bg: #F4F4F5; transition: background-color 150ms ease;`
- Focus: `outline: 2px solid #38BDF8; outline-offset: 2px;`
- Active: `bg: #D4D4D8; transform: translateY(1px);`
- Disabled: `opacity: 0.5; pointer-events: none;`

**Secondary / Outline Button (`variant="outline"` / `"secondary"`)**
- Default: `bg: #111114; color: #F4F4F5; border: 1px solid rgba(255, 255, 255, 0.08); padding: 10px 20px; border-radius: 6px; font-weight: 500; font-size: 14px;`
- Hover: `bg: #18181D; border-color: rgba(255, 255, 255, 0.18);`
- Focus: `outline: 2px solid #38BDF8; outline-offset: 2px;`
- Active: `bg: #27272A;`
- Disabled: `opacity: 0.5; pointer-events: none;`

**Ghost Button (`variant="ghost"`)**
- Default: `bg: transparent; color: #A1A1AA; padding: 8px 14px; border-radius: 6px; font-weight: 500; font-size: 14px;`
- Hover: `bg: #18181D; color: #F4F4F5;`
- Focus: `outline: 2px solid #38BDF8; outline-offset: 2px;`

**Destructive Button (`variant="destructive"`, `/admin` only)**
- Default: `bg: #EF4444; color: #F4F4F5; padding: 10px 20px; border-radius: 6px; font-weight: 500; font-size: 14px;`
- Hover: `bg: #DC2626;`
- Rule: Irreversible actions MUST trigger a Radix `Dialog` confirmation before execution.

### Cards
- Background: `#111114`
- Hover Background (interactive cards only): `#18181D`
- Border: `1px solid rgba(255, 255, 255, 0.08)` (`rgba(255, 255, 255, 0.18)` on hover)
- Shadow: `none` (separation via luminance step + `1px` border; never glassmorphism or nested bordered cards)
- Border Radius: `8px` (`rounded-lg`)
- Padding: `24px` (`p-6` on desktop, `20px` on mobile)

### Inputs & Textareas
- Background: `#09090B`
- Border: `1px solid rgba(255, 255, 255, 0.08)`
- Border (Focus): `1px solid #38BDF8`
- Focus Ring: `0 0 0 2px rgba(56, 189, 248, 0.35)`
- Padding: `10px 12px` (minimum height `44px` on touch/mobile)
- Placeholder Color: `#71717A`
- Border Radius: `6px` (`rounded-md`)
- Font Size: `16px` on mobile (prevents iOS zoom), `14px` on desktop (`md:text-sm`)
- Form Rule: Always pair with explicit `<label htmlFor>`, clearly mark required (`*`) vs optional fields, and preserve user draft input on accidental modal close or error.

### Navigation
- Background (Public sticky header): `rgba(9, 9, 11, 0.80)` with `backdrop-filter: blur(12px)` — the **only** permitted `backdrop-blur` in the entire application
- Background (`/admin` sidebar/topbar): Solid `#111114`, zero `backdrop-blur`
- Bottom Border: `1px solid rgba(255, 255, 255, 0.08)`
- Link Color: `#A1A1AA` (`14px`, weight `500`)
- Link Hover: `#F4F4F5` on `#18181D` pill (`6px` radius)
- Active Indicator: `#F4F4F5` text on `#18181D` surface background (stable spatial memory; never auto-reorder links)
- Mobile Menu Background: Solid `#111114` with `1px solid rgba(255, 255, 255, 0.08)` top border and `>= 44px` link row height

### Badges & Stack Tags
- Stack Badge: `bg: #09090B; color: #A1A1AA; border: 1px solid rgba(255, 255, 255, 0.08); border-radius: 6px; padding: 4px 10px; font-family: JetBrains Mono; font-size: 12px;`
- Status Badge: Tinted semantic surface (`10%` opacity of `#22C55E` / `#F59E0B` / `#EF4444`) + `30%` opacity `1px` border + matching Lucide icon + concise label.

---

## 5. Layout Principles

- **Base Unit:** `4px` (primary structural rhythm in `8px` multiples)
- **Spacing Scale:** `4px` / `8px` / `12px` / `16px` / `24px` / `32px` / `48px` / `64px` / `96px` / `128px`
- **Max Container Width:** `1152px` (`max-w-6xl`, ~`1200px` with horizontal padding) for Public Portfolio; fluid `1440px` max for `/admin` data tables
- **Grid Columns:** `12` columns, `16px`–`24px` (`gap-4` / `gap-6`) gutter
- **Section Spacing:** `80px` (`py-20`) on mobile, `96px` (`py-24`) on desktop between major public sections, separated by `1px solid rgba(255, 255, 255, 0.08)` top borders
- **Prose Measure:** `65ch` maximum width on all body paragraphs and descriptions
- **Asymmetric Composition (Anti-Template Rule):** Never stack identical symmetrical card grids across consecutive sections. Alternate rhythms:
  - **Hero:** 12-col split (`7 / 5`) + unified 4-cell engineering ledger bar with `1px` hairline dividers.
  - **`01 / Progetti`:** Full-width 12-col **Featured Flagship** (`7 / 5` framed window preview + specs) above an asymmetric `7 / 5` grid (wide secondary case study + stacked compact project rows).
  - **`04 / Servizi`:** Sticky 4-col overview + 8-col **Hairline Specification Index** (numbered rows `01`–`06` separated by `1px` dividers, zero repetitive card boxes).
- **Background Texture (Public Hero only):** Pure-CSS dot grid (`radial-gradient(rgba(255, 255, 255, 0.045) 1px, transparent 1px)` at `24px x 24px`) — zero JS/GPU cost
- **Border-Radius Scale:**
  - Small (inline code, tabs): `4px` (`rounded-sm`)
  - Medium (buttons, inputs, stack badges): `6px` (`rounded-md`)
  - Large (cards, modals, panels): `8px` (`rounded-lg`)
  - XL (featured preview frames only): `12px` (`rounded-xl`)
  - Full (status dots, circular avatars only): `9999px` (`rounded-full`)

---

## 6. Depth & Elevation

On dark surfaces, traditional drop shadows disappear. Following Linear's luminance-stepping model, primary hierarchy is communicated through **surface brightness steps (`#09090B` -> `#111114` -> `#18181D`) and `1px` alpha borders**, reserving subtle shadows strictly for floating layers (modals, dropdowns, toasts).

| Level | Name | Surface & Border / Shadow Value | Usage |
|---|---|---|---|
| 0 | Flat (Canvas) | `bg: #09090B; box-shadow: none;` | Page background, inline text blocks, `/admin` workspace canvas |
| 1 | Surface (Card) | `bg: #111114; border: 1px solid rgba(255,255,255,0.08); box-shadow: none;` | Standard cards, bento tiles, form containers, `/admin` panels |
| 2 | Elevated (Hover/Active) | `bg: #18181D; border: 1px solid rgba(255,255,255,0.18); box-shadow: 0 2px 6px rgba(0,0,0,0.35);` | Hovered interactive cards, active tabs, dropdown menus, sticky nav |
| 3 | Overlay (Dialog) | `bg: #111114; border: 1px solid rgba(255,255,255,0.18); box-shadow: 0 12px 32px rgba(0,0,0,0.65);` | Radix `Dialog` project galleries, `/admin` confirmation modals |
| 4 | Highest (Toast) | `bg: #18181D; border: 1px solid rgba(255,255,255,0.18); box-shadow: 0 20px 40px rgba(0,0,0,0.75);` | Sonner toast notifications and critical system feedback |

---

## 7. Do's and Don'ts

### Do
- Use only the CSS/Tailwind v4 tokens defined in `src/styles.css` — never hardcode hex colors or arbitrary spacing like `p-[18px]`.
- Reuse existing shadcn/ui components (`Button`, `Input`, `Textarea`, `Dialog`, `Badge`, `Toaster`) with `cva` variants across both public site and `/admin`.
- Lazy-load `Interactive3DHeroCore` via `React.lazy` + `Suspense` **only on desktop (`>= 1024px`)** and when `prefers-reduced-motion` is not active; protect all `window`/`document`/WebGL access inside `useEffect` for TanStack Start SSR safety.
- Animate exclusively compositor-friendly CSS properties (`transform`, `opacity`) and honor `prefers-reduced-motion: reduce` with a 100% readable static final state.
- Pair every semantic status color (`#22C55E`, `#F59E0B`, `#EF4444`) with a Lucide icon and descriptive text label, and ensure full keyboard navigation (`Tab`, `Esc`, visible focus rings).
- Implement complete UI states (`loading`, `empty`, `error`, `hover`, `focus-visible`, `disabled`) for every data-driven component and require explicit double confirmation for destructive actions in `/admin`.
- Keep public section order value-first (`Hero` -> `01 / Progetti` -> `02 / Architettura` -> `03 / About & Stack` -> `04 / Servizi` -> `05 / FAQ` -> `06 / Contatti`) with monospace section indices.

### Don't
- Don't use banned or generic AI fonts (`Inter`, `Roboto`, `Arial`, `Space Grotesk`) or exceed 3 font weights (`400`, `500`, `600`).
- Don't apply `backdrop-blur`, glassmorphism, neon glows, or heavy multi-layer drop shadows to cards, modals, footers, or any `/admin` screen.
- Don't mount WebGL/Three.js scenes on mobile (`< 1024px`), outside the Hero section, or anywhere inside `/admin`.
- Don't attach continuous `onMouseMove` React `setState` tilt/spotlight listeners or scroll-jacking scripts that cause re-renders or layout thrashing.
- Don't use `overflow-x: hidden` on `body` (breaks `position: sticky` — always use `overflow-x: clip`).
- Don't nest bordered cards inside bordered cards; use whitespace and typographic hierarchy instead.
- Don't rely on color alone for status, and don't install extra UI/motion/icon packages without explicit approval.

### The AI Slop Test
> If someone saw this and was told AI made it, would they believe it? If yes, redesign.

- Avoid perfectly symmetrical 3×2 feature card grids — use hairline-divided editorial lists or asymmetric 12-col compositions instead.
- Avoid generic centered hero blocks over stock purple/teal gradients or decorative SVG blobs.
- Give flagship work dominant visual hierarchy (full-width featured case study) rather than equal-weight boxes.

---

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Columns | Container Padding | Key Changes |
|---|---|---|---|---|
| Mobile | `375px` (`< 640px`) | `4` | `16px` | Single column, hamburger drawer nav, static Hero fallback (zero WebGL download), static vertical Architecture stack |
| Tablet | `768px` (`640px - 1023px`) | `8` | `24px` | 2-column grids where appropriate, Exploded View activates at `>= 768px`, static Hero fallback until `1024px` |
| Desktop | `1024px` (`1024px - 1279px`) | `12` | `24px` | Full 12-col Hero with lazy `Interactive3DHeroCore`, persistent horizontal nav, asymmetric Projects & sticky Services index |
| Large | `1280px` (`1280px - 1535px`) | `12` | `24px` | Max container width (`1152px` public) centered with balanced dark margins |
| XL | `1536px+` | `12` | `32px` | Wide canvas margins; `/admin` expands up to `1440px` for dense data tables |

### Touch Targets
- Minimum touch target size on mobile: `44x44px` (`h-11 w-11` for icon buttons, `min-h-11` for inputs and drawer links) — WCAG 2.5.8 compliant.
- Minimum spacing between adjacent interactive targets: `8px` (`gap-2`).

### Typography Scaling

| Role | Mobile (`375px`) | Tablet (`768px`) | Desktop (`1024px+`) |
|---|---|---|---|
| Display Hero | `2.25rem` (`36px`) | `3rem` (`48px`) | `3.75rem` (`60px`) |
| H1 / Display Large | `2rem` (`32px`) | `2.5rem` (`40px`) | `3rem` (`48px`) |
| H2 / Section Heading | `1.75rem` (`28px`) | `2rem` (`32px`) | `2.25rem` (`36px`) |
| Body | `1rem` (`16px`) | `1rem` (`16px`) | `1rem` (`16px`) |

### Collapsing Strategy
- **Navigation:** Horizontal links + CTA collapse into a `44x44px` toggle button and solid `#111114` drawer below `768px`.
- **Hero:** 12-col split (`7 / 5`) stacks to single column below `1024px`; WebGL canvas swaps to lightweight `HeroStaticFallback` card so `three` (~540 KB) is never downloaded on mobile.
- **Exploded View (`02 / Architettura`):** Sticky `240vh` scroll choreography collapses below `768px` (and under `prefers-reduced-motion`) to a clean, immediately readable vertical 4-layer stack with zero scroll listeners.
- **Project & Service Grids:** `2–3` columns collapse to single column below `640px`–`768px`.
- **Tables (`/admin`):** Horizontal scroll container (`overflow-x-auto`) with sticky primary identifier column or compact stacked cards on narrow viewports.

---

## 9. Agent Prompt Guide

### Quick Color Reference
```text
Background: #0A0A0B    Surface:    #131315    Hover:      #1C1C20
Primary:    #F4F3EE    PrimaryFG:  #0A0A0B    Accent:     #E5A93B
Text:       #F4F3EE    Muted:      #A3A09A    Subtle:     #73706B
GhostIdx:   #4A4844    Border:     rgba(244,243,238,0.08)
BorderHov:  rgba(244,243,238,0.19)            Focus:      #E5A93B
Success:    #22C55E    InProgress: #60A5FA    Warning:    #FB923C
Error:      #EF4444    Overlay:    rgba(0,0,0,0.80)
```

### Component Prompts

**"Build a public portfolio Hero section"**
- Container: `max-width: 1152px`, `padding: 80px 24px`, background `#09090B` with pure-CSS dot-grid (`rgba(255,255,255,0.045)` at `24px`).
- Grid: 12 columns on desktop (`lg:col-span-7` copy, `lg:col-span-5` visual).
- Status Badge: `bg: #111114`, `border: 1px solid rgba(255,255,255,0.08)`, `radius: 6px`, `JetBrains Mono 12px`, `#22C55E` dot + `#F4F4F5` text.
- Heading: `Geist`, `60px` (`36px` mobile), weight `600`, line-height `1.08`, letter-spacing `-0.03em`, color `#F4F4F5`.
- Subheading: `Geist`, `18px`, weight `400`, line-height `1.60`, color `#A1A1AA`, `max-width: 65ch`.
- CTAs: Primary `Button` (`bg: #E4E4E7`, `color: #09090B`, `radius: 6px`, `height: 44px`) + Outline `Button` (`bg: #111114`, `border: 1px solid rgba(255,255,255,0.08)`, `color: #F4F4F5`).
- Visual: Lazy-load `Interactive3DHeroCore` inside `Suspense` ONLY when `min-width: 1024px` and `prefers-reduced-motion: no-preference`; render static `#111114` `stack.config` card otherwise.

**"Build a project showcase grid (`01 / Progetti`)"**
- Header: Monospace eyebrow `01 / Progetti` (`JetBrains Mono 12px uppercase`, `#38BDF8`), H2 `Geist 36px` weight `600` (`#F4F4F5`), intro copy `max-width: 65ch` (`#A1A1AA`).
- Grid: 2 columns (`gap: 24px`), collapses to 1 column below `768px`.
- Card: `bg: #111114`, `border: 1px solid rgba(255,255,255,0.08)`, `radius: 8px`, `padding: 24px`, `shadow: none`. Hover shifts to `bg: #18181D` and `border-color: rgba(255,255,255,0.18)` (`150ms ease`). Zero `backdrop-blur`, zero JS mousemove tilt.
- Status Badge: Lucide icon (`CheckCircle2` or `Loader2`) + text in `#22C55E` or `#F59E0B` tinted container.
- Stack Tags: `JetBrains Mono 12px`, `bg: #09090B`, `border: 1px solid rgba(255,255,255,0.08)`, `radius: 6px`, `padding: 4px 10px`.

**"Build a contact form with direct channels (`06 / Contatti`)"**
- Layout: 12-column split (`6 / 6`, `gap: 48px`), single column on mobile.
- Direct Channel Row: `bg: #111114`, `border: 1px solid rgba(255,255,255,0.08)`, `radius: 8px`, `padding: 14px`, copy button minimum `44x44px` triggering Sonner toast (`Level 4`).
- Form Card: `bg: #111114`, `border: 1px solid rgba(255,255,255,0.08)`, `radius: 8px`, `padding: 32px`.
- Labels: `<label htmlFor>` in `JetBrains Mono 12px uppercase` (`#A1A1AA`), clearly marking required (`*`) fields.
- Inputs: `bg: #09090B`, `border: 1px solid rgba(255,255,255,0.08)`, `radius: 6px`, `height: 44px`, `focus-visible:ring-2` in `#38BDF8`.

**"Build an `/admin` operational data table & toolbar"**
- Canvas: Solid `#09090B`, zero WebGL, zero dot-grid, zero entrance animations.
- Toolbar: Compact single row (`gap: 8px`) with search `Input` (`#111114` surface, `height: 40px`), filter pills (`radius: 6px`, `1px` border), and Primary CTA (`#E4E4E7` bg, `#09090B` text).
- Table Container: `bg: #111114`, `border: 1px solid rgba(255,255,255,0.08)`, `radius: 8px`, `overflow-x: auto`.
- Header Row: `JetBrains Mono 12px uppercase`, `#A1A1AA`, `border-bottom: 1px solid rgba(255,255,255,0.08)`.
- Data Rows: `Geist 14px` (`#F4F4F5`) with `JetBrains Mono` (`tnum`) for dates/IDs/amounts; row hover `#18181D`; explicit `loading`, `empty`, and `error` states.
- Destructive Action: `variant="destructive"` (`#EF4444`) opens a Radix `Dialog` (`Level 3`) requiring explicit confirmation before deleting.
