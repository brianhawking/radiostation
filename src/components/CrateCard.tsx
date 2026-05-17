import { useCopy } from '../useCopy'
import { crateItemToMarkdown } from '../markdown'
import type { CrateItem } from '../types'

interface Props {
  item: CrateItem
  stationName: string | null
  onDelete?: () => void
}

const typeStyles: Record<CrateItem['type'], string> = {
  'how-to':  'text-blue-400 bg-blue-400/10 border-blue-400/20',
  command:   'text-rs-amber bg-rs-amber/10 border-rs-amber/20',
  link:      'text-purple-400 bg-purple-400/10 border-purple-400/20',
  reminder:  'text-orange-400 bg-orange-400/10 border-orange-400/20',
  process:   'text-rs-active bg-rs-active/10 border-rs-active/20',
  prompt:    'text-indigo-400 bg-indigo-400/10 border-indigo-400/20',
  note:      'text-rs-muted bg-rs-muted/10 border-rs-muted/20',
}

const typeTopBorder: Record<CrateItem['type'], string> = {
  'how-to':  'border-t-blue-400',
  command:   'border-t-rs-amber',
  link:      'border-t-purple-400',
  reminder:  'border-t-orange-400',
  process:   'border-t-rs-active',
  prompt:    'border-t-indigo-400',
  note:      'border-t-rs-muted',
}

export default function CrateCard({ item, stationName, onDelete }: Props) {
  const { copy, copied } = useCopy()

  return (
    <div
      className={`group bg-rs-surface border border-rs-border/60 border-t ${typeTopBorder[item.type]} rounded-lg p-4 flex flex-col gap-2.5 shadow-md shadow-black/40 hover:shadow-xl hover:shadow-black/50 hover:bg-rs-surface-raised transition-all cursor-default`}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={`text-xs uppercase tracking-wider font-mono px-2 py-0.5 rounded border flex-shrink-0 ${typeStyles[item.type]}`}
        >
          {item.type}
        </span>
        <div className="flex items-start gap-1.5 flex-shrink-0">
          {stationName && (
            <span className="text-xs font-medium text-rs-accent/60 truncate mt-0.5">
              ↳ {stationName}
            </span>
          )}
          <button
            onClick={() => copy(crateItemToMarkdown(item, stationName))}
            className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded text-rs-muted/40 hover:text-rs-amber/70 flex-shrink-0 mt-0.5"
            aria-label="Copy as Markdown"
            title={copied ? 'Copied!' : 'Copy as Markdown'}
          >
            {copied ? (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M1.5 5.5l2.5 2.5 4.5-5"/>
              </svg>
            ) : (
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3.5" y="0.5" width="6" height="7" rx="1"/>
                <path d="M0.5 3.5v6a1 1 0 001 1h6"/>
              </svg>
            )}
          </button>
          {onDelete && (
            <button
              onClick={onDelete}
              className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded text-rs-muted/40 hover:text-red-400/70 flex-shrink-0 mt-0.5"
              aria-label="Delete"
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="M2 2l6 6M8 2L2 8"/>
              </svg>
            </button>
          )}
        </div>
      </div>

      <h3 className="text-sm font-semibold text-rs-text leading-snug">{item.title}</h3>
      <p className="text-xs text-rs-text/60 leading-relaxed">{item.summary}</p>

      {item.tags.length > 0 && (
        <div className="flex flex-wrap gap-x-2 gap-y-1 pt-2 border-t border-rs-border/40">
          {item.tags.map((tag) => (
            <span key={tag} className="text-[11px] text-rs-muted/50 font-mono">
              #{tag}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
