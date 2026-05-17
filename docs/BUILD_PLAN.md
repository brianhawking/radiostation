# Build Plan — Radio Station

## Phase 1: Static UI Prototype — COMPLETE

Goal: A working visual prototype with realistic mock data. Validates layout, navigation, and vocabulary before any storage or persistence logic is built.

No backend. No database. No persistence. Data is hardcoded in the frontend.

---

## Technology Decisions — Confirmed

| Decision | Chosen |
|---|---|
| Frontend framework | React + Vite |
| Styling | Tailwind CSS with custom dark theme tokens |
| Language | TypeScript (strict) |
| Package manager | npm |
| Navigation | `useState` only — no router, no URL changes |

---

## Build Sequence

### Step 1 — Project scaffold ✅

- [x] Initialize Vite + React + TypeScript project
- [x] Install and configure Tailwind CSS
- [x] Set up base dark theme tokens in Tailwind config (background, surface, accent colors)
- [x] Confirm dev server runs

### Step 2 — App shell ✅

- [x] Build `AppShell` component: header with logo, tagline, tab bar, content area, Now Playing strip
- [x] Build `TabBar` component: three tabs, active state styling
- [x] Build `NowPlayingStrip` component: fixed bottom bar with VU meters, waveform, transport controls, selected station name
- [x] Wire tab switching state
- [x] Confirm all three tabs switch content area
- [x] Apply global dark theme

### Step 3 — Mock data ✅

- [x] Define TypeScript types for `SetListItem`, `Station`, `CrateItem` (per DATA_MODEL.md)
- [x] Write mock data with realistic content:
  - 10 Set List items across all four sections
  - 5 stations (2 active, 3 parked), each with full detail content including `mindsetNote`, `todos`, and `parkNote`
  - 17 crate items across all 7 types

### Step 4 — Today's Set List screen ✅

- [x] Build `SetListItem` component (visual checkbox, label, station chip)
- [x] Build `SetListScreen` rendering four sections with icons (⚡ ★ ↻ ⊘)
- [x] Style "Not Today" section to be visually de-emphasized
- [x] Display current date

### Step 5 — Stations screen ✅

- [x] Build `StatusBadge` component (active/parked)
- [x] Build `WaveformBars` component (static SVG, decorative)
- [x] Build `StationCard` component (name, status, date, waveform icon)
- [x] Build `StationTodos` component (Station Controls header, Tune Back In + Park It buttons, Up Next list, Last Parked note)
- [x] Build `StationsScreen` with three-column layout: channel list / Now Playing console / station controls
- [x] Now Playing console: header card + five context modules (Where's My Head At, Current Signal, Open Loops, Decisions / Calls Made, Next Useful Move)
- [x] Wire station selection to update center pane and Now Playing strip
- [x] Selected station highlighted in channel list

### Step 6 — The Crates screen ✅

- [x] Build `CrateCard` component (type badge, title, summary, tags, type-colored top border)
- [x] Build `CrateCategoryTile` component (type icon, name, count)
- [x] Build `CratesScreen` with search, Recently Found section, Browse Crates tile grid, All Items list
- [x] Wire search input to filter items by title, summary, type, and tags
- [x] Wire type filter chips and category tiles to filter by type
- [x] Confirm "all" chip resets type filter
- [x] Confirm search and type filter work together (AND logic)

### Step 7 — Polish pass ✅

- [x] Review all three screens against UI_SPEC.md
- [x] Check all ACCEPTANCE_CRITERIA.md items
- [x] Two-accent color system: purple (`rs-accent`) for navigation/structure, amber (`rs-amber`) for energy/priority
- [x] Confirm minimum 1000px width renders cleanly
- [x] Remove placeholder/debug content
- [x] Delete orphaned `SectionHeading` component

---

## Phase 2: Local Persistence (planned, not scoped)

Rough outline only. Will be detailed in a future BUILD_PLAN update.

- Define file read/write abstraction layer
- Implement Set List: read/write daily Markdown file
- Implement Stations: read/write station folder structure (station.md, todos.md, park-notes/)
- Implement Crates: read/write individual Markdown files per item
- Add create/edit flows in the UI
- Wire Tune Back In and Park It buttons to persistence
- Add park-note creation flow with timestamp

**Likely approach:** Electron or Tauri wrapper to get local filesystem access. Or: a minimal local Node server that serves and writes files, with the UI still running in the browser. Decision deferred.

---

## Phase 3+: TBD

Possible directions (not committed):
- Local full-text search index (e.g., FlexSearch)
- AI-assisted context recovery (summarize park notes, suggest next move)
- Quick-capture flow (global hotkey -> drop a note into a station or crate)
- Export / backup tooling
