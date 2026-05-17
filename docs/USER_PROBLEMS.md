# User Problems — Radio Station

This document captures the specific problems Radio Station is designed to solve.
These are the tests against which every feature decision should be evaluated.

## Primary User

A single person managing multiple active workstreams across personal and professional contexts. Prone to task-switching and interruption. Wants to resume work quickly without a long reconstruction overhead.

---

## Core Problems

### P1 — Context Loss After Switching

**Problem:** When I return to a workstream after switching away, I have no fast way to remember where I was, what I was thinking, or what the next move is.

**Current workarounds:** Digging through browser tabs, old notes, chat history, or just starting over.

**What Radio Station does:** Stations capture the "last parked state" of a workstream — notes, decisions, open questions, and next move — so re-entry takes seconds, not minutes.

---

### P2 — Everything Feels Equally Urgent

**Problem:** When I look at my task manager or project list, everything is visible at once. I can't tell what actually matters today versus what's just noise.

**Current workarounds:** Trying to re-prioritize on the fly. Avoiding the tool entirely.

**What Radio Station does:** Today's Set List is a manually curated daily scope. I choose what goes on it. Nothing is automatically pulled in. The list is small by design.

---

### P3 — Parking Work Is Lossy

**Problem:** When I have to stop mid-thought — for a meeting, end of day, unexpected interruption — I lose the thread. The next time I come back, I've forgotten what I was in the middle of.

**Current workarounds:** Leaving browser tabs open. Writing frantic notes in a scratch file. Hoping I remember.

**What Radio Station does:** In Phase 2, Stations will have a dedicated parking flow. A park note will capture the current state so the next session can start from there instead of from scratch. In Phase 1, parked context is represented as static mock data only.

---

### P4 — One-Off Knowledge Is Unfindable

**Problem:** I have useful knowledge scattered everywhere — a command I figured out six months ago, a process I documented once, a link I know I saved. I can never find it when I need it.

**Current workarounds:** Re-googling things I've already figured out. Grepping through random note files.

**What Radio Station does:** The Crates is a search-first store for one-off reusable knowledge. It is not a wiki. It is a fast retrieval surface for things I know I've captured.

---

### P5 — Productivity Tools Make Me Feel Behind

**Problem:** Most productivity tools surface overdue items, missed deadlines, and incomplete streaks. This creates anxiety that makes me less likely to open the tool at all.

**What Radio Station does:** There are no due dates, no streaks, no "overdue" labels. The vocabulary is deliberately neutral. A parked station is not a failure — it's a state.

---

## Non-Problems (Out of Scope)

These are real problems but Radio Station is not designed to solve them:

- Team coordination and task assignment
- Calendar management and time blocking
- Long-form document writing or knowledge base management
- Automated task capture from email, Slack, or other tools
- Time tracking
- Habit tracking or streaks
- Project management with dependencies and milestones
