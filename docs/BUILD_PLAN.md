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

## Phase 2: Local Persistence — COMPLETE

Goal: Make the app minimally usable. Data survives page reloads. Core interactions work.

Storage: `localStorage`. No filesystem, no server. Data migrates to a proper storage layer in a future phase.

### Step 1 — Storage layer ✅

- [x] Write `src/storage.ts` with read/write helpers for all three entities
- [x] Seed localStorage from mock data on first load (idempotent via `radiostation:seeded` flag)
- [x] Wire `App.tsx` to load from storage on init and persist on each state change

### Step 2 — Inline editing ✅

- [x] Build `InlineEdit` component: display → textarea → save/cancel, ⌘↵ to save, Esc to cancel
- [x] Wire to Where's My Head At, Current Signal, Next Useful Move in StationsScreen

### Step 3 — Station lifecycle ✅

- [x] Park It: inline textarea with note → updates status to `parked` and stores `parkNote`
- [x] Tune Back In: updates status to `active`
- [x] Station Controls rail shows context-appropriate button (Park It for active, Tune Back In for parked)
- [x] Functional todo checkboxes in right rail

### Step 4 — Set List interactions ✅

- [x] Functional checkboxes on all Set List items
- [x] Add new items to any section via inline input row
- [x] Delete items (X button on hover)
- [x] Move item between sections via section picker dropdown

### Step 5 — Stations: add new ✅

- [x] "+ New Station" inline form in channel list footer
- [x] New stations created with `active` status and blank context fields

### Step 6 — Crates: add / delete ✅

- [x] "+ Add to Crates" form in CratesScreen header: title, type, summary, tags
- [x] Delete crate items (X button on hover on CrateCard)

---

## Phase 3: Markdown Export — IN PROGRESS

Goal: Add a one-way Markdown export foundation. Users can copy context as Markdown to paste into AI tools, notes, or docs.

Architecture: JSON stays as app state. Markdown is generated on demand and never stored or parsed back.

### Step 1 — Conversion layer ✅

- [x] Write `src/markdown.ts` with pure conversion functions:
  - `setListToMarkdown(items, stationMap)` — full set list with date header and sections
  - `stationToMarkdown(station)` — full station context with all modules
  - `crateItemToMarkdown(item, stationName)` — item with metadata and body
- [x] Write `src/useCopy.ts` hook — `navigator.clipboard.writeText()` with 1500ms "Copied!" feedback

### Step 2 — Copy affordances ✅

- [x] SetListScreen: "Copy as Markdown" button in screen header
- [x] StationsScreen: copy icon in NOW PLAYING card top-right
- [x] CrateCard: copy icon in hover actions alongside delete X

### Step 3 — Sample data ✅

- [x] Create `sample-data/` directory with representative exported files:
  - `sample-data/today/set-list-example.md`
  - `sample-data/stations/active-station-example.md`
  - `sample-data/stations/parked-station-example.md`
  - `sample-data/crates/command-example.md`
  - `sample-data/crates/prompt-example.md`

### Step 4 — Docs ✅

- [x] Create `docs/DECISIONS.md` capturing key architectural decisions
- [x] Update `docs/DATA_MODEL.md` with Markdown export format spec
- [x] Update `docs/BUILD_PLAN.md` (this file)
- [x] Update `docs/ACCEPTANCE_CRITERIA.md` with Phase 3 criteria
- [x] Update `README.md` with Export section

---

## Phase 4+: TBD

Possible directions (not committed):

- Crate item detail view / expand-in-place
- Quick-capture flow (drop a note into a station or crate from anywhere)
- Local full-text search index (e.g., FlexSearch)
- AI-assisted context recovery (summarize park notes, suggest next move)
- Export to file (download .md) in addition to clipboard copy
- Filesystem persistence via Tauri or Electron wrapper
