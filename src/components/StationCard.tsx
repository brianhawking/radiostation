import type { Station } from '../types'
import StatusBadge from './StatusBadge'
import WaveformBars from './WaveformBars'

interface Props {
  station: Station
  isSelected: boolean
  onSelect: (id: string) => void
}

export default function StationCard({ station, isSelected, onSelect }: Props) {
  return (
    <button
      onClick={() => onSelect(station.id)}
      className={`w-full text-left border-l-2 transition-all flex items-start gap-3 px-4 py-3 ${
        isSelected
          ? 'bg-rs-accent/10 border-l-rs-accent shadow-[0_0_12px_rgba(124,106,245,0.12)]'
          : 'border-l-transparent hover:bg-rs-surface-raised'
      }`}
    >
      {/* Waveform bars — color reflects station status */}
      <div className="flex-shrink-0 mt-1">
        <WaveformBars
          className={
            station.status === 'active'
              ? 'text-rs-active/60'
              : 'text-rs-parked/50'
          }
        />
      </div>

      <div className="flex-1 min-w-0">
        <span
          className={`text-sm block truncate mb-1 ${
            isSelected ? 'text-rs-text font-semibold' : 'text-rs-text/80'
          }`}
        >
          {station.name}
        </span>
        <div className="flex items-center gap-2">
          <StatusBadge status={station.status} />
          <span className="text-xs text-rs-muted font-mono">{station.lastUpdated}</span>
        </div>
      </div>
    </button>
  )
}
