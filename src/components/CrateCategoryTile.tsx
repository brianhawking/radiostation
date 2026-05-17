import type { CrateItemType } from '../types'

interface Props {
  type: CrateItemType
  count: number
  isActive: boolean
  onClick: () => void
}

const tileConfig: Record<CrateItemType, { label: string; icon: string; activeColor: string; activeBg: string; activeBorder: string }> = {
  'how-to':  { label: 'How-To',    icon: '?',  activeColor: 'text-blue-400',   activeBg: 'bg-blue-400/10',   activeBorder: 'border-blue-400/30' },
  command:   { label: 'Commands',  icon: '>_', activeColor: 'text-rs-amber',   activeBg: 'bg-rs-amber/10',   activeBorder: 'border-rs-amber/30' },
  link:      { label: 'Links',     icon: '↗',  activeColor: 'text-purple-400', activeBg: 'bg-purple-400/10', activeBorder: 'border-purple-400/30' },
  reminder:  { label: 'Reminders', icon: '!',  activeColor: 'text-orange-400', activeBg: 'bg-orange-400/10', activeBorder: 'border-orange-400/30' },
  process:   { label: 'Process',   icon: '⟳',  activeColor: 'text-rs-active',  activeBg: 'bg-rs-active/10',  activeBorder: 'border-rs-active/30' },
  prompt:    { label: 'Prompts',   icon: '✦',  activeColor: 'text-indigo-400', activeBg: 'bg-indigo-400/10', activeBorder: 'border-indigo-400/30' },
  note:      { label: 'Notes',     icon: '~',  activeColor: 'text-rs-muted',   activeBg: 'bg-rs-muted/10',   activeBorder: 'border-rs-muted/30' },
}

export default function CrateCategoryTile({ type, count, isActive, onClick }: Props) {
  const cfg = tileConfig[type]

  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-lg border transition-all ${
        isActive
          ? `${cfg.activeBg} ${cfg.activeBorder} ${cfg.activeColor}`
          : 'bg-rs-surface border-rs-border/60 text-rs-muted hover:border-rs-border hover:bg-rs-surface-raised hover:text-rs-text'
      }`}
    >
      <span className="text-base font-mono leading-none">{cfg.icon}</span>
      <span className="text-xs font-medium leading-tight">{cfg.label}</span>
      <span className="text-[10px] font-mono opacity-60">{count}</span>
    </button>
  )
}
