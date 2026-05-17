# UI Spec — Radio Station

## Visual Reference

**Primary reference:** `/Users/brianveitch/Desktop/temp.png` — the approved screenshot target.

Use this screenshot as the visual compass for polish level, color mood, icon usage, panel depth, and overall product feel. Do not copy its layout literally — the real app has three full-screen tabs, not a three-column dashboard. Extract the *spirit*: rich dark panels, purple/indigo primary accent, warm amber secondary, icons throughout, cards with shadow depth, and a visible music/session metaphor.

---

## Design Direction

**Theme:** Dark music console — polished, purposeful, and identity-forward.
**Feel:** A real product that happens to help you get back in the groove. Not a terminal. Not a dashboard. Feels motivating to open.
**Anti-patterns to avoid:** Flat terminal aesthetics, wall-of-text sections, monospace-heavy everything, borders as the only depth signal.
**Aesthetic principle:** Two accent colors with distinct jobs. Purple/indigo is the primary brand accent — navigation, titles, selection, structure. Amber/orange is the energy accent — priority, the Crates, action signals. Used together they create a warm-cool tension that feels alive. Glow effects are allowed at very low opacity — they evoke the screenshot's soft backlighting. Not neon; more like the light bleed from a display in a dark room.

---

## Color Palette

| Token | Value | Role |
|---|---|---|
| `rs-bg` | `#0d0d14` | Deep blue-black background |
| `rs-surface` | `#13131e` | Cards, panels |
| `rs-surface-raised` | `#1a1a2e` | Elevated surfaces, hover states |
| `rs-border` | `#252538` | Subtle dividers |
| `rs-accent` | `#7c6af5` | Purple/indigo — primary brand accent, navigation, titles, selection |
| `rs-amber` | `#e8961e` | Warm amber/orange — Must Play, Crates, energy |
| `rs-text` | `#e8e4f4` | Slightly purple-tinted warm white |
| `rs-muted` | `#7870a0` | Muted purple-gray |
| `rs-active` | `#3dd68c` | Green — "on air", active station status |
| `rs-parked` | `#52506a` | Muted purple-gray — parked station status |

**Usage rules:**
- `rs-accent` (purple): logo, screen titles, tab indicator, station selection highlight, section label color for Stations, navigation chrome
- `rs-amber` (amber/orange): Must Play section label + left stripe, Next Useful Move block, Crates screen title + category tiles, all energy/priority signals
- `rs-active` (green): active station badge/dot only
- `rs-parked`: parked station badge/dot only
- Glow allowed: soft `rs-accent` or `rs-amber` glow at ≤15% opacity — used on selected states and callout blocks, not decoratively

---

## Typography

- **Font family:** Humanist sans-serif (`system-ui`) for all prose, labels, and titles. Monospace (`ui-monospace`) reserved for: track numbers, dates/timestamps, code/command content in Crate cards, session timer. Significantly less monospace than previous versions.
- **Screen titles** (`TODAY'S SET LIST`, `STATIONS`, `THE CRATES`): Bold, uppercase, in `rs-accent` purple (Set List, Stations) or `rs-amber` (The Crates). This is the biggest visual change from the terminal feel — colored titles.
- **Section labels** (Must Play, Where I Left Off, etc.): Small, bold, mixed case or uppercase with tracking. `rs-accent` purple for Stations sub-sections. `rs-amber` for Must Play. `rs-muted` for others.
- **Body text:** Regular weight, comfortable line-height, `rs-text`.
- **Metadata:** `rs-muted`, smaller size, monospace where it's a timestamp or ID.

---

## App Shell

```
┌──────────────────────────────────────────────────────────────┐
│ [~] RADIO STATION              [01 Today's Set List] [02 Stations] [03 The Crates]    [search]  │
│     Queue today. Park context.                                                                    │
└──────────────────────────────────────────────────────────────┘

                   [active tab content — full height]

┌──────────────────────────────────────────────────────────────┐
│ [VU] [art] Now Playing · Station Name  ~~~~waveform~~~~  |◀ ▐▐ ▶|    SESSION 0:00:00 │
└──────────────────────────────────────────────────────────────┘
```

