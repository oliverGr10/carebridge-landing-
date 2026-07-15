export function HeartbeatLine({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 60"
      fill="none"
      className={className}
      aria-hidden
      preserveAspectRatio="none"
    >
      <path
        className="ecg-path"
        d="M0 30 H180 L200 30 L212 12 L228 48 L240 30 H280 L292 22 L304 38 L316 30 H600"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
