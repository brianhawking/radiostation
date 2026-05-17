import type { CrateItem } from '../types'

interface Props {
  item: CrateItem
  stationName: string | null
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

export default function CrateCard({ item, stationName }: Props) {
  return (
    <div
      className={`bg-rs-surface border border-rs-border/60 border-t ${typeTopBorder[item.type]} rounded-lg p-4 flex flex-col gap-2.5 shadow-md shadow-black/40 hover:shadow-xl hover:shadow-black/50 hover:bg-rs-surface-raised transition-all cursor-default`}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={`text-xs uppercase tracking-wider font-mono px-2 py-0.5 rounded border flex-shrink-0 ${typeStyles[item.type]}`}
        >
          {item.type}
        </span>
        {stationName && (
          <span className="text-xs font-medium text-rs-accent/60 truncate mt-0.5">
            ↳ {stationName}
          </span>
        )}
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
