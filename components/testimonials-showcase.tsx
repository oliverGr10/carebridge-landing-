"use client"

import { useEffect, useState } from "react"

import type { Testimonial } from "@/lib/api"

const INTERVAL_MS = 7000


const SPOTS = [
  { top: "4%", left: "36%", size: 72 },
  { top: "24%", left: "6%", size: 64 },
  { top: "30%", left: "38%", size: 104 },
  { top: "62%", left: "14%", size: 60 },
  { top: "66%", left: "48%", size: 72 },
] as const

const INITIAL_BG = [
  "bg-brand-500",
  "bg-brand-400",
  "bg-brand-600",
  "bg-brand-400",
  "bg-brand-500",
]

function Avatar({
  testimonial,
  size,
  active,
  onClick,
  colorClass,
}: {
  testimonial: Testimonial
  size: number
  active: boolean
  onClick: () => void
  colorClass: string
}) {
  const resolvable =
    testimonial.image_url !== null && /^https?:\/\//.test(testimonial.image_url)

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Ver testimonio de ${testimonial.name}`}
      aria-pressed={active}
      className={`absolute overflow-hidden rounded-full bg-white shadow-lg ring-4 transition-all duration-300 hover:scale-105 ${
        active ? "z-10 scale-110 ring-brand-400" : "ring-white"
      }`}
      style={{ width: size, height: size }}
    >
      {resolvable ? (
        // eslint-disable-next-line @next/next/no-img-element -- imágenes del CMS con host variable
        <img
          src={testimonial.image_url!}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <span
          className={`flex h-full w-full items-center justify-center text-white ${colorClass}`}
          style={{ fontSize: size * 0.4, fontWeight: 700 }}
        >
          {testimonial.name.charAt(0)}
        </span>
      )}
    </button>
  )
}


export function TestimonialsShowcase({
  testimonials,
}: {
  testimonials: Testimonial[]
}) {
  const items = testimonials.slice(0, SPOTS.length)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || items.length < 2) return
    const t = setInterval(
      () => setIndex((i) => (i + 1) % items.length),
      INTERVAL_MS
    )
    return () => clearInterval(t)
  }, [paused, items.length])

  if (items.length === 0) return null
  const current = items[index]

  return (
    <div
      className="grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Racimo de avatares */}
      <div className="relative mx-auto h-72 w-full max-w-sm sm:h-80">
        {items.map((t, i) => (
          <div
            key={t.id}
            className="absolute"
            style={{ top: SPOTS[i].top, left: SPOTS[i].left }}
          >
            <Avatar
              testimonial={t}
              size={SPOTS[i].size}
              active={i === index}
              onClick={() => setIndex(i)}
              colorClass={INITIAL_BG[i]}
            />
          </div>
        ))}
      </div>

      {/* Cita activa */}
      <figure
        key={current.id}
        className="glass reveal is-visible relative rounded-3xl p-6 shadow-[var(--shadow-soft)] sm:p-8"
      >
        <span
          aria-hidden
          className="absolute -top-6 -left-2 text-7xl leading-none font-bold text-brand-300"
        >
          “
        </span>
        <blockquote
          className="prose-site relative text-base leading-relaxed text-foreground/85 sm:text-lg"
          dangerouslySetInnerHTML={{ __html: current.content }}
        />
        <figcaption className="mt-5">
          <p className="text-lg font-bold">{current.name}</p>
          <p className="mt-0.5 text-xs font-bold tracking-widest text-brand-600 uppercase">
            {[current.position, current.company].filter(Boolean).join(" · ") ||
              "Cliente"}
          </p>
        </figcaption>
        {items.length > 1 ? (
          <div className="mt-5 flex gap-2">
            {items.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Testimonio ${i + 1}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`size-2.5 rounded-full transition-all ${
                  i === index
                    ? "bg-brand-500"
                    : "bg-brand-500/25 hover:bg-brand-500/50"
                }`}
              />
            ))}
          </div>
        ) : null}
      </figure>
    </div>
  )
}
