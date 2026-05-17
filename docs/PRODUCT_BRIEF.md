# Product Brief — Radio Station

## One-Line Description

Radio Station is a local-first personal context recovery app that helps you re-enter workstreams, know what matters today, and find one-off knowledge without reconstructing everything from memory.

## Tagline

*Get back in the groove.*

## The Problem

Knowledge work is full of interruptions. When you return to a workstream after switching away — even for an hour — you often have no fast way to reconstruct:

- Where you left off
- What decisions were already made
- What was open and unresolved
- What the next useful move actually is

Generic productivity tools (task managers, wikis, note apps) don't solve this. They require discipline to maintain, grow into overwhelming systems, and surface everything at once instead of what matters right now.

## The Solution

Radio Station organizes work into three distinct mental modes, each answering a specific recovery question:

| Mode | Question |
|---|---|
| Today's Set List | What am I supposed to care about today? |
| Stations | How do I get back into the mindset of this workstream? |
| The Crates | How do I find that one weird thing again? |

Each mode is scoped, opinionated, and designed to stay out of your way.

## Private Product Truth

Radio Station is built first as an ADHD-friendly context recovery tool.

It is designed to help a person who:
- Has many active workstreams competing for attention
- Loses the thread when switching contexts
- Needs to park work cleanly before stepping away
- Gets overwhelmed when every open loop is visible at once
- Avoids tools that use shame-based productivity language ("overdue", "missed", "behind")

The app should make it easy to resume — not easy to feel bad about not resuming.

## Public Framing

Radio Station is a local-first workstream re-entry tool that helps capture decision context, next actions, and reusable knowledge so work can resume faster after interruptions and task switching.

## Hard Constraints

- Local-first. No server, no database, no accounts.
- No cloud sync. No collaboration. No analytics.
- No external APIs in Phase 1. No AI integration in Phase 1.
- Not a generic productivity dashboard.
- Not a full knowledge base or wiki.
- Not a calendar. Not a Jira replacement.
- Markdown files are the eventual storage model, not a database.

## Phases

### Phase 1 — Static UI Prototype
A working visual prototype with mock data. No persistence. Validates layout, navigation, and vocabulary before any storage logic is built.

### Phase 2 — Local Persistence (planned, not scoped yet)
Read and write local Markdown files. Each station becomes a folder. The Crates become a folder of Markdown files. Today's Set List becomes a daily Markdown file.

### Phase 3+ — TBD
Possible: local search index, AI-assisted context recovery, quick-capture flows.
