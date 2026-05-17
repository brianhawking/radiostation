import type { Station, SetListItem, CrateItem } from './types'
import { stations as mockStations, setListItems as mockSetListItems, crateItems as mockCrateItems } from './mockData'

const KEY = {
  stations: 'radiostation:stations',
  setlist:  'radiostation:setlist',
  crates:   'radiostation:crates',
  seeded:   'radiostation:seeded',
} as const

function parse<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function seed() {
  localStorage.setItem(KEY.stations, JSON.stringify(mockStations))
  localStorage.setItem(KEY.setlist,  JSON.stringify(mockSetListItems))
  localStorage.setItem(KEY.crates,   JSON.stringify(mockCrateItems))
  localStorage.setItem(KEY.seeded,   'true')
}

export function loadAll(): {
  stations: Station[]
  setListItems: SetListItem[]
  crateItems: CrateItem[]
} {
  if (!localStorage.getItem(KEY.seeded)) seed()
  return {
    stations:     parse<Station[]>(KEY.stations, mockStations),
    setListItems: parse<SetListItem[]>(KEY.setlist, mockSetListItems),
    crateItems:   parse<CrateItem[]>(KEY.crates, mockCrateItems),
  }
}

export const saveStations  = (v: Station[])     => localStorage.setItem(KEY.stations, JSON.stringify(v))
export const saveSetList   = (v: SetListItem[])  => localStorage.setItem(KEY.setlist,  JSON.stringify(v))
export const saveCrates    = (v: CrateItem[])    => localStorage.setItem(KEY.crates,   JSON.stringify(v))
