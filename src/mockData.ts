import type { SetListItem, Station, CrateItem } from './types'

// ---------------------------------------------------------------------------
// Today's Set List
// ---------------------------------------------------------------------------

export const setListItems: SetListItem[] = [
  // Must Play
  { id: 'sl-1', label: 'Finish Phase 1 UI prototype', section: 'must-play', stationId: 'station-radio' },
  { id: 'sl-2', label: "Review Jordan's auth PR", section: 'must-play', stationId: null },

  // Should Play
  { id: 'sl-3', label: 'Draft API migration checklist', section: 'should-play', stationId: 'station-api' },
  { id: 'sl-4', label: 'Prep talking points for Thursday sync', section: 'should-play', stationId: null },
  { id: 'sl-5', label: 'Clear action items from last sprint retro', section: 'should-play', stationId: null },

  // Encore
  { id: 'sl-6', label: 'Read Tailwind v4 release notes', section: 'encore', stationId: null },
  { id: 'sl-7', label: 'Update personal notes from last standup', section: 'encore', stationId: null },

  // Not Today
  { id: 'sl-8', label: 'Refactor the auth flow', section: 'not-today', stationId: null },
  { id: 'sl-9', label: 'Rewrite onboarding documentation', section: 'not-today', stationId: null },
  { id: 'sl-10', label: 'Submit Q2 expense receipts', section: 'not-today', stationId: null },
]

// ---------------------------------------------------------------------------
// Stations
// ---------------------------------------------------------------------------

