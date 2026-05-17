import type { StationStatus } from '../types'

interface Props {
  status: StationStatus
}

export default function StatusBadge({ status }: Props) {
  return (
    <span
      className={`text-xs uppercase tracking-wider font-mono px-2 py-0.5 rounded ${
        status === 'active'
          ? 'text-rs-active bg-rs-active/10'
          : 'text-rs-parked bg-rs-parked/10'
      }`}
    >
      {status}
    </span>
  )
}
