import { useState, useMemo } from 'react'
import CrateCard from '../components/CrateCard'
import CrateCategoryTile from '../components/CrateCategoryTile'
import type { CrateItem, CrateItemType, Station } from '../types'

interface Props {
  items: CrateItem[]
  stations: Station[]
  onAdd: (data: { title: string; type: CrateItemType; summary: string; tags: string[] }) => void
  onDelete: (id: string) => void
}

const allTypes: CrateItemType[] = ['how-to', 'command', 'link', 'reminder', 'process', 'prompt', 'note']

export default function CratesScreen({ items, stations, onAdd, onDelete }: Props) {
  const [query, setQuery] = useState('')
  const [activeType, setActiveType] = useState<CrateItemType | null>(null)

  // Add form state
  const [showAddForm, setShowAddForm] = useState(false)
  const [addTitle, setAddTitle]     = useState('')
  const [addType, setAddType]       = useState<CrateItemType>('note')
  const [addSummary, setAddSummary] = useState('')
  const [addTags, setAddTags]       = useState('')

  const recentItems = items.slice(0, 4)

  const filtered = useMemo(() => {
    let results = items
    if (activeType !== null) {
      results = results.filter((item) => item.type === activeType)
    }
    const q = query.trim().toLowerCase()
    if (q) {
      results = results.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.type.toLowerCase().includes(q) ||
          item.tags.some((tag) => tag.toLowerCase().includes(q))
      )
    }
    return results
  }, [query, activeType, items])

  function toggleType(type: CrateItemType) {
    setActiveType((current) => (current === type ? null : type))
  }

  function handleAdd() {
    if (!addTitle.trim()) return
    onAdd({
      title:   addTitle.trim(),
      type:    addType,
      summary: addSummary.trim(),
      tags:    addTags.split(',').map(t => t.trim()).filter(Boolean),
    })
    setAddTitle('')
    setAddType('note')
    setAddSummary('')
    setAddTags('')
    setShowAddForm(false)
  }

  function cancelAdd() {
    setAddTitle('')
    setAddType('note')
    setAddSummary('')
    setAddTags('')
    setShowAddForm(false)
  }

  const showBrowseSection = !query && activeType === null

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-5xl mx-auto px-6 py-7">

        {/* Screen header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold uppercase tracking-widest text-rs-amber">
              The Crates
            </h2>
            <p className="text-rs-muted/60 text-xs mt-1">
              Dig up knowledge, how-tos, links, and more.
            </p>
          </div>
          <button
            onClick={() => setShowAddForm(s => !s)}
            className={`text-xs px-3 py-1.5 rounded border transition-colors flex-shrink-0 mt-1 ${
              showAddForm
                ? 'border-rs-amber/50 text-rs-amber bg-rs-amber/10'
                : 'border-rs-border/50 text-rs-muted hover:border-rs-amber/30 hover:text-rs-amber/80'
            }`}
          >
            + Add to Crates
          </button>
        </div>

        {/* Add form */}
        {showAddForm && (
          <div className="mb-6 rounded-lg bg-rs-surface border border-rs-amber/20 p-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-rs-muted/50 block mb-1">Title</label>
                <input
                  type="text"
                  value={addTitle}
                  onChange={(e) => setAddTitle(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleAdd(); if (e.key === 'Escape') cancelAdd() }}
                  placeholder="What is this?"
                  autoFocus
                  className="w-full bg-rs-bg border border-rs-border rounded px-2.5 py-1.5 text-sm text-rs-text placeholder-rs-muted/35 focus:outline-none focus:border-rs-amber/40"
                />
              </div>
              <div>
                <label className="text-[10px] uppercase tracking-widest font-bold text-rs-muted/50 block mb-1">Type</label>
                <select
                  value={addType}
                  onChange={(e) => setAddType(e.target.value as CrateItemType)}
                  className="w-full bg-rs-bg border border-rs-border rounded px-2.5 py-1.5 text-sm text-rs-text focus:outline-none focus:border-rs-amber/40"
                >
                  {allTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest font-bold text-rs-muted/50 block mb-1">Summary</label>
              <input
                type="text"
                value={addSummary}
                onChange={(e) => setAddSummary(e.target.value)}
                placeholder="One or two sentences..."
                className="w-full bg-rs-bg border border-rs-border rounded px-2.5 py-1.5 text-sm text-rs-text placeholder-rs-muted/35 focus:outline-none focus:border-rs-amber/40"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest font-bold text-rs-muted/50 block mb-1">Tags <span className="text-rs-muted/30 normal-case tracking-normal font-normal">(comma-separated)</span></label>
              <input
                type="text"
                value={addTags}
                onChange={(e) => setAddTags(e.target.value)}
                placeholder="git, workflow, auth..."
                className="w-full bg-rs-bg border border-rs-border rounded px-2.5 py-1.5 text-sm text-rs-text placeholder-rs-muted/35 focus:outline-none focus:border-rs-amber/40"
              />
            </div>
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={handleAdd}
                disabled={!addTitle.trim()}
                className="text-xs px-4 py-1.5 rounded border border-rs-amber/40 bg-rs-amber/10 text-rs-amber hover:bg-rs-amber/20 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Add to Crates
              </button>
              <button
                onClick={cancelAdd}
                className="text-xs px-3 py-1.5 text-rs-muted/50 hover:text-rs-muted transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* Search */}
        <div className="relative mb-6">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-rs-muted/40 pointer-events-none"
            width="14" height="14" viewBox="0 0 14 14" fill="none"
            stroke="currentColor" strokeWidth="1.5"
            aria-hidden="true"
          >
            <circle cx="6" cy="6" r="4.5" />
            <path d="M10 10l2.5 2.5" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Dig through the crates..."
            className="w-full bg-rs-surface border border-rs-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-rs-text placeholder-rs-muted/40 focus:outline-none focus:border-rs-amber/40 transition-colors"
          />
        </div>

        {/* Recently Found */}
        {showBrowseSection && (
          <div className="mb-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-rs-amber mb-3">
              Recently Found
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
              {recentItems.map((item) => {
                const stationName = item.stationId
                  ? (stations.find((s) => s.id === item.stationId)?.name ?? null)
                  : null
                return (
                  <CrateCard
                    key={item.id}
                    item={item}
                    stationName={stationName}
                    onDelete={() => onDelete(item.id)}
                  />
                )
              })}
            </div>
          </div>
        )}

        {/* Browse Crates */}
        {showBrowseSection && (
          <div className="mb-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-rs-amber mb-3">
              Browse Crates
            </h3>
            <div className="grid grid-cols-4 lg:grid-cols-7 gap-2">
              {allTypes.map((type) => (
                <CrateCategoryTile
                  key={type}
                  type={type}
                  count={items.filter((i) => i.type === type).length}
                  isActive={activeType === type}
                  onClick={() => toggleType(type)}
                />
              ))}
            </div>
          </div>
        )}

        {/* All items with filter chips */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-bold uppercase tracking-widest text-rs-amber">
              {activeType ? activeType : query ? 'Results' : 'All Items'}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              <button
                onClick={() => setActiveType(null)}
                className={`text-[11px] font-mono px-2.5 py-1 rounded-full border transition-colors ${
                  activeType === null
                    ? 'border-rs-amber/50 text-rs-amber bg-rs-amber/10'
                    : 'border-rs-border/50 text-rs-muted hover:border-rs-border hover:text-rs-text'
                }`}
              >
                all
              </button>
              {allTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => toggleType(type)}
                  className={`text-[11px] font-mono px-2.5 py-1 rounded-full border transition-colors ${
                    activeType === type
                      ? 'border-rs-amber/50 text-rs-amber bg-rs-amber/10'
                      : 'border-rs-border/50 text-rs-muted hover:border-rs-border hover:text-rs-text'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="text-rs-muted/50 text-sm py-8 text-center">
              No items match your search.
            </p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {filtered.map((item) => {
                const stationName = item.stationId
                  ? (stations.find((s) => s.id === item.stationId)?.name ?? null)
                  : null
                return (
                  <CrateCard
                    key={item.id}
                    item={item}
                    stationName={stationName}
                    onDelete={() => onDelete(item.id)}
                  />
                )
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
