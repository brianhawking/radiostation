// The three top-level tabs
export type Tab = 'setlist' | 'stations' | 'crates'

// Today's Set List
export type SetListSection = 'must-play' | 'should-play' | 'encore' | 'not-today'

export interface SetListItem {
  id: string
  label: string
  section: SetListSection
  stationId: string | null   // optional link to a Station
  checked?: boolean
}

// Stations
export type StationStatus = 'active' | 'parked'

export interface Question {
  id: string
  text: string
}

export interface Decision {
  id: string
  text: string
  date: string | null
}

export interface Todo {
  id: string
  text: string
  checked?: boolean
}

export interface Station {
  id: string
  name: string
  status: StationStatus
  lastUpdated: string          // human-readable, e.g. "May 17"
  mindsetNote: string | null   // "Where's My Head At" — personal re-entry note
  whereILeftOff: string        // "Current Signal" — factual state of the work
  openQuestions: Question[]    // "Open Loops"
  decisionsMade: Decision[]    // "Decisions / Calls Made"
  nextMove: string             // one short re-entry cue
  todos: Todo[]
  parkNote: string | null      // brief note written when the station was last parked
}

// The Crates
export type CrateItemType = 'how-to' | 'command' | 'link' | 'reminder' | 'process' | 'prompt' | 'note'

export interface CrateItem {
  id: string
  title: string
  type: CrateItemType
  summary: string              // short description shown on the card
  tags: string[]               // keywords for search and filtering
  body: string                 // full content for Phase 2 detail view
  stationId: string | null     // optional association with a Station
}
