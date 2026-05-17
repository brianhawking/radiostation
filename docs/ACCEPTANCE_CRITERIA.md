# Acceptance Criteria — Radio Station Phase 1

These criteria define what "done" means for the Phase 1 static UI prototype. All criteria must be met before Phase 1 is considered complete.

---

## Global Shell

- [x] App renders with the name "Radio Station" visible in the header
- [x] A tagline is displayed in the header
- [x] Three tabs are visible: "01 Today's Set List", "02 Stations", "03 The Crates"
- [x] Clicking each tab switches the content area to that tab's view
- [x] The active tab is visually distinguished from inactive tabs
- [x] Dark theme is applied globally (no white/light backgrounds)
- [x] App is usable at a minimum width of 1000px without layout breakage
- [x] A Now Playing strip is fixed at the bottom and reflects the selected station

---

## 01 — Today's Set List

- [x] The Set List tab renders when selected
- [x] Four sections are displayed: Must Play, Should Play, Encore, Not Today
- [x] Each section has at least one mock item
- [x] Section headings are visually distinct from item labels
- [x] Items in "Not Today" are visually de-emphasized compared to other sections
- [x] Items that have an associated station display a station tag or indicator
- [x] The current date is displayed on the screen

---

## 02 — Stations

- [x] The Stations tab renders when selected
- [x] The screen uses a three-column layout: channel list left, Now Playing console center, station controls right
- [x] A list of at least 4 mock stations is displayed in the left pane
- [x] Each station row shows: name, status (active/parked), and last-updated date
- [x] Active stations are visually distinguishable from parked stations
- [x] When no station is selected, the center pane shows a neutral prompt
- [x] Clicking a station updates the center pane with that station's detail
- [x] The selected station is visually highlighted in the left pane
- [x] Station detail shows a "Now Playing" header card with: station name, status, updated date, and a status line
- [x] Station detail displays "Where's My Head At" from `mindsetNote` as the primary re-entry module
- [x] Station detail displays "Current Signal" (factual last state) with mock content
- [x] Station detail displays "Open Loops" with at least one mock item
- [x] Station detail displays "Decisions / Calls Made" with at least one mock item
- [x] Station detail displays "Next Useful Move" as an amber callout
- [x] Right rail shows "Station Controls" with visual-only Tune Back In and Park It buttons
- [x] Right rail shows "Up Next" todo list from station mock data
- [x] Right rail shows "Last Parked" note when present in mock data

---

## 03 — The Crates

- [x] The Crates tab renders when selected
- [x] At least 10 mock crate items are displayed
- [x] Each crate item shows: type tag, title, summary, and keywords/tags
- [x] Items of at least four different types are present in mock data
- [x] A search bar is present and filters items by title, summary, type, and tags
- [x] Filter chips are displayed for each item type plus "all"
- [x] Clicking a filter chip filters the displayed items to that type
- [x] "All" filter chip shows all items
- [x] A "Recently Found" section shows the first 4 items when not searching or filtering
- [x] A "Browse Crates" grid shows category tiles with type icons and item counts
- [x] Items are legible and scannable at a glance

---

---

## Phase 2 — Local Persistence

- [x] Data survives page reloads (localStorage)
- [x] Mock data is seeded on first load; subsequent reloads use saved state
- [x] Where's My Head At is inline-editable and persists
- [x] Current Signal is inline-editable and persists
- [x] Next Useful Move is inline-editable and persists
- [x] Park It updates station status to parked and stores a park note
- [x] Tune Back In updates station status to active
- [x] Station Controls rail shows context-appropriate button (Park It for active, Tune Back In for parked)
- [x] Set List checkboxes are functional and persist
- [x] Set List items can be added to any section
- [x] Set List items can be deleted
- [x] Set List items can be moved between sections
- [x] New stations can be added via inline form in channel list
- [x] Crate items can be added via "+ Add to Crates" form
- [x] Crate items can be deleted

---

## Phase 3 — Markdown Export

- [x] "Copy as Markdown" button in SetListScreen header copies full set list as Markdown
- [x] Copy icon in NOW PLAYING card copies station context as Markdown
- [x] Copy icon on CrateCard hover copies crate item as Markdown
- [x] Copy feedback: button/icon shows "Copied!" or checkmark for 1500ms after copy
- [x] Exported Markdown includes a date header (set list) or status line (station)
- [x] Exported set list groups items by section with correct section headings and icons
- [x] Exported station includes all populated modules (skips empty ones)
- [x] Exported crate item includes type, tags, summary, and body if present
- [x] `sample-data/` directory contains representative exported Markdown files

---

## Non-Criteria for Phase 1

The following are explicitly out of scope and should NOT be built in Phase 1:

- Adding, editing, or deleting any items
- Persisting any data between page reloads
- Crate item detail view (cards are self-contained in Phase 1)
- Any form of user authentication
- Any external API calls
- Any AI features
- Mobile layout optimization
- Settings or preferences screen
