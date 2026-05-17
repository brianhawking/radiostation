# CLAUDE.md — Radio Station

This file is the source of truth for how Claude should approach work on this project.
Read this before writing any code or making any suggestions.

---

## What This Project Is

Radio Station is a local-first personal context recovery app.

It has three modes:
1. **Today's Set List** — What am I supposed to care about today?
2. **Stations** — How do I get back into the mindset of this workstream?
3. **The Crates** — How do I find that one weird thing again?

This is a personal tool, built for one user, with an ADHD-friendly design philosophy.
It is not a productivity dashboard, wiki, task manager, or team tool.

---

## Current Phase

**Phase 1 — Static UI Prototype**

- React + Vite + TypeScript + Tailwind CSS
- No persistence layer. All data is hardcoded mock data.
- No backend. No database. No external APIs.
- No AI features yet.
- Target: desktop web, minimum 900px width.

---

## Planning Docs

All product decisions live in `/docs`. Read these before working on any feature.

| File | Contents |
|---|---|
| `docs/PRODUCT_BRIEF.md` | What the product is and why it exists |
| `docs/USER_PROBLEMS.md` | The specific problems it solves |
| `docs/APP_STRUCTURE.md` | Navigation model and screen-by-screen breakdown |
| `docs/DATA_MODEL.md` | Entity definitions and mock data spec |
| `docs/UI_SPEC.md` | Visual design direction, color palette, layout sketches, component list |
| `docs/ACCEPTANCE_CRITERIA.md` | What "done" means for Phase 1 |
| `docs/BUILD_PLAN.md` | Ordered build steps for Phase 1 and rough Phase 2 outline |

---

## Hard Rules

- **Do not add persistence** until Phase 2 is explicitly started.
- **Do not add AI features** until Phase 3 is explicitly started.
- **Do not add server-side code** in Phase 1.
- **Do not add mobile layout optimization** in Phase 1.
- **Do not add settings, accounts, or preferences** in Phase 1.
- **Do not build add/edit/delete flows** in Phase 1 — data is read-only mock data.
- **Do not use shame-based language** in UI copy ("overdue", "missed", "behind", "failed").
- **Do not pull in heavy dependencies** without checking first. Keep the stack simple.

---

## Style Rules

- Dark theme only. No light mode in Phase 1.
- Amber/gold (`#e8b84b`) is the primary accent color.
- Near-black backgrounds (`#111`, `#1a1a1a`).
- Warm off-white text (`#f0ece4`).
- Monospace font for code/commands; humanist sans-serif for prose.
- Tab labels: zero-padded numbers + name (e.g., "01 Today's Set List").
- Section headings: horizontal rule style, uppercase, secondary text color.
- Terminology must match the product vocabulary exactly — see below.

---

## Vocabulary (do not change these terms)

| Term | Do not substitute with |
|---|---|
| Station | Project, workspace, task group |
| Today's Set List | Today's tasks, daily list, to-do list |
| The Crates | Knowledge base, wiki, notes |
| Must Play | High priority, P1 |
| Should Play | Medium priority, P2 |
| Encore | Low priority, nice to have |
| Not Today | Deferred, skipped, backlog |
| Parked | Paused, on hold, inactive |
| Active | In progress, open |
| Where I Left Off | Current state, status |
| Next Useful Move | Next action, next step |
| Open Questions | Blockers, issues |
| Decisions Made | Resolved, closed |

---

## Code Conventions

- TypeScript strict mode.
- Components in `src/components/`.
- Screens in `src/screens/`.
- Mock data in `src/data/mockData.ts`.
- Types in `src/types/`.
- One component per file. File name matches component name.
- No `any` types.
- No inline styles — use Tailwind classes.

---

## What to Check Before Suggesting Anything

1. Does the planning doc support this feature being in Phase 1?
2. Does it match the vocabulary in this file?
3. Does it fit the stack (React + Vite + TypeScript + Tailwind, no backend)?
4. Does it violate any of the hard rules above?

If any answer is no, say so before proceeding.
