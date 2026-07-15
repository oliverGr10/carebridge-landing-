import Image from "next/image"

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

/**
 * Logotipo ICN. Sobre fondos claros se envuelve en una insignia con
 * degradado azul (el archivo fuente es blanco puro); sobre fondos oscuros
 * (invert) se usa directamente, sin insignia.
 */
export function BrandMark({
  className,
  textClassName = "h-8",
  invert = false,
}: {
  className?: string
  iconClassName?: string
  textClassName?: string
  invert?: boolean
}) {
  if (invert) {
    return (
      <span className={`inline-flex items-center ${className ?? ""}`}>
        <Image
          src="/icn-logo.png"
          alt="ICN"
          width={218}
          height={72}
          priority
          className={`w-auto ${textClassName}`}
        />
      </span>
    )
  }

  return (
    <span
      className={`inline-flex items-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 px-3 py-1.5 shadow-[var(--shadow-soft)] ${className ?? ""}`}
    >
      <Image
        src="/icn-logo.png"
        alt="ICN"
        width={218}
        height={72}
        priority
        className={`w-auto ${textClassName}`}
      />
    </span>
  )
}
