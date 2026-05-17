# Radio Station

Personal context recovery app. Built for one user, ADHD-friendly.

Three modes:
- **Today's Set List** — What am I supposed to care about today?
- **Stations** — How do I get back into the mindset of this workstream?
- **The Crates** — How do I find that one weird thing again?

---

## Install

```
npm install
```

## Run locally

```
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build static output

```
npm run build
```

Output goes to `dist/`. Preview the build with:

```
npm run preview
```

---

## Stack

- React 18 + Vite
- TypeScript (strict)
- Tailwind CSS (dark theme, custom tokens)
- No backend. No database. No external APIs.

---

## Phase 1 — what's included

**Today's Set List**
- Four sections: Must Play, Should Play, Encore, Not Today
- Section icons and visual hierarchy
- Station tags on items that belong to a workstream
- Current date in header

**Stations**
- Three-column console: channel list / Now Playing / Station Controls
- Now Playing card with status line per station
- Five context modules: Where's My Head At, Current Signal, Open Loops, Decisions / Calls Made, Next Useful Move
- Right rail: Tune Back In + Park It buttons (visual only), Up Next todo list, Last Parked note
- Selected station reflected in the bottom Now Playing strip

**The Crates**
- 17 mock items across all 7 types: how-to, command, link, reminder, process, prompt, note
- Functional search (filters by title, summary, type, and tags)
- Type filter chips
- Recently Found section and Browse Crates category tiles

All data is hardcoded mock data. Nothing persists between reloads.

---

## Intentionally out of scope in Phase 1

- No add, edit, or delete flows
- No persistence between page reloads
- No user accounts or settings
- No mobile layout optimization (desktop-first, minimum ~1000px)
- No backend, server, or external API calls
- No AI features
- No crate item detail view (cards are self-contained)

## Phase 2 — what's included

- **Persistence** — all data saved to `localStorage`, survives page reloads
- **Inline editing** — Where's My Head At, Current Signal, Next Useful Move (⌘↵ to save, Esc to cancel)
- **Station lifecycle** — Park It (with note) and Tune Back In
- **Set List** — functional checkboxes, add items per section, delete items, move between sections
- **Stations** — add new stations via inline form in the channel list
- **Crates** — add and delete crate items

## Phase 3 — what's included

- **Markdown export** — copy any station, the full set list, or a crate item as Markdown to your clipboard
  - "Copy as Markdown" button in the Set List screen header
  - Copy icon in the NOW PLAYING card (Stations screen)
  - Copy icon on CrateCard hover (alongside delete)
- **Sample data** — `sample-data/` directory with representative exported Markdown files

Export is one-way only. Clipboard → AI tools, notes apps, or docs. Nothing is parsed back in.

---

Phase 4+ will consider filesystem persistence, quick capture, and AI-assisted context recovery.