export const stations: Station[] = [
  {
    id: 'station-radio',
    name: 'Radio Station app',
    status: 'active',
    lastUpdated: 'May 17',
    mindsetNote: 'Feeling good — clear direction, clean docs. Slightly anxious about getting the Tailwind config right but mostly confident. Ready to build.',
    whereILeftOff:
      'Phase 1 docs are locked and approved. About to start the implementation. Stack is React + Vite + TypeScript + Tailwind. Split-pane layout for Stations is confirmed. Functional search in The Crates is approved.',
    openQuestions: [
      { id: 'q-r-1', text: 'Should the Stations left pane have a fixed width or be resizable in Phase 2?' },
      { id: 'q-r-2', text: 'Does the Crate card grid need a third column at very wide viewports?' },
    ],
    decisionsMade: [
      { id: 'd-r-1', text: 'Dark theme only for Phase 1', date: '2026-05-15' },
      { id: 'd-r-2', text: 'No URL router — useState only for navigation', date: '2026-05-16' },
      { id: 'd-r-3', text: 'System fonts in Phase 1, no external font packages', date: '2026-05-17' },
      { id: 'd-r-4', text: 'Crates search is functional in Phase 1 (client-side, mock data only)', date: '2026-05-17' },
    ],
    nextMove: 'Start the Vite scaffold and get the app shell rendering with all three tabs.',
    todos: [
      { id: 't-r-1', text: 'Scaffold Vite project and configure Tailwind' },
      { id: 't-r-2', text: 'Write types and mock data' },
      { id: 't-r-3', text: 'Build app shell and tab navigation' },
      { id: 't-r-4', text: 'Build all three screens' },
    ],
    parkNote: null,
  },
  {
    id: 'station-api',
    name: 'API migration',
    status: 'active',
    lastUpdated: 'May 14',
    mindsetNote: 'A bit stuck. The /events endpoint is the gnarly part and there is some avoidance happening. Confident once I actually start it — the pattern is probably the same as /auth.',
    whereILeftOff:
      'Finished mapping the old endpoints to the new schema. The /users and /auth routes are done. Still need to handle /events — the payload format changed and webhook signatures are different in v2.',
    openQuestions: [
      { id: 'q-a-1', text: 'Does the v2 API support batch requests for /events?' },
      { id: 'q-a-2', text: 'What is the official sunset date for v1 endpoints?' },
      { id: 'q-a-3', text: 'Does the webhook signature format change in v2, or just the payload shape?' },
    ],
    decisionsMade: [
      { id: 'd-a-1', text: 'Use v2 API for all new feature work immediately', date: '2026-05-10' },
      { id: 'd-a-2', text: 'Keep v1 adapter layer until Q3 migration is complete', date: '2026-05-10' },
    ],
    nextMove: 'Map out the /events endpoint changes and check v2 docs for batch request support.',
    todos: [
      { id: 't-a-1', text: 'Map /events endpoint changes against v2 schema' },
      { id: 't-a-2', text: 'Check v2 batch request support in docs' },
      { id: 't-a-3', text: 'Update webhook handler for new signature format' },
      { id: 't-a-4', text: 'Write migration checklist for the team' },
    ],
    parkNote: null,
  },
  {
    id: 'station-roadmap',
    name: 'Q3 roadmap',
    status: 'parked',
    lastUpdated: 'May 9',
    mindsetNote: 'Frustrated. The engineering/product conflict feels intractable right now. Need to go into the resolution meeting with a clear frame or it will just be the same fight again.',
    whereILeftOff:
      'Gathered input from all three team leads. Engineering wants to prioritize platform stability; Product wants to push the new onboarding flow. There is a direct conflict that needs resolution before the doc can go to stakeholders.',
    openQuestions: [
      { id: 'q-ro-1', text: 'Does the onboarding flow ship before or after the platform stability work?' },
      { id: 'q-ro-2', text: 'Is the mobile team included in this roadmap cycle?' },
    ],
    decisionsMade: [
      { id: 'd-ro-1', text: 'Q3 theme: "Stability and trust"', date: '2026-05-06' },
      { id: 'd-ro-2', text: 'No new feature bets until the top three bugs are resolved', date: '2026-05-06' },
    ],
    nextMove: 'Schedule a 30-minute conflict resolution with Engineering and Product leads.',
    todos: [
      { id: 't-ro-1', text: 'Schedule conflict resolution meeting' },
      { id: 't-ro-2', text: 'Draft initial roadmap document after meeting' },
    ],
    parkNote: 'Parked after team leads sync — conflict still live. Come back with a clear framing question or it will just be the same fight.',
  },
  {
    id: 'station-wiki',
    name: 'Team wiki cleanup',
    status: 'parked',
    lastUpdated: 'Apr 30',
    mindsetNote: 'Low energy on this one. Important but not urgent and the scope feels endless. Good to park it — coming back fresh will be better than grinding through it tired.',
    whereILeftOff:
      'Audited the top-level structure. About 40% of pages are stale or duplicated. The biggest problem is the Processes section — three conflicting versions of the deploy runbook exist side by side.',
    openQuestions: [
      { id: 'q-w-1', text: 'Who owns the deploy runbook going forward?' },
      { id: 'q-w-2', text: 'Should stale pages be archived or deleted?' },
    ],
    decisionsMade: [
      { id: 'd-w-1', text: 'Archive stale pages, do not delete them — move to /archive section', date: '2026-04-28' },
    ],
    nextMove: 'Consolidate the three deploy runbook versions into one canonical doc and assign an owner.',
    todos: [
      { id: 't-w-1', text: 'Consolidate deploy runbook versions' },
      { id: 't-w-2', text: 'Assign page owners for Processes section' },
      { id: 't-w-3', text: 'Archive stale top-level pages' },
    ],
    parkNote: 'Parked mid-audit. Priority list for the Processes section exists on paper, not in the doc yet. Start there next time.',
  },
  {
    id: 'station-dino',
    name: 'Side project: Dino',
    status: 'parked',
    lastUpdated: 'Mar 18',
    mindsetNote: 'Light and fun. No pressure on this one — pure tinkering. Good mental break project. Would enjoy coming back to it.',
    whereILeftOff:
      'Basic game loop is working. Sprite rendering and ground-tile collision detection are done. The difficulty curve ramps too fast around frame 300 — obstacle spawn rate needs tuning. Otherwise it is playable.',
    openQuestions: [
      { id: 'q-d-1', text: 'Should the high score persist via localStorage?' },
      { id: 'q-d-2', text: 'Add sound effects, or keep it silent for now?' },
    ],
    decisionsMade: [
      { id: 'd-d-1', text: 'Canvas-based rendering — no game engine', date: '2026-02-20' },
      { id: 'd-d-2', text: 'Mobile controls are out of scope for this version', date: '2026-03-01' },
    ],
    nextMove: 'Tune obstacle spawn rate — reduce the increase multiplier from 0.8x to 0.6x per 100 frames.',
    todos: [
      { id: 't-d-1', text: 'Tune obstacle spawn rate multiplier' },
      { id: 't-d-2', text: 'Add pause functionality' },
    ],
    parkNote: 'Parked after a good session. Spawn rate is the one thing. Everything else is solid.',
  },
]

// ---------------------------------------------------------------------------
// The Crates
// ---------------------------------------------------------------------------

