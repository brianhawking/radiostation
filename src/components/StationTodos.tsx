import { useState } from 'react'
import type { Station } from '../types'

interface Props {
  station: Station
  onParkIt: (note: string) => void
  onTuneBackIn: () => void
  onToggleTodo: (todoId: string) => void
}

export default function StationTodos({ station, onParkIt, onTuneBackIn, onToggleTodo }: Props) {
  const [parkingMode, setParkingMode] = useState(false)
  const [parkDraft, setParkDraft] = useState('')

  function handlePark() {
    onParkIt(parkDraft.trim())
    setParkDraft('')
    setParkingMode(false)
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">

      {/* Pane header */}
      <div className="px-4 py-3 border-b border-rs-border flex-shrink-0">
        <h3 className="text-[10px] uppercase tracking-widest font-bold text-rs-accent/50">
          Station Controls
        </h3>
      </div>

      {/* Controls */}
      <div className="px-3 pt-3 pb-2 space-y-2 flex-shrink-0">
        {station.status === 'active' ? (
          parkingMode ? (
            <div className="space-y-1.5">
              <textarea
                value={parkDraft}
                onChange={(e) => setParkDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') { setParkingMode(false); setParkDraft('') }
                  if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handlePark()
                }}
                placeholder="Leave a note before parking... (optional)"
                rows={3}
                autoFocus
                className="w-full bg-rs-bg border border-rs-amber/30 rounded-md px-2.5 py-2 text-xs text-rs-text placeholder-rs-muted/40 focus:outline-none focus:border-rs-amber/50 resize-none"
              />
              <div className="flex gap-1.5">
                <button
                  onClick={handlePark}
                  className="flex-1 py-1.5 rounded border border-rs-amber/40 bg-rs-amber/10 text-rs-amber text-xs font-medium hover:bg-rs-amber/20 transition-colors"
                >
                  Park It
                </button>
                <button
                  onClick={() => { setParkingMode(false); setParkDraft('') }}
                  className="px-2.5 py-1.5 rounded text-rs-muted/50 text-xs hover:text-rs-muted transition-colors"
                >
                  Cancel
                </button>
              </div>
              <p className="text-[10px] text-rs-muted/30 text-center">⌘↵ to park</p>
            </div>
          ) : (
            <button
              onClick={() => setParkingMode(true)}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-md border border-rs-amber/40 text-rs-amber text-xs font-medium hover:bg-rs-amber/10 transition-colors"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
                <rect x="1" y="1" width="3" height="8" rx="0.5" />
                <rect x="6" y="1" width="3" height="8" rx="0.5" />
              </svg>
              Park It
            </button>
          )
        ) : (
          <button
            onClick={onTuneBackIn}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-md border border-rs-accent/40 text-rs-accent text-xs font-medium hover:bg-rs-accent/10 transition-colors"
          >
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
              <polygon points="2,1 9,5 2,9" />
            </svg>
            Tune Back In
          </button>
        )}
      </div>

      {/* Up Next */}
      <div className="border-t border-rs-border/60 flex-shrink-0 px-4 pt-3 pb-1">
        <h3 className="text-[10px] uppercase tracking-widest font-bold text-rs-accent/50">
          Up Next
        </h3>
      </div>
      <div className="flex-1 overflow-y-auto px-4 pb-3">
        {station.todos.length === 0 ? (
          <p className="text-rs-muted/40 text-xs py-2">Nothing queued.</p>
        ) : (
          <ul className="space-y-1">
            {station.todos.map((todo) => (
              <li key={todo.id} className="flex items-start gap-2.5 py-1">
                <button
                  onClick={() => onToggleTodo(todo.id)}
                  className="w-3.5 h-3.5 rounded border border-rs-border mt-0.5 flex-shrink-0 bg-rs-surface-raised flex items-center justify-center hover:border-rs-accent/50 transition-colors"
                  aria-label={todo.checked ? 'Uncheck' : 'Check'}
                >
                  {todo.checked && (
                    <svg width="7" height="7" viewBox="0 0 7 7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-rs-accent" aria-hidden="true">
                      <path d="M1 3.5l1.5 1.5 3-3" />
                    </svg>
                  )}
                </button>
                <span className={`text-xs leading-snug transition-colors ${todo.checked ? 'line-through text-rs-muted/40' : 'text-rs-text/75'}`}>
                  {todo.text}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Last Parked note — only shown when present */}
      {station.parkNote && (
        <div className="border-t border-rs-border/60 px-4 py-3 flex-shrink-0">
          <h3 className="text-[10px] uppercase tracking-widest font-bold text-rs-muted/40 mb-1.5">
            Last Parked
          </h3>
          <p className="text-xs italic text-rs-muted/55 leading-relaxed">{station.parkNote}</p>
        </div>
      )}

    </div>
  )
}