### Header
- **Logo mark:** A waveform/signal bars SVG icon in `rs-accent` purple, followed by "RADIO STATION" in bold uppercase — same purple. The logo is the brand, not just text.
- **Tagline:** Small, `rs-muted`, italic, below or beside the logo: *"Queue today. Park context. Dig up answers."*
- **Tabs:** Three tabs in a row. Active tab: outlined/bordered button with `rs-accent` border and text. Inactive: plain text, `rs-muted`, hover brightens. Number prefix in bold, label in regular weight.
- **No top accent strip** — the logo color carries the brand identity. The strip is removed.
- Header background: `rs-surface` with a very subtle `rs-accent` glow at the bottom edge — `box-shadow: 0 1px 0 rs-accent/20`.

### Now Playing Strip (Phase 1 — visual/decorative)
A fixed bottom bar spanning the full viewport width. Visual only in Phase 1 — no audio, no real timer logic.

- **Left:** Two small VU meter graphics (decorative SVG bars in amber)
- **Center-left:** Active session info — "Now Playing · [active station name or 'Radio Station']" in `rs-accent` with session subtitle
- **Center:** Waveform bars visualization (static SVG or CSS bars) in `rs-accent` at 40–60% opacity
- **Center-right:** Transport controls (visual only): |◀ ▐▐ ▶| — styled buttons, no function
- **Right:** "SESSION TIME" label with `00:00:00` or today's date in `rs-amber` mono
- Background: `rs-surface` with a top border in `rs-accent/20`
- This strip does not add functionality. It adds the music metaphor and makes the app feel alive.

---

## Tab 01 — Today's Set List

### Screen Layout

```
TODAY'S SET LIST                    SAT · MAY 17, 2026
Your hand-picked tracks for today.

⚡ Must Play               ← amber label + icon
  [  ] Ship the auth PR                     [Radio Station app]
  [  ] Sync with design team

★  Should Play             ← muted label + icon
  [  ] Draft API migration checklist        [API migration]

↻  Encore                  ← muted label + icon
  [  ] Read Tailwind v4 release notes

⊘  Not Today               ← dim label + icon
  [  ] Refactor the auth flow
  [  ] Rewrite onboarding docs

─────────────────────────────────────────────────────
  ♪ Focus on what moves the needle today.    6 tracks total
```

### Changes from previous spec

- **Screen title:** Bold uppercase, `rs-accent` purple (not white)
- **Section icons:** Each section heading has a small icon:
  - ⚡ Must Play — amber label, amber icon
  - ★ Should Play — muted label, muted icon
  - ↻ Encore — muted label, muted icon
  - ⊘ Not Today — dim label, dim icon
- **Track items:** Visual checkbox square (not functional) + label + station chip. No track numbers — the screenshot shows checkboxes, not sequential numbers. Track numbers were a previous design decision that is now replaced by the checkbox visual.
- **Station chips:** Purple pill badges (`rs-accent/20` fill, `rs-accent/40` border) — not amber
- **Must Play items:** Subtle `rs-amber/15` row background tint + `border-l-2 border-l-rs-amber/40`
- **Not Today items:** `opacity-35`, no checkbox tint
- **Bottom strip:** A thin footer bar inside the screen: motivational tagline left, "N tracks total" right — `rs-muted` text, `rs-surface` background, top border

### What does NOT change
- Three tabs and current Phase 1 scope
- Mock data only — no add/edit
- Client-side filtering (moved to Crates; Set List has no filter in Phase 1)

---

## Tab 02 — Stations

### Layout: Three-column console

