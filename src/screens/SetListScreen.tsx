import { useState } from 'react'
import SetListItem from '../components/SetListItem'
import { useCopy } from '../useCopy'
import { setListToMarkdown } from '../markdown'
import type { SetListItem as SetListItemType, SetListSection, Station } from '../types'

interface Props {
  items: SetListItemType[]
  stations: Station[]
  onAdd: (label: string, section: SetListSection) => void
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onMoveSection: (id: string, section: SetListSection) => void
}

const sections: {
  id: SetListSection
  label: string
  icon: string
  accent?: boolean
}[] = [
  { id: 'must-play',   label: 'Must Play',   icon: '⚡', accent: true },
  { id: 'should-play', label: 'Should Play', icon: '★' },
  { id: 'encore',      label: 'Encore',      icon: '↻' },
  { id: 'not-today',   label: 'Not Today',   icon: '⊘' },
]

export default function SetListScreen({ items, stations, onAdd, onToggle, onDelete, onMoveSection }: Props) {
  const [addingSection, setAddingSection] = useState<SetListSection | null>(null)
  const [addDraft, setAddDraft] = useState('')
  const { copy, copied } = useCopy()

  const d = new Date()
  const weekday = d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()
  const month   = d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()
  const today   = `${weekday} · ${month} ${d.getDate()}, ${d.getFullYear()}`

  const totalActive = items.filter((i) => i.section !== 'not-today' && !i.checked).length

  function handleAdd(section: SetListSection) {
    if (!addDraft.trim()) { setAddingSection(null); return }
    onAdd(addDraft.trim(), section)
    setAddDraft('')
    setAddingSection(null)
  }

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-xl mx-auto px-6 py-7">

        {/* Screen header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold uppercase tracking-widest text-rs-accent">
              Today's Set List
            </h2>
            <p className="text-rs-muted text-xs font-mono tracking-wider mt-1">{today}</p>
            <p className="text-rs-muted/60 text-xs mt-0.5">Your hand-picked tracks for today.</p>
          </div>
          <button
            onClick={() => {
              const stationMap = Object.fromEntries(stations.map(s => [s.id, s.name]))
              copy(setListToMarkdown(items, stationMap))
            }}
            className={`text-xs px-3 py-1.5 rounded border transition-colors flex-shrink-0 mt-1 flex items-center gap-1.5 ${
              copied
                ? 'border-rs-accent/50 text-rs-accent bg-rs-accent/10'
                : 'border-rs-border/50 text-rs-muted hover:border-rs-accent/30 hover:text-rs-accent/80'
            }`}
          >
            <svg width="11" height="11" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="3.5" y="0.5" width="6" height="7" rx="1"/>
              <path d="M0.5 3.5v6a1 1 0 001 1h6"/>
            </svg>
            {copied ? 'Copied!' : 'Copy as Markdown'}
          </button>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          {sections.map(({ id, label, icon, accent }) => {
            const sectionItems = items.filter((item) => item.section === id)
            const isAdding = addingSection === id

            if (sectionItems.length === 0 && !isAdding) {
              return (
                <div key={id}>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className={`text-sm ${accent ? 'text-rs-amber' : 'text-rs-muted/60'}`}>{icon}</span>
                    <span className={`text-xs font-bold uppercase tracking-widest ${accent ? 'text-rs-amber' : 'text-rs-muted/70'}`}>{label}</span>
                  </div>
                  <div className={`rounded-md border ${accent ? 'border-rs-amber/20' : 'border-rs-border/60'}`}>
                    <button
                      onClick={() => { setAddingSection(id); setAddDraft('') }}
                      className="w-full text-left px-3 py-2.5 text-xs text-rs-muted/40 hover:text-rs-muted/60 transition-colors"
                    >
                      + Add item
                    </button>
                  </div>
                </div>
              )
            }

            return (
              <div key={id}>
                {/* Section label */}
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`text-sm ${accent ? 'text-rs-amber' : 'text-rs-muted/60'}`}>{icon}</span>
                  <span className={`text-xs font-bold uppercase tracking-widest ${accent ? 'text-rs-amber' : 'text-rs-muted/70'}`}>{label}</span>
                  <span className={`text-[10px] font-mono ${accent ? 'text-rs-amber/50' : 'text-rs-muted/30'}`}>{sectionItems.length}</span>
                </div>

                {/* Track rows */}
                <div className={`rounded-md overflow-hidden border ${accent ? 'border-rs-amber/20' : 'border-rs-border/60'}`}>
                  {sectionItems.map((item, i) => {
                    const stationName = item.stationId
                      ? (stations.find((s) => s.id === item.stationId)?.name ?? null)
                      : null
                    return (
                      <div
                        key={item.id}
                        className={`${i < sectionItems.length - 1 || isAdding ? 'border-b border-rs-border/50' : ''} ${accent ? 'bg-rs-amber/[0.04]' : 'bg-rs-surface'}`}
                      >
                        <SetListItem
                          item={item}
                          stationName={stationName}
                          dimmed={id === 'not-today'}
                          onToggle={() => onToggle(item.id)}
                          onDelete={() => onDelete(item.id)}
                          onMoveSection={(section) => onMoveSection(item.id, section)}
                        />
                      </div>
                    )
                  })}

                  {/* Add item row */}
                  {isAdding ? (
                    <div className={`px-3 py-2 flex items-center gap-2 ${accent ? 'bg-rs-amber/[0.04]' : 'bg-rs-surface'}`}>
                      <div className="w-4 h-4 rounded border border-rs-border/40 flex-shrink-0" />
                      <input
                        type="text"
                        value={addDraft}
                        onChange={(e) => setAddDraft(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleAdd(id)
                          if (e.key === 'Escape') { setAddingSection(null); setAddDraft('') }
                        }}
                        placeholder="Add an item..."
                        autoFocus
                        className="flex-1 bg-transparent text-sm text-rs-text placeholder-rs-muted/35 focus:outline-none"
                      />
                      <button
                        onClick={() => handleAdd(id)}
                        className="text-[11px] px-2.5 py-1 rounded border border-rs-accent/40 bg-rs-accent/15 text-rs-accent hover:bg-rs-accent/25 transition-colors flex-shrink-0"
                      >
                        Add
                      </button>
                      <button
                        onClick={() => { setAddingSection(null); setAddDraft('') }}
                        className="text-[11px] text-rs-muted/50 hover:text-rs-muted transition-colors flex-shrink-0"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => { setAddingSection(id); setAddDraft('') }}
                      className={`w-full text-left px-3 py-2 text-xs text-rs-muted/35 hover:text-rs-muted/55 transition-colors ${accent ? 'bg-rs-amber/[0.04]' : 'bg-rs-surface'}`}
                    >
                      + Add item
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom strip */}
        <div className="mt-8 pt-4 border-t border-rs-border/40 flex items-center justify-between">
          <span className="text-xs text-rs-muted/50 flex items-center gap-1.5">
            <span>♪</span>
            <span>Focus on what moves the needle today.</span>
          </span>
          <span className="text-xs text-rs-muted/40 font-mono">
            {totalActive} active
          </span>
        </div>

      </div>
    </div>
  )
}
