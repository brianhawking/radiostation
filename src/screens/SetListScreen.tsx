import SetListItem from '../components/SetListItem'
import { setListItems, stations } from '../mockData'
import type { SetListSection } from '../types'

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

export default function SetListScreen() {
  const d = new Date()
  const weekday = d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()
  const month = d.toLocaleDateString('en-US', { month: 'short' }).toUpperCase()
  const today = `${weekday} · ${month} ${d.getDate()}, ${d.getFullYear()}`

  const totalActive = setListItems.filter((i) => i.section !== 'not-today').length

  return (
    <div className="h-full overflow-y-auto">
      <div className="max-w-xl mx-auto px-6 py-7">

        {/* Screen header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold uppercase tracking-widest text-rs-accent">
            Today's Set List
          </h2>
          <p className="text-rs-muted text-xs font-mono tracking-wider mt-1">{today}</p>
          <p className="text-rs-muted/60 text-xs mt-0.5">Your hand-picked tracks for today.</p>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          {sections.map(({ id, label, icon, accent }) => {
            const items = setListItems.filter((item) => item.section === id)
            if (items.length === 0) return null

            return (
              <div key={id}>
                {/* Section label with icon */}
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`text-sm ${accent ? 'text-rs-amber' : 'text-rs-muted/60'}`}>
                    {icon}
                  </span>
                  <span
                    className={`text-xs font-bold uppercase tracking-widest ${
                      accent ? 'text-rs-amber' : 'text-rs-muted/70'
                    }`}
                  >
                    {label}
                  </span>
                  <span className={`text-[10px] font-mono ${accent ? 'text-rs-amber/50' : 'text-rs-muted/30'}`}>
                    {items.length}
                  </span>
                </div>

                {/* Track rows */}
                <div
                  className={`rounded-md overflow-hidden border ${
                    accent ? 'border-rs-amber/20' : 'border-rs-border/60'
                  }`}
                >
                  {items.map((item, i) => {
                    const stationName = item.stationId
                      ? (stations.find((s) => s.id === item.stationId)?.name ?? null)
                      : null
                    return (
                      <div
                        key={item.id}
                        className={`${i < items.length - 1 ? 'border-b border-rs-border/50' : ''} ${
                          accent ? 'bg-rs-amber/[0.04]' : 'bg-rs-surface'
                        }`}
                      >
                        <SetListItem
                          item={item}
                          stationName={stationName}
                          dimmed={id === 'not-today'}
                        />
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom tagline strip */}
        <div className="mt-8 pt-4 border-t border-rs-border/40 flex items-center justify-between">
          <span className="text-xs text-rs-muted/50 flex items-center gap-1.5">
            <span>♪</span>
            <span>Focus on what moves the needle today.</span>
          </span>
          <span className="text-xs text-rs-muted/40 font-mono">
            {totalActive} tracks
          </span>
        </div>

      </div>
    </div>
  )
}
