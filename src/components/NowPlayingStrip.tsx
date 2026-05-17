import type { Station } from '../types'
import WaveformBars from './WaveformBars'

interface Props {
  selectedStationId: string | null
  stations: Station[]
}

// All heights baked into SVG — no inline styles needed
function VUMeter() {
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" fill="currentColor" aria-hidden="true">
      <rect x="0"  y="10" width="2" height="4"  rx="1" className="text-rs-amber/60" />
      <rect x="3"  y="6"  width="2" height="8"  rx="1" className="text-rs-amber/60" />
      <rect x="6"  y="3"  width="2" height="11" rx="1" className="text-rs-amber/70" />
      <rect x="9"  y="1"  width="2" height="13" rx="1" className="text-rs-amber/80" />
      <rect x="12" y="4"  width="2" height="10" rx="1" className="text-rs-amber/70" />
      <rect x="15" y="7"  width="2" height="7"  rx="1" className="text-rs-amber/60" />
      <rect x="18" y="9"  width="2" height="5"  rx="1" className="text-rs-amber/50" />
    </svg>
  )
}

function Waveform({ className = '' }: { className?: string }) {
  const bars = [5, 9, 15, 8, 20, 12, 17, 7, 22, 14, 18, 9, 16, 11, 20, 13, 8, 17, 12, 19, 6, 15, 10, 18, 14, 9, 16, 12, 20, 8]
  const BAR_W = 3
  const GAP = 2
  const H = 24
  const totalW = bars.length * (BAR_W + GAP) - GAP
  return (
    <svg
      width={totalW}
      height={H}
      viewBox={`0 0 ${totalW} ${H}`}
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {bars.map((h, i) => (
        <rect
          key={i}
          x={i * (BAR_W + GAP)}
          y={(H - h) / 2}
          width={BAR_W}
          height={h}
          rx="1.5"
        />
      ))}
    </svg>
  )
}

export default function NowPlayingStrip({ selectedStationId, stations }: Props) {
  const activeStation = selectedStationId
    ? (stations.find((s) => s.id === selectedStationId) ?? null)
    : (stations.find((s) => s.status === 'active') ?? null)

  return (
    <div className="flex-none h-14 bg-rs-surface border-t border-rs-accent/15 flex items-center px-5 gap-5 overflow-hidden">

      {/* VU meters */}
      <div className="flex gap-2 flex-shrink-0">
        <VUMeter />
        <VUMeter />
      </div>

      <div className="w-px h-6 bg-rs-border flex-shrink-0" />

      {/* Station identity */}
      <div className="flex items-center gap-2.5 flex-shrink-0">
        <div className="w-7 h-7 rounded bg-rs-accent/15 border border-rs-accent/20 flex items-center justify-center flex-shrink-0">
          <WaveformBars className="text-rs-accent/70" />
        </div>
        <div>
          <div className="text-[9px] text-rs-muted/70 uppercase tracking-widest font-mono">Now Playing</div>
          <div className="text-xs font-semibold text-rs-accent leading-tight">
            {activeStation?.name ?? 'Radio Station'}
          </div>
        </div>
      </div>

      {/* Waveform visualization */}
      <div className="flex-1 flex items-center justify-center overflow-hidden">
        <Waveform className="text-rs-accent/25" />
      </div>

      {/* Transport controls — visual only */}
      <div className="flex items-center gap-3 flex-shrink-0">
        <button className="text-rs-muted/40 hover:text-rs-muted/70 transition-colors" aria-label="Previous" tabIndex={-1}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
            <path d="M1 2h1.5v10H1zm2.5 5L11 12.5v-11z" />
          </svg>
        </button>
        <button
          className="w-7 h-7 rounded-full bg-rs-accent/15 border border-rs-accent/25 flex items-center justify-center text-rs-accent hover:bg-rs-accent/25 transition-colors"
          aria-label="Pause"
          tabIndex={-1}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
            <rect x="1" y="1" width="3" height="8" rx="1" />
            <rect x="6" y="1" width="3" height="8" rx="1" />
          </svg>
        </button>
        <button className="text-rs-muted/40 hover:text-rs-muted/70 transition-colors" aria-label="Next" tabIndex={-1}>
          <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
            <path d="M11.5 2H13v10h-1.5zM3 1.5L10.5 7 3 12.5z" />
          </svg>
        </button>
      </div>

      <div className="w-px h-6 bg-rs-border flex-shrink-0" />

      {/* Session label */}
      <div className="flex-shrink-0 text-right">
        <div className="text-[9px] text-rs-muted/60 uppercase tracking-widest font-mono">Session</div>
        <div className="text-xs font-bold text-rs-amber font-mono">Active</div>
      </div>

    </div>
  )
}
