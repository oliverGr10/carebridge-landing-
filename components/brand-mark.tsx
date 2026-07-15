export function BrandIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      <path d="M17.4 16.5 A7 7 0 1 1 17.4 7.5" />
      <path d="M2.5 12 L7 12 L9 8 L11 16 L13 12 L20 12" />
      <circle cx="17.4" cy="16.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  )
}

/** Wordmark completo: ícono + "Nurse" (azul) + "Connect" (amber). */
export function BrandMark({
  className,
  iconClassName = "size-7",
  textClassName = "text-lg",
  invert = false,
}: {
  className?: string
  iconClassName?: string
  textClassName?: string
  invert?: boolean
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <BrandIcon
        className={`shrink-0 ${invert ? "text-brand-300" : "text-brand-500"} ${iconClassName}`}
      />
      <span className={`font-extrabold tracking-tight ${textClassName}`}>
        <span className={invert ? "text-white" : "text-nurse"}>Nurse</span>
        <span className={invert ? "text-brand-300" : "text-brand-600"}>
          Connect
        </span>
      </span>
    </span>
  )
}
