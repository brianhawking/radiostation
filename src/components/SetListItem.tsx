import { useState } from 'react'
import type { SetListItem as SetListItemType, SetListSection } from '../types'

interface Props {
  item: SetListItemType
  stationName: string | null
  dimmed?: boolean
  onToggle: () => void
  onDelete: () => void
  onMoveSection: (section: SetListSection) => void
}

const SECTIONS: { id: SetListSection; label: string; icon: string }[] = [
  { id: 'must-play',   label: 'Must Play',   icon: '⚡' },
  { id: 'should-play', label: 'Should Play', icon: '★' },
  { id: 'encore',      label: 'Encore',      icon: '↻' },
  { id: 'not-today',   label: 'Not Today',   icon: '⊘' },
]

export default function SetListItem({ item, stationName, dimmed = false, onToggle, onDelete, onMoveSection }: Props) {
  const [showPicker, setShowPicker] = useState(false)
  const checked = !!item.checked

  return (
    <div className={`group relative flex items-center py-2.5 px-3 gap-3 ${dimmed ? 'opacity-35' : ''}`}>

      {/* Checkbox */}
      <button
        onClick={onToggle}
        className="w-4 h-4 rounded border border-rs-border/80 flex-shrink-0 bg-rs-surface-raised flex items-center justify-center hover:border-rs-accent/50 transition-colors"
        aria-label={checked ? 'Uncheck' : 'Check off'}
      >
        {checked && (
          <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-rs-accent" aria-hidden="true">
            <path d="M1 4l2 2 4-4" />
          </svg>
        )}
      </button>

      {/* Label */}
      <span className={`text-sm flex-1 leading-snug transition-colors ${
        checked ? 'line-through text-rs-muted/50' : 'text-rs-text/90'
      }`}>
        {item.label}
      </span>

      {/* Station chip */}
      {stationName && (
        <span className="text-xs font-medium text-rs-accent/80 border border-rs-accent/25 bg-rs-accent/10 px-2 py-0.5 rounded-full flex-shrink-0">
          {stationName}
        </span>
      )}

      {/* Hover actions */}
      <div className="flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0">

        {/* Section picker */}
        <div className="relative">
          <button
            onClick={() => setShowPicker(s => !s)}
            className="p-1.5 rounded text-rs-muted/40 hover:text-rs-muted/70 transition-colors"
            aria-label="Move to section"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
              <path d="M5 1.5L7 3.5H3L5 1.5ZM5 8.5L3 6.5H7L5 8.5Z" />
            </svg>
          </button>
          {showPicker && (
            <div className="absolute right-0 top-full mt-1 z-20 bg-rs-surface-raised border border-rs-border rounded-md shadow-lg py-1 min-w-[128px]">
              {SECTIONS.map(({ id, label, icon }) => (
                <button
                  key={id}
                  onClick={() => { onMoveSection(id); setShowPicker(false) }}
                  className={`w-full text-left px-3 py-1.5 text-xs flex items-center gap-2 transition-colors ${
                    id === item.section
                      ? 'text-rs-accent bg-rs-accent/10'
                      : 'text-rs-muted/70 hover:text-rs-text hover:bg-rs-surface'
                  }`}
                >
                  <span>{icon}</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Delete */}
        <button
          onClick={onDelete}
          className="p-1.5 rounded text-rs-muted/40 hover:text-red-400/70 transition-colors"
          aria-label="Delete item"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M2 2l6 6M8 2L2 8" />
          </svg>
        </button>

      </div>
    </div>
  )
}
