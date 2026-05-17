import type { Tab } from '../types'

interface Props {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

const tabs: { id: Tab; num: string; label: string }[] = [
  { id: 'setlist',  num: '01', label: "Today's Set List" },
  { id: 'stations', num: '02', label: 'Stations' },
  { id: 'crates',   num: '03', label: 'The Crates' },
]

export default function TabBar({ activeTab, onTabChange }: Props) {
  return (
    <nav className="flex items-center gap-2">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onTabChange(tab.id)}
          className={`flex items-center gap-2 px-4 py-1.5 rounded-md text-sm transition-all ${
            activeTab === tab.id
              ? 'border border-rs-accent/40 bg-rs-accent/10 text-rs-text shadow-[0_0_10px_rgba(124,106,245,0.12)]'
              : 'text-rs-muted hover:text-rs-text hover:bg-rs-surface-raised'
          }`}
        >
          <span className={`font-bold font-mono text-xs ${activeTab === tab.id ? 'text-rs-accent' : 'text-rs-muted/50'}`}>
            {tab.num}
          </span>
          <span>{tab.label}</span>
        </button>
      ))}
    </nav>
  )
}
