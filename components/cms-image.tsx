export function CmsImage({
  src,
  alt,
  className,
}: {
  src: string | null
  alt: string
  className?: string
}) {
  const resolvable = src !== null && /^https?:\/\//.test(src)

  if (!resolvable) {
    return (
      <div
        className={`bg-gradient-to-br from-brand-50 to-brand-200/50 ${className ?? ""}`}
        role="img"
        aria-label={alt}
      />
    )
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element -- contenido del CMS con host variable
    <img src={src} alt={alt} className={`object-cover ${className ?? ""}`} loading="lazy" />
  )
}