export const crateItems: CrateItem[] = [
  {
    id: 'crate-1',
    title: 'Git pretty log',
    type: 'command',
    summary: 'A clean, colorized git log showing the graph, author, and relative date all on one line.',
    tags: ['git', 'log', 'terminal'],
    body: 'git log --oneline --graph --decorate --all --pretty=format:"%C(yellow)%h%Creset %C(green)%ar%Creset %C(bold blue)%an%Creset %s"',
    stationId: null,
  },
  {
    id: 'crate-2',
    title: 'Kill process on a port',
    type: 'command',
    summary: 'Find and kill whatever process is holding a given port. Useful when a dev server crashes and leaves the port occupied.',
    tags: ['terminal', 'port', 'process', 'network'],
    body: 'lsof -ti tcp:<PORT> | xargs kill',
    stationId: null,
  },
  {
    id: 'crate-3',
    title: 'Docker: prune stopped containers and dangling images',
    type: 'command',
    summary: 'Cleans up stopped containers and dangling images in one shot. Safe to run anytime to reclaim disk space.',
    tags: ['docker', 'cleanup', 'terminal', 'disk'],
    body: 'docker container prune -f && docker image prune -f',
    stationId: null,
  },
  {
    id: 'crate-4',
    title: 'Reset the dev database',
    type: 'how-to',
    summary: 'Completely wipe and reseed the local development database. Use this when migrations are in a broken state.',
    tags: ['database', 'dev', 'migrations', 'reset'],
    body: '1. Stop the dev server\n2. Run: npm run db:reset\n3. Run: npm run db:seed\n4. Restart the server\n\nNote: This deletes all local data.',
    stationId: 'station-api',
  },
  {
    id: 'crate-5',
    title: 'Generate a self-signed SSL cert for local dev',
    type: 'how-to',
    summary: 'Create a locally-trusted SSL certificate using mkcert. Required for testing anything that needs HTTPS on localhost.',
    tags: ['ssl', 'https', 'local', 'mkcert', 'cert'],
    body: 'mkcert -install\nmkcert localhost 127.0.0.1 ::1',
    stationId: null,
  },
  {
    id: 'crate-6',
    title: 'Internal API v2 docs',
    type: 'link',
    summary: 'The internal Confluence page for the v2 API. Includes endpoint reference, auth flow, and the migration guide from v1.',
    tags: ['api', 'docs', 'v2', 'reference', 'confluence'],
    body: 'https://internal.confluence.example/api-v2-docs',
    stationId: 'station-api',
  },
  {
    id: 'crate-7',
    title: 'Staging environment dashboard',
    type: 'link',
    summary: 'Datadog dashboard for the staging environment. Shows request rates, error rates, and p99 latency by endpoint.',
    tags: ['staging', 'monitoring', 'datadog', 'metrics'],
    body: 'https://app.datadoghq.com/dashboard/staging-env',
    stationId: null,
  },
  {
    id: 'crate-8',
    title: 'Staging needs VPN',
    type: 'reminder',
    summary: 'The staging environment is behind the corporate VPN. If requests are timing out or returning 403s, check VPN first.',
    tags: ['staging', 'vpn', 'network', 'access'],
    body: 'Connect to the corp VPN before hitting any staging endpoints or opening the staging dashboard.',
    stationId: null,
  },
  {
    id: 'crate-9',
    title: 'Personal token required for internal npm packages',
    type: 'reminder',
    summary: 'Internal npm packages require a personal access token in ~/.npmrc. The CI token does not work for local installs.',
    tags: ['npm', 'token', 'packages', 'auth', 'local'],
    body: 'Add to ~/.npmrc:\n//npm.internal.example/:_authToken=${NPM_TOKEN}\n\nSet NPM_TOKEN in your shell profile.',
    stationId: null,
  },
  {
    id: 'crate-10',
    title: 'Deploy to staging: checklist',
    type: 'process',
    summary: 'End-to-end steps to deploy a branch to the staging environment. Takes about 10 minutes including smoke testing.',
    tags: ['deploy', 'staging', 'checklist', 'ci'],
    body: '1. Merge PR to the staging branch\n2. CI pipeline runs automatically (~5 min)\n3. Check Datadog for any error spike\n4. Smoke test: login, create a record, verify the API response\n5. Post in #deployments Slack channel',
    stationId: null,
  },
  {
    id: 'crate-11',
    title: 'PR review checklist',
    type: 'process',
    summary: 'What to check before approving a pull request. Covers correctness, test coverage, and readability.',
    tags: ['pr', 'review', 'checklist', 'git', 'code-quality'],
    body: '- Does it do what the description says?\n- Are there tests for the new behavior?\n- Are edge cases handled?\n- Is the code readable without requiring comments?\n- Does it introduce any new dependencies that need justification?',
    stationId: null,
  },
  {
    id: 'crate-12',
    title: 'Why we moved off Firebase',
    type: 'note',
    summary: 'Context for why the Firebase backend was replaced. Useful when people ask why we use the current stack.',
    tags: ['firebase', 'history', 'architecture', 'decisions'],
    body: 'Firebase was replaced in late 2024 due to:\n1. Cost at scale — reads/writes became expensive at 50k DAU\n2. No control over data residency, which blocked EU compliance\n3. Realtime sync was causing race conditions in the event model\n\nReplacement: Postgres + custom API.',
    stationId: null,
  },
  {
    id: 'crate-13',
    title: 'Explain this code',
    type: 'prompt',
    summary: 'Ask Claude to explain what a chunk of code does, at the right level of detail for a specific audience.',
    tags: ['explain', 'code-review', 'onboarding'],
    body: 'Explain the following code to [AUDIENCE: e.g. a new team member / a non-technical stakeholder / me as a refresher].\n\nFocus on:\n- What it does at a high level\n- Any non-obvious design choices\n- Anything I should watch out for when modifying it\n\n```\n[PASTE CODE HERE]\n```',
    stationId: null,
  },
  {
    id: 'crate-14',
    title: 'Write a PR description',
    type: 'prompt',
    summary: 'Generate a clear, structured pull request description from a summary of the changes made.',
    tags: ['pr', 'git', 'writing', 'code-review'],
    body: 'Write a pull request description for the following change.\n\nWhat changed:\n[DESCRIBE THE CHANGE IN 2–4 SENTENCES]\n\nWhy:\n[MOTIVATION — bug fix, feature request, tech debt, etc.]\n\nFormat it with:\n- A one-line summary at the top\n- A "What" section\n- A "Why" section\n- A "Testing" section (placeholder if unknown)\n- Any relevant notes for the reviewer',
    stationId: null,
  },
  {
    id: 'crate-15',
    title: 'Debug this error',
    type: 'prompt',
    summary: 'Walk through an error message step by step to identify root cause and likely fixes.',
    tags: ['debug', 'errors', 'troubleshooting'],
    body: 'I am seeing the following error and I am not sure what is causing it.\n\nError message:\n```\n[PASTE ERROR OR STACK TRACE]\n```\n\nContext:\n- What I was doing: [DESCRIBE ACTION]\n- Environment: [e.g. local dev / staging / production]\n- Recent changes: [ANY RELEVANT RECENT CHANGES]\n\nPlease explain what the error means, what is most likely causing it, and what I should check or try first.',
    stationId: null,
  },
  {
    id: 'crate-16',
    title: 'Write a technical one-pager',
    type: 'prompt',
    summary: 'Draft a concise technical proposal or decision doc for a new initiative or architectural change.',
    tags: ['writing', 'proposal', 'architecture', 'docs'],
    body: 'Write a one-page technical proposal for the following initiative.\n\nInitiative: [NAME / SHORT DESCRIPTION]\nProblem it solves: [1–3 SENTENCES]\nProposed approach: [BRIEF DESCRIPTION OF THE SOLUTION]\nAlternatives considered: [ANY ALTERNATIVES]\nOpen questions: [ANYTHING UNRESOLVED]\nAudience: [e.g. engineering team / stakeholders / both]\n\nKeep it under one page. Use plain language. Lead with the problem.',
    stationId: null,
  },
  {
    id: 'crate-17',
    title: 'Summarize a meeting',
    type: 'prompt',
    summary: 'Turn messy meeting notes into a clean summary with decisions, action items, and open questions.',
    tags: ['meetings', 'writing', 'summarize', 'notes'],
    body: 'Summarize the following meeting notes into a clean, shareable recap.\n\nMeeting notes:\n[PASTE RAW NOTES]\n\nOutput format:\n- **Date / attendees:** [if present in notes]\n- **What we covered:** 3–5 bullet points\n- **Decisions made:** list any explicit decisions\n- **Action items:** who is doing what by when (infer from context if not explicit)\n- **Open questions / parking lot:** anything unresolved\n\nBe concise. Do not editorialize.',
    stationId: null,
  },
]
