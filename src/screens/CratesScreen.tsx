import { useState, useMemo } from 'react'
import CrateCard from '../components/CrateCard'
import CrateCategoryTile from '../components/CrateCategoryTile'
import { crateItems, stations } from '../mockData'
import type { CrateItemType } from '../types'

const allTypes: CrateItemType[] = ['how-to', 'command', 'link', 'reminder', 'process', 'prompt', 'note']

// First 4 items as "Recently Found" — static from mock data
const recentItems = crateItems.slice(0, 4)

export default function CratesScreen() {
  const [query, setQuery] = useState('')
  const [activeType, setActiveType] = useState<CrateItemType | null>(null)

  const filtered = useMemo(() => {
    let results = crateItems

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
  }, [query, activeType])

  function toggleType(type: CrateItemType) {
    setActiveType((current) => (current === type ? null : type))
  }

  const showBrowseSection = !query && activeType === null

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-5xl mx-auto px-6 py-7">

        {/* Screen header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold uppercase tracking-widest text-rs-amber">
            The Crates
          </h2>
          <p className="text-rs-muted/60 text-xs mt-1">
            Dig up knowledge, how-tos, links, and more.
          </p>
        </div>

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

        {/* Recently Found — only when not searching/filtering */}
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
                return <CrateCard key={item.id} item={item} stationName={stationName} />
              })}
            </div>
          </div>
        )}

        {/* Browse Crates — category tiles */}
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
                  count={crateItems.filter((i) => i.type === type).length}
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
                return <CrateCard key={item.id} item={item} stationName={stationName} />
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  )
}
