import type { ReactNode } from 'react'
import type { Tab, Station } from '../types'
import TabBar from './TabBar'
import WaveformBars from './WaveformBars'
import NowPlayingStrip from './NowPlayingStrip'

interface Props {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
  selectedStationId: string | null
  stations: Station[]
  children: ReactNode
}

export default function AppShell({ activeTab, onTabChange, selectedStationId, stations, children }: Props) {
  return (
    <div className="h-screen flex flex-col bg-rs-bg text-rs-text font-sans">

      {/* Header — logo + tabs in one bar */}
      <header className="flex-none flex items-center px-6 py-3 border-b border-rs-border bg-rs-surface gap-8">

        {/* Logo */}
        <div className="flex-shrink-0">
          <div className="flex items-center gap-2">
            <WaveformBars className="text-rs-accent" />
            <span className="text-base font-bold uppercase tracking-widest text-rs-accent">
              Radio Station
            </span>
          </div>
          <p className="text-[10px] text-rs-muted mt-0.5 tracking-wide">
            Queue today. Park context. Dig up answers.
          </p>
        </div>

        {/* Tabs */}
        <TabBar activeTab={activeTab} onTabChange={onTabChange} />

      </header>

      {/* Screen content */}
      <main className="flex-1 min-h-0 overflow-hidden">
        {children}
      </main>

      {/* Now Playing strip */}
      <NowPlayingStrip selectedStationId={selectedStationId} stations={stations} />

    </div>
  )
}
