import type { SetListItem as SetListItemType } from '../types'

interface Props {
  item: SetListItemType
  stationName: string | null
  dimmed?: boolean
}

export default function SetListItem({ item, stationName, dimmed = false }: Props) {
  return (
    <div className={`flex items-center py-2.5 px-3 gap-3 ${dimmed ? 'opacity-35' : ''}`}>
      {/* Visual checkbox — not functional in Phase 1 */}
      <div className="w-4 h-4 rounded border border-rs-border/80 flex-shrink-0 bg-rs-surface-raised" />
      <span className="text-sm text-rs-text/90 flex-1 leading-snug">{item.label}</span>
      {stationName && (
        <span className="text-xs font-medium text-rs-accent/80 border border-rs-accent/25 bg-rs-accent/10 px-2 py-0.5 rounded-full flex-shrink-0">
          {stationName}
        </span>
      )}
    </div>
  )
}
