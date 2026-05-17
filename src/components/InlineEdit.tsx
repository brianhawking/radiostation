import { useState, useEffect, useRef } from 'react'

interface Props {
  value: string
  onSave: (value: string) => void
  placeholder?: string
  displayClassName?: string
  italic?: boolean
  rows?: number
}

export default function InlineEdit({
  value,
  onSave,
  placeholder = 'Click to add...',
  displayClassName = '',
  italic = false,
  rows = 3,
}: Props) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(value)
  const ref = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (editing) {
      setDraft(value)
      ref.current?.focus()
      ref.current && (ref.current.selectionStart = ref.current.value.length)
    }
  }, [editing])

  function save() {
    onSave(draft.trim())
    setEditing(false)
  }

  function cancel() {
    setEditing(false)
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Escape') cancel()
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) save()
  }

  if (editing) {
    return (
      <div>
        <textarea
          ref={ref}
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKeyDown}
          rows={rows}
          className="w-full bg-rs-bg border border-rs-accent/30 rounded-md px-3 py-2 text-sm text-rs-text placeholder-rs-muted/40 focus:outline-none focus:border-rs-accent/60 resize-none"
        />
        <div className="flex items-center gap-2 mt-1.5">
          <button
            onClick={save}
            className="text-xs px-3 py-1 rounded border border-rs-accent/40 bg-rs-accent/15 text-rs-accent hover:bg-rs-accent/25 transition-colors"
          >
            Save
          </button>
          <button
            onClick={cancel}
            className="text-xs px-2 py-1 text-rs-muted/50 hover:text-rs-muted transition-colors"
          >
            Cancel
          </button>
          <span className="text-[10px] text-rs-muted/30">⌘↵ save · Esc cancel</span>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative cursor-text" onClick={() => setEditing(true)}>
      {value ? (
        <p className={`${displayClassName} ${italic ? 'italic' : ''}`}>{value}</p>
      ) : (
        <p className="text-sm text-rs-muted/35 italic">{placeholder}</p>
      )}
      <button
        onClick={(e) => { e.stopPropagation(); setEditing(true) }}
        className="absolute -top-0.5 right-0 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded text-rs-muted/40 hover:text-rs-muted/70"
        aria-label="Edit"
        tabIndex={-1}
      >
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M7 1.5L8.5 3L3.5 8H2V6.5L7 1.5Z" />
        </svg>
      </button>
    </div>
  )
}
