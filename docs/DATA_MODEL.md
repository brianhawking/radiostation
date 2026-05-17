# Data Model — Radio Station

## Phase 1 Note

Phase 1 is a static UI prototype. There is no persistence layer. All data is hardcoded mock data in the frontend. This document defines the logical data model so that mock data is realistic and Phase 2 storage can be built to match.

---

## Entities

### SetListItem

Represents one item on Today's Set List.

```
SetListItem {
  id:         string        // unique identifier
  label:      string        // short display text
  section:    SetListSection
  stationId:  string | null // optional link to a Station
}

SetListSection = "must-play" | "should-play" | "encore" | "not-today"
```

### Station

Represents one workstream context container.

```
Station {
  id:            string
  name:          string
  status:        StationStatus
  lastUpdated:   string
  mindsetNote:   string | null  // "Where's My Head At" — personal re-entry note
  whereILeftOff: string         // "Current Signal" — factual last state of the work
  openQuestions: Question[]     // "Open Loops"
  decisionsMade: Decision[]     // "Decisions / Calls Made"
  nextMove:      string         // "Next Useful Move" — one concrete re-entry action
  todos:         Todo[]         // "Up Next" — station-specific task queue
  parkNote:      string | null  // brief note written when station was last parked
}

StationStatus = "active" | "parked"

Question {
  id:   string
  text: string
}

Decision {
  id:   string
  text: string
  date: string | null
}

Todo {
  id:   string
  text: string
}
```

All Station fields are displayed in Phase 1 UI:
- `mindsetNote` — "Where's My Head At". A brief emotional/mindset note. Captures how the user was feeling about the workstream — blocked, confident, uncertain — not the factual last state. Renders as the primary re-entry module (first card) in the station console.
- `whereILeftOff` — "Current Signal". Factual snapshot of where the work is.
- `openQuestions` — "Open Loops". Unresolved questions to hold in mind.
- `decisionsMade` — "Decisions / Calls Made". Settled decisions with optional dates.
- `nextMove` — "Next Useful Move". One concrete action displayed as an amber callout.
- `todos` — "Up Next". Displayed in the right rail as a read-only checklist.
- `parkNote` — "Last Parked". Optional note shown in the right rail. Active stations have `null`; parked stations carry a brief note from when they were last parked.

### CrateItem

Represents one piece of reusable knowledge in The Crates.

```
CrateItem {
  id:        string
  title:     string
  type:      CrateItemType
  summary:   string         // short description shown on the card
  tags:      string[]       // keywords for filtering and future search
  body:      string         // full content for Phase 2 detail view
  stationId: string | null  // optional association
}

CrateItemType = "how-to" | "command" | "link" | "reminder" | "process" | "prompt" | "note"
```

---

## Relationships

- A `SetListItem` may reference a `Station` by `stationId` (optional).
- A `CrateItem` may reference a `Station` by `stationId` (optional).
- Stations do not reference Set List items or Crate items directly.
- All relationships are soft (by ID) — there is no foreign key enforcement in Phase 1.

---

## Phase 2 Storage Model (planned, not built)

Each entity maps to local Markdown files:

| Entity | Storage path |
|---|---|
| SetListItem | `setlist/YYYY-MM-DD.md` (one file per day, sections as headings) |
| Station | `stations/<slug>/station.md` |
| Station todos | `stations/<slug>/todos.md` |
| Station links | `stations/<slug>/links.md` |
| Station park notes | `stations/<slug>/park-notes/YYYY-MM-DD.md` |
| CrateItem | `crates/<slug>.md` (one file per item, type as frontmatter) |

Frontmatter will carry structured fields (id, type, stationId, dates). Body is Markdown.

---

## Markdown Export Format

Markdown is generated on demand from the live JSON state. It is never stored back or parsed. The format is intentionally readable as plain text — suited for pasting into AI tools, notes apps, or documentation.

### Set List export

```markdown
# Today's Set List
MON · MAY 11, 2026

## ⚡ Must Play
- [x] Item label  _(Station Name)_
- [ ] Item label

## ★ Should Play
- [ ] Item label

## ↻ Encore
...

## ⊘ Not Today
...
```

- Date is formatted from `new Date()` at time of copy
- Sections with no items are omitted
- Station name suffix is omitted if `stationId` is null

### Station export

```markdown
# Station Name
Status: Active · Updated May 11

---

## Where's My Head At
[mindsetNote]

## Current Signal
[whereILeftOff]

## Open Loops
- question text
- question text

## Decisions / Calls Made
- decision text _(date)_

## Next Useful Move
[nextMove]

---

## Up Next
- [ ] todo text
- [x] todo text

_Last parked: [parkNote]_
```

- Sections with no content are omitted (`mindsetNote` is nullable; empty `openQuestions` or `decisionsMade` are skipped)
- `todos` block is preceded by `---` separator
- `parkNote` only rendered if present

### CrateItem export

```markdown
# Item Title
Type: command · Tags: #tag · #tag

Item summary text.

---

Full body content if present.

---

_Associated with: Station Name_
```

- Tags formatted as `#tag` joined with ` · `
- Body block omitted if `body` is empty
- Station association omitted if `stationId` is null

---

## Mock Data Spec

Phase 1 mock data should be realistic and representative. Guidelines:

- 3–5 items per Set List section (not all sections need items); track numbers are global across the full list
- 4–6 stations total (mix of active and parked)
- Each station should have populated content in all sub-sections: `mindsetNote`, `whereILeftOff`, `openQuestions`, `decisionsMade`, `nextMove`, 2–4 `todos`, and a `parkNote` (parked stations only; active stations get `null`)
- 14–17 crate items covering a range of types, including 4–5 prompt template items
- Each crate item needs a realistic summary (1–2 sentences) and 2–4 tags
- Prompt items must include actual template body text using `[PLACEHOLDER]` markers (for Phase 2 detail view); body text is not shown on Phase 1 cards
- Station names should feel like real workstreams (not "Station 1", "Station 2")
- Crate items should feel like real one-off knowledge
