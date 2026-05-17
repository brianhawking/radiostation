import { useState, useEffect } from 'react'
import type { Tab, Station, SetListItem, SetListSection, CrateItem, CrateItemType } from './types'
import AppShell from './components/AppShell'
import SetListScreen from './screens/SetListScreen'
import StationsScreen from './screens/StationsScreen'
import CratesScreen from './screens/CratesScreen'
import { loadAll, saveStations, saveSetList, saveCrates } from './storage'

function newId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`
}

function todayLabel() {
  return new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('setlist')
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null)

  const [stations, setStations]         = useState<Station[]>(() => loadAll().stations)
  const [setListItems, setSetListItems] = useState<SetListItem[]>(() => loadAll().setListItems)
  const [crateItems, setCrateItems]     = useState<CrateItem[]>(() => loadAll().crateItems)

  useEffect(() => { saveStations(stations) },    [stations])
  useEffect(() => { saveSetList(setListItems) },  [setListItems])
  useEffect(() => { saveCrates(crateItems) },     [crateItems])

  // ── Station handlers ────────────────────────────────────────────────────────

  function updateStation(id: string, updates: Partial<Station>) {
    setStations(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s))
  }

  function addStation(name: string) {
    const station: Station = {
      id: newId('station'),
      name: name.trim(),
      status: 'active',
      lastUpdated: todayLabel(),
      mindsetNote: null,
      whereILeftOff: '',
      openQuestions: [],
      decisionsMade: [],
      nextMove: '',
      todos: [],
      parkNote: null,
    }
    setStations(prev => [...prev, station])
    setSelectedStationId(station.id)
  }

  // ── Set List handlers ───────────────────────────────────────────────────────

  function addSetListItem(label: string, section: SetListSection) {
    const item: SetListItem = {
      id: newId('sl'),
      label: label.trim(),
      section,
      stationId: null,
      checked: false,
    }
    setSetListItems(prev => [...prev, item])
  }

  function toggleSetListItem(id: string) {
    setSetListItems(prev => prev.map(i => i.id === id ? { ...i, checked: !i.checked } : i))
  }

  function deleteSetListItem(id: string) {
    setSetListItems(prev => prev.filter(i => i.id !== id))
  }

  function moveSetListItem(id: string, section: SetListSection) {
    setSetListItems(prev => prev.map(i => i.id === id ? { ...i, section } : i))
  }

  // ── Crate handlers ──────────────────────────────────────────────────────────

  function addCrateItem(data: { title: string; type: CrateItemType; summary: string; tags: string[] }) {
    const item: CrateItem = {
      id: newId('crate'),
      ...data,
      body: '',
      stationId: null,
    }
    setCrateItems(prev => [item, ...prev])
  }

  function deleteCrateItem(id: string) {
    setCrateItems(prev => prev.filter(i => i.id !== id))
  }

  return (
    <AppShell
      activeTab={activeTab}
      onTabChange={setActiveTab}
      selectedStationId={selectedStationId}
      stations={stations}
    >
      {activeTab === 'setlist' && (
        <SetListScreen
          items={setListItems}
          stations={stations}
          onAdd={addSetListItem}
          onToggle={toggleSetListItem}
          onDelete={deleteSetListItem}
          onMoveSection={moveSetListItem}
        />
      )}
      {activeTab === 'stations' && (
        <StationsScreen
          stations={stations}
          selectedStationId={selectedStationId}
          onSelectStation={setSelectedStationId}
          onUpdateStation={updateStation}
          onAddStation={addStation}
        />
      )}
      {activeTab === 'crates' && (
        <CratesScreen
          items={crateItems}
          stations={stations}
          onAdd={addCrateItem}
          onDelete={deleteCrateItem}
        />
      )}
    </AppShell>
  )
}
