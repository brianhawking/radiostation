import { useState } from 'react'
import type { Tab } from './types'
import AppShell from './components/AppShell'
import SetListScreen from './screens/SetListScreen'
import StationsScreen from './screens/StationsScreen'
import CratesScreen from './screens/CratesScreen'

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('setlist')
  const [selectedStationId, setSelectedStationId] = useState<string | null>(null)

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab} selectedStationId={selectedStationId}>
      {activeTab === 'setlist' && <SetListScreen />}
      {activeTab === 'stations' && (
        <StationsScreen
          selectedStationId={selectedStationId}
          onSelectStation={setSelectedStationId}
        />
      )}
      {activeTab === 'crates' && <CratesScreen />}
    </AppShell>
  )
}