```
┌───────────────┬──────────────────────────┬──────────────────┐
│  CHANNELS     │  NOW PLAYING             │  STATION TOOLS   │
│               │  ━━━━━━━━━━━━━━━━━━━━━━  │                  │
│ ▶ Radio Stn   │  Radio Station app       │  [Tune Back In]  │
│   active      │  ● Active  May 17        │  [Park It]       │
│               │                          │  ─────────────   │
│   API mig.    │  WHERE'S MY HEAD AT      │  TO-DOS          │
│   active      │  Feeling good — clear... │  ○ Task one      │
│               │                          │  ○ Task two      │
│   Q3 roadmap  │  CURRENT SIGNAL          │                  │
│   parked      │  Phase 1 docs locked...  │  ─────────────   │
│               │                          │  PARK NOTE       │
│   Team wiki   │  OPEN LOOPS              │  "Last parked    │
│   parked      │  • Q1 ...                │   May 9..."      │
│               │  • Q2 ...                │                  │
│   Dino        │                          │                  │
│   parked      │  DECISIONS / CALLS MADE  │                  │
│               │  • Dark theme only ·     │                  │
│               │    May 15                │                  │
│               │                          │                  │
│               │  ┌─ NEXT USEFUL MOVE ──┐ │                  │
│               │  │ Start Vite scaffold  │ │                  │
│               │  └────────────────────┘ │                  │
└───────────────┴──────────────────────────┴──────────────────┘
```

- Three-column layout collapses to two-column (hide right pane) below `1280px`.

### Left Pane — Channel List

- Header label: "CHANNELS" in `rs-accent/50`, very small caps
- Each row: waveform bars icon + station name + status badge
- **Selected station:** `rs-accent/15` bg + `border-l-2 border-l-rs-accent` + soft glow `shadow-[0_0_12px_rgba(124,106,245,0.15)]`
- Active stations: waveform bars in `rs-active/60` green
- Parked stations: waveform bars in `rs-parked/50` gray
- No separate status text on selected station row — status communicates through icon color and selection state

### Center Pane — Now Playing Console

The center pane is a **context recovery console**, not a document. Structured as a stack of discrete modules.

**Identity block** (top of pane, below pane padding):
- Station name: large, bold, `rs-text`
- Status badge + last-updated timestamp
- A thin `rs-accent/20` divider below

**Context modules** (in order):

| Module | Label | Data source | Style |
|---|---|---|---|
| 1 | WHERE'S MY HEAD AT | `station.mindsetNote` | Italic body text, `rs-text/80`. Rendered as a soft card with `rs-accent/[0.05]` bg and `border-l-2 border-l-rs-accent/30`. This is the primary re-entry module. |
| 2 | CURRENT SIGNAL | `station.whereILeftOff` | Regular body text, `rs-text/75`. Open area, no card border. |
| 3 | OPEN LOOPS | `station.openQuestions` | Bullet list with `◦` marker. `rs-muted/80` text. |
| 4 | DECISIONS / CALLS MADE | `station.decisionsMade` | Bullet list. Decision text + optional date in `rs-muted/50` mono. |
| 5 | NEXT USEFUL MOVE | `station.nextMove` | Prominent callout block: `rs-amber/[0.07]` bg, `border border-rs-amber/20`, amber label and text. |

- All section labels: `text-[10px] uppercase tracking-widest font-bold text-rs-accent/60`
- "Next Useful Move" label: `text-rs-amber/70`
- No box borders on most modules — spacing and the left accent stripe on "Where's My Head At" provide structure

### Right Pane — Station Tools

**Controls block** (top):
- **Tune Back In** button: full-width, `rs-accent` outline style (`border-rs-accent/40 text-rs-accent hover:bg-rs-accent/10`). Visual only in Phase 1.
- **Park It** button: full-width, `rs-amber` outline style (`border-rs-amber/40 text-rs-amber hover:bg-rs-amber/10`). Visual only in Phase 1.

**To-Dos block** (middle):
- Header: "TO-DOS" in `rs-accent/50` small caps
- Each todo: `○` marker + text, read-only
- Thin `rs-border/40` divider above

**Park Note block** (bottom, optional):
- Only shown when `station.parkNote` is not null
- Header: "LAST PARKED" in `rs-muted/40` small caps
- Body: italic note text in `rs-muted/60`
- Thin `rs-border/40` divider above

### Data model addition

- Add `parkNote: string | null` to `Station` type
- Parked stations get a brief park note in mock data; active stations get `null`

### Phase 2 notes
- Tune Back In + Park It buttons wired to persistence
- Park notes become a dated log; right pane shows the most recent entry

