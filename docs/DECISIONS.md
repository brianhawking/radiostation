# Decisions — Radio Station

Key architectural and product decisions made during development.

---

## JSON stays as app state; Markdown is export-only

**Decision:** localStorage stores JSON. Markdown is generated on demand and never stored or parsed back.

**Why:** Bidirectional Markdown sync adds significant complexity (parsing, conflict resolution, schema drift). For this tool's use case — personal context recovery — the export direction is always outward: copy to AI, paste into a doc, share as text. Keeping JSON as the source of truth means the data model stays clean and predictable.

**Implication:** There is no "import from Markdown" flow. If a user edits exported Markdown, those edits are not reflected in the app. This is a deliberate trade-off.

---

## Section picker (not drag-and-drop) for moving Set List items

**Decision:** Set List items are moved between sections via a dropdown picker, not drag-and-drop.

**Why:** Drag-and-drop requires either a heavy dependency (dnd-kit, react-beautiful-dnd) or significant custom logic. The section picker is simpler, keyboard-accessible, and sufficient for a personal tool with a small number of items per section.

---

## Seed-on-first-load with an idempotent flag

**Decision:** On first load, mock data is written to localStorage and a `radiostation:seeded` flag is set. Subsequent loads read from localStorage.

**Why:** Lets new installs start with realistic data without permanently hardcoding it. The flag prevents re-seeding on every reload, which would wipe user changes.

**Caveat:** To reset to mock data, clear localStorage. No in-app reset flow exists yet.

---

## Two-accent color system

**Decision:** Two distinct accent roles: purple (`rs-accent`, `#7c6af5`) for navigation/structure; amber (`rs-amber`, `#e8961e`) for energy/priority.

**Why:** Early prototypes used amber everywhere, which made priority signals blend into chrome. Splitting by semantic role — structure vs energy — makes the UI scannable at a glance. Purple anchors the app shell; amber draws attention to what matters now.

---

## No persistence in Phase 1

**Decision:** Phase 1 is entirely hardcoded mock data. No localStorage, no filesystem, no server.

**Why:** Validating the UI layout, vocabulary, and information architecture is the goal of Phase 1. Adding persistence in the same phase would require defining a data contract, handling schema changes, and dealing with stale state — all of which slow down iteration on the core UX.

---

## localStorage as Phase 2 persistence (not filesystem)

**Decision:** Phase 2 uses `localStorage` rather than filesystem access via Electron/Tauri.

**Why:** Filesystem access requires either an Electron/Tauri wrapper or a local server — both add significant setup overhead. localStorage is sufficient to prove out the persistence model and make the app actually usable day-to-day. Filesystem migration is deferred to a future phase.

---

## `checked?: boolean` (optional) rather than updating all mock data

**Decision:** The `checked` field on `SetListItem` and `Todo` is typed as `checked?: boolean` rather than required.

**Why:** Mock data was written before checkboxes were functional. Making the field optional avoids updating 25+ mock items and treats `undefined` as `false` throughout, which is the correct default behavior.
