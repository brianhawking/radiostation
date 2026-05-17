import StationCard from '../components/StationCard'
import StationTodos from '../components/StationTodos'
import StatusBadge from '../components/StatusBadge'
import { stations } from '../mockData'

interface Props {
  selectedStationId: string | null
  onSelectStation: (id: string) => void
}

const moduleLabel = 'text-[10px] uppercase tracking-widest font-bold mb-2.5'

function NowPlayingWaveform() {
  return (
    <svg width="72" height="28" viewBox="0 0 72 28" fill="currentColor" aria-hidden="true">
      <rect x="0"  y="12" width="5" height="16" rx="2.5" />
      <rect x="9"  y="5"  width="5" height="23" rx="2.5" />
      <rect x="18" y="8"  width="5" height="20" rx="2.5" />
      <rect x="27" y="2"  width="5" height="26" rx="2.5" />
      <rect x="36" y="7"  width="5" height="21" rx="2.5" />
      <rect x="45" y="0"  width="5" height="28" rx="2.5" />
      <rect x="54" y="6"  width="5" height="22" rx="2.5" />
      <rect x="63" y="10" width="5" height="18" rx="2.5" />
    </svg>
  )
}

export default function StationsScreen({ selectedStationId, onSelectStation }: Props) {
  const selected = selectedStationId
    ? stations.find((s) => s.id === selectedStationId) ?? null
    : null

  const sorted = [
    ...stations.filter((s) => s.status === 'active'),
    ...stations.filter((s) => s.status === 'parked'),
  ]

  const statusLine = selected?.status === 'active' ? 'Signal strong' : 'Context stored'

  return (
    <div className="h-full flex overflow-hidden">

      {/* Left pane: channel list */}
      <aside className="w-56 flex-shrink-0 border-r border-rs-border flex flex-col overflow-hidden bg-rs-surface">
        <div className="px-4 py-3 border-b border-rs-border">
          <h2 className="text-[10px] uppercase tracking-widest font-bold text-rs-accent/50">
            Channels
          </h2>
          <p className="text-[10px] text-rs-muted/40 mt-0.5">Tune in. Pick up the signal.</p>
        </div>
        <div className="flex-1 overflow-y-auto py-1">
          {sorted.map((station) => (
            <StationCard
              key={station.id}
              station={station}
              isSelected={station.id === selectedStationId}
              onSelect={onSelectStation}
            />
          ))}
        </div>
      </aside>

      {/* Center pane: Now Playing console */}
      <div className="flex-1 overflow-y-auto min-w-0">
        {selected ? (
          <div className="px-6 py-6 space-y-4">

            {/* NOW PLAYING header card */}
            <div className="rounded-xl bg-rs-surface border border-rs-accent/20 shadow-[0_0_28px_rgba(124,106,245,0.08)] p-5">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-rs-amber font-mono">
                      Now Playing
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-rs-active flex-shrink-0" />
                  </div>
                  <h2 className="text-xl font-bold text-rs-text leading-tight mb-3">
                    {selected.name}
                  </h2>
                  <div className="flex items-center flex-wrap gap-x-3 gap-y-1">
                    <StatusBadge status={selected.status} />
                    <span className="text-xs text-rs-muted/60 font-mono">
                      updated {selected.lastUpdated}
                    </span>
                    <span className="text-xs text-rs-accent/60">· {statusLine}</span>
                  </div>
                </div>
                <div className="flex-shrink-0 text-rs-accent/20 mt-1">
                  <NowPlayingWaveform />
                </div>
              </div>
            </div>

            {/* Where's My Head At */}
            {selected.mindsetNote && (
              <div className="rounded-xl bg-rs-accent/[0.08] border border-rs-accent/25 p-4">
                <h3 className={`${moduleLabel} text-rs-accent`}>
                  Where's My Head At
                </h3>
                <p className="text-sm italic text-rs-text/85 leading-relaxed">
                  {selected.mindsetNote}
                </p>
              </div>
            )}

            {/* Current Signal */}
            <div className="rounded-xl bg-rs-surface border border-rs-border/70 p-4">
              <h3 className={`${moduleLabel} text-rs-accent/60`}>Current Signal</h3>
              <p className="text-sm text-rs-text/80 leading-relaxed">{selected.whereILeftOff}</p>
            </div>

            {/* Open Loops + Decisions — two-up grid */}
            <div className="grid grid-cols-2 gap-3">

              {/* Open Loops */}
              <div className="rounded-xl bg-rs-surface border border-rs-border/70 p-4">
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className={`${moduleLabel} text-rs-accent/60 mb-0`}>Open Loops</h3>
                  <span className="text-[10px] font-mono text-rs-muted/40">
                    {selected.openQuestions.length}
                  </span>
                </div>
                {selected.openQuestions.length === 0 ? (
                  <p className="text-xs text-rs-muted/40">None.</p>
                ) : (
                  <ul className="space-y-2">
                    {selected.openQuestions.map((q) => (
                      <li key={q.id} className="flex gap-2 text-xs text-rs-text/75">
                        <span className="text-rs-accent/40 flex-shrink-0 mt-0.5">◦</span>
                        <span className="leading-relaxed">{q.text}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Decisions / Calls Made */}
              <div className="rounded-xl bg-rs-surface border border-rs-border/70 p-4">
                <div className="flex items-center justify-between mb-2.5">
                  <h3 className={`${moduleLabel} text-rs-accent/60 mb-0`}>Decisions Made</h3>
                  <span className="text-[10px] font-mono text-rs-muted/40">
                    {selected.decisionsMade.length}
                  </span>
                </div>
                {selected.decisionsMade.length === 0 ? (
                  <p className="text-xs text-rs-muted/40">None.</p>
                ) : (
                  <ul className="space-y-2">
                    {selected.decisionsMade.map((d) => (
                      <li key={d.id} className="flex gap-2 text-xs text-rs-text/75">
                        <span className="text-rs-accent/40 flex-shrink-0 mt-0.5">◦</span>
                        <span className="leading-relaxed">
                          {d.text}
                          {d.date && (
                            <span className="text-rs-muted/40 font-mono ml-1.5">{d.date}</span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

            </div>

            {/* Next Useful Move */}
            <div className="rounded-xl bg-rs-amber/[0.08] border border-rs-amber/25 p-4">
              <h3 className={`${moduleLabel} text-rs-amber/70`}>
                <span className="mr-1.5">▶</span>Next Useful Move
              </h3>
              <p className="text-sm font-medium text-rs-amber leading-relaxed">
                {selected.nextMove}
              </p>
            </div>

          </div>
        ) : (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <p className="text-rs-muted/50 text-sm mb-1">Select a channel to tune in.</p>
              <p className="text-rs-muted/30 text-xs">Pick up where you left off.</p>
            </div>
          </div>
        )}
      </div>

      {/* Right pane: station controls — visible on wide viewports */}
      <div className="hidden xl:flex w-56 flex-shrink-0 border-l border-rs-border flex-col overflow-hidden bg-rs-surface">
        {selected ? (
          <StationTodos station={selected} />
        ) : (
          <div className="flex-1 flex items-center justify-center px-4">
            <p className="text-rs-muted/30 text-xs text-center">
              Select a channel to see its controls.
            </p>
          </div>
        )}
      </div>

    </div>
  )
}