---

## Tab 03 — The Crates

### Layout

```
THE CRATES                   ← amber/orange title
Dig up knowledge, how-tos, links, and more.

[🔍 Dig through the crates...              ]

RECENTLY FOUND
  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
  │ [icon] title │  │ [icon] title │  │ [icon] title │
  └──────────────┘  └──────────────┘  └──────────────┘

BROWSE CRATES
  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
  │  [⚡ icon]  │  │  [🔗 icon]  │  │  [>_ icon]  │
  │  How-To     │  │  Links      │  │  Commands   │
  │  N items    │  │  N items    │  │  N items    │
  └─────────────┘  └─────────────┘  └─────────────┘
  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐
  │  [📋 icon]  │  │  [✦ icon]   │  │  [~ icon]   │
  │  Process    │  │  Prompts    │  │  Notes      │
  │  N items    │  │  N items    │  │  N items    │
  └─────────────┘  └─────────────┘  └─────────────┘

ALL ITEMS  [all][how-to][command]...
  ┌──────────────────────────┐  ┌──────────────────────────┐
  │ [type]  title            │  │ [type]  title            │
  │ summary...               │  │ summary...               │
  └──────────────────────────┘  └──────────────────────────┘
```

### Changes from previous spec

- **Screen title:** "THE CRATES" in `rs-amber` bold uppercase — distinct from the purple-titled screens
- **Subtitle:** Small tagline in `rs-muted`
- **Search bar:** Full-width, with a search icon (🔍) inside the input. Functional as before.
- **"Recently Found" section:** First 3–4 crate items displayed as horizontal cards above the full grid. Static mock data — the "most recent" items. Visual only — clicking shows hover state, no detail view in Phase 1.
- **"Browse Crates" category tiles:** A 3×2 grid of type tiles. Each tile: an icon for the type + type name + item count from mock data. Clicking a tile activates the type filter (same filter logic as before — just a different UI entry point).
- **Item grid:** Same as before — 2-column grid of cards with type badge, title, summary, tags.
- **Type colors:** Shift `command` type from amber to `rs-amber` (same visual intent, now using the dedicated amber token). All other type colors remain.
- **Amber warmth throughout:** Section labels (RECENTLY FOUND, BROWSE CRATES, ALL ITEMS) in `rs-amber`. The screen feels distinctly warm vs. the purple-tinted other screens.

### Type tile icons (emoji fallbacks for Phase 1, SVG in Phase 2)

| Type | Icon | Color |
|---|---|---|
| how-to | `?` / book emoji | blue |
| command | `>_` | amber |
| link | `↗` | purple |
| reminder | `!` / bell | orange |
| process | `⟳` | green |
| prompt | `✦` | indigo |
| note | `~` | muted |

---

## Component Inventory (Phase 1 — updated)

| Component | Used in | Notes |
|---|---|---|
| `AppShell` | Global | Header + tab bar + content area + NowPlayingStrip |
| `TabBar` | Global | Three tabs, outlined active style |
| `NowPlayingStrip` | AppShell | Fixed bottom bar — decorative, visual only |
| `WaveformBars` | StationCard, NowPlayingStrip | Static SVG bars icon |
| `SetListItem` | SetListScreen | Checkbox visual + label + station chip |
| `StationCard` | StationsScreen | Left pane row — name + status + waveform bars |
| `StationTodos` | StationsScreen | Right pane — Station Controls header, Tune Back In + Park It buttons, Up Next todo list, Last Parked note |
| `CrateCard` | CratesScreen | Type badge + title + summary + tags |
| `CrateCategoryTile` | CratesScreen | Type icon + name + count tile |
| `StatusBadge` | StationCard, StationsScreen | Active/parked colored badge |

`SectionHeading` was retired — section labels are inline within each screen's layout. The file has been deleted.

---

## Responsive Behavior

Phase 1 target: **desktop web** (primary), tablet-readable.
Mobile is explicitly out of scope for Phase 1.
Minimum comfortable width: `1000px`.
Stations three-column layout collapses to two-column (no todos pane) below `1200px`.
