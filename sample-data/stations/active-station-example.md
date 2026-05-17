# Radio Station
Status: Active · Updated May 11

---

## Where's My Head At
Feeling good about the direction — the core data model is locked in and Phase 2 is working. Phase 3 is the fun part.

## Current Signal
Phase 2 complete: localStorage persistence, inline editing, Park It / Tune Back In, todo checkboxes, add/delete flows for all three screens. Phase 3 in progress: markdown.ts and useCopy.ts written, adding copy button affordances to UI.

## Open Loops
- Does the Markdown export format need a version header for future parsing?
- Should CrateCard copy include the body field if it exists?

## Decisions / Calls Made
- JSON stays as app state; Markdown is export/context format only _(May 8)_
- Section picker (not drag-and-drop) for moving Set List items _(May 6)_
- Seed-on-first-load pattern with a `radiostation:seeded` flag _(May 5)_

## Next Useful Move
Wire copy buttons into the three UI locations, then create sample-data files and update docs.

---

## Up Next
- [ ] Add copy button to SetListScreen header
- [ ] Add copy icon to NOW PLAYING card
- [x] Write markdown.ts conversion functions
- [x] Write useCopy hook
