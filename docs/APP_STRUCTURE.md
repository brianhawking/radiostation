# App Structure — Radio Station

## Navigation Model

The app has a single persistent shell with three top-level tabs. One tab is visible at a time. There is no nested navigation beyond what is described here.

```
App Shell
├── 01  Today's Set List
├── 02  Stations
└── 03  The Crates
```

Tab labels use zero-padded numbers as a deliberate visual identity choice (radio station dial / tracklist aesthetic).

---

## 01 — Today's Set List

**Recovery question:** What am I supposed to care about today?

### Concept

A manually curated daily scope. Not a task manager. Not synced from anywhere. The user chooses what goes on it each day. The list is intentionally small.

### Sections

| Section | Meaning |
|---|---|
| Must Play | The one to three things that have to happen today. |
| Should Play | Things that matter today but are not blockers. |
| Encore | Nice to get to, but genuinely optional. |
| Not Today | Visible parking lot — things explicitly deferred so they stop creating mental noise. |

"Not Today" is a first-class section, not a hidden archive. Making a deferral explicit reduces cognitive load.

### Item Fields (Phase 1 mock)

- Label (short text)
- Associated station (optional — links to a station by name)
- Section assignment

### Behaviors (Phase 1)

- Display sections with their items
- Items are static mock data
- No add/edit/reorder in Phase 1

---

## 02 — Stations

**Recovery question:** How do I get back into the mindset of this workstream?

### Concept

A station is an active or parked workstream. It is not a project management tool. It is a context container — a place to store the current state of a line of work so it can be resumed without reconstruction.

### Station List View

- Shows all stations
- Each station card shows: name, status (active/parked), and last-updated date
- Stations are grouped or sorted by status (active first)

### Station Detail View

A station detail contains five sub-sections, shown in the center "Now Playing" console:

| Sub-section | Data field | Purpose |
|---|---|---|
| Where's My Head At | `mindsetNote` | A brief honest note on current emotional/mental state — confidence, anxiety, avoidance, energy. The primary re-entry section. |
| Current Signal | `whereILeftOff` | A factual snapshot of where the work actually is. What's done, what's in progress, what's stuck. |
| Open Loops | `openQuestions` | A list of unresolved questions or decisions. Called "Open Loops" not "Blockers" — these are things to hold in mind, not necessarily obstacles. |
| Decisions / Calls Made | `decisionsMade` | A log of decisions already settled, so they don't get re-litigated on re-entry. Each can have an optional date. |
| Next Useful Move | `nextMove` | One concrete next action. Not a full todo list — just the single move that would unstick the work. |

The right pane also shows:
- **Tune Back In** and **Park It** visual-only action buttons (Phase 2 will wire these)
- Station to-dos (`todos`) — read-only checklist
- **Last Parked** note (`parkNote`) — optional brief note written when the station was last parked

### Station File Structure (future Phase 2 model)

```
stations/
  my-station-name/
    station.md        # current state, decisions, open questions
    todos.md          # lightweight next-action list
    links.md          # relevant links
    park-notes/       # dated parking snapshots
      2026-05-15.md
```

### Station Statuses

| Status | Meaning |
|---|---|
| Active | Currently being worked on |
| Parked | Paused with context saved |

No "completed" or "cancelled" in Phase 1. Stations don't die — they park.

### Behaviors (Phase 1)

- Three-column layout: channel list left, Now Playing console center, station tools right
- Right column collapses (hidden) below 1280px
- Clicking a station in the channel list updates the center and right panes in place — no navigation, no back button
- Center pane shows a neutral prompt when no station is selected
- Center pane renders all five context modules for the selected station
- Right pane shows Tune Back In + Park It buttons (visual only), todos, and optional park note
- No add/edit in Phase 1; all action buttons are decorative

---

## 03 — The Crates

**Recovery question:** How do I find that one weird thing again?

### Concept

A search-first store for one-off reusable knowledge. Not a wiki. Not a knowledge base. It should feel like a record crate — you flip through it fast and find what you're looking for.

### Item Types

| Type | Example |
|---|---|
| How-To | "How to reset the dev database" |
| Command | `git log --oneline --graph --all` |
| Link | A URL with a short description of why it matters |
| Reminder | "The staging server needs a VPN connection" |
| Process | A short multi-step procedure |
| Prompt | A reusable AI prompt template with `[PLACEHOLDER]` markers |
| Note | Anything else |

### Item Fields (Phase 1 mock)

- Title
- Type tag
- Summary (short description shown on the card)
- Keywords/tags (for filtering and future search)
- Optional: associated station name

### Behaviors (Phase 1)

- Display a list of crate items
- Each card shows: title, type tag, summary, keywords/tags, and optional station association
- Filter by type tag
- Search bar is functional: filters items client-side by title, summary, type, and tags
- Clicking a card shows a selected/hover state only — no navigation to a detail view
- Full crate item detail view is Phase 2
- No add/edit in Phase 1

---

## Global Shell

- App name: **Radio Station**
- Tagline: *Get back in the groove.*
- Three tabs always visible
- Active tab is visually distinguished
- Dark theme throughout (radio-console inspired)
- No user account UI, no settings screen in Phase 1
