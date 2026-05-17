interface Props {
  className?: string
}

export default function WaveformBars({ className = '' }: Props) {
  return (
    <svg
      width="18"
      height="14"
      viewBox="0 0 18 14"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <rect x="0"  y="5"  width="3" height="9"  rx="1.5" />
      <rect x="5"  y="1"  width="3" height="13" rx="1.5" />
      <rect x="10" y="4"  width="3" height="10" rx="1.5" />
      <rect x="15" y="2"  width="3" height="12" rx="1.5" />
    </svg>
  )
}
