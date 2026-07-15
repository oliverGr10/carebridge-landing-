"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"

import type { Banner } from "@/lib/api"

const INTERVAL_MS = 5000

export function HeroCircleCarousel({ banners }: { banners: Banner[] }) {
  const slides: { id: string; src: string; alt: string }[] = [
    {
      id: "doctora",
      src: "/images/doctora.png",
      alt: "Profesional de enfermería de NurseConnect",
    },
    ...banners
      .filter((b) => /^https?:\/\//.test(b.image_url))
      .map((b) => ({
        id: b.id,
        src: b.image_url,
        alt: b.title ?? "Promoción NurseConnect",
      })),
  ]
  const promos = banners.filter((b) => b.title)
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || slides.length < 2) return
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL_MS)
    return () => clearInterval(t)
  }, [paused, slides.length])

  const current =
    promos.length > 0 ? promos[index % promos.length] : null

  return (
    <div
      className="relative mx-auto w-full max-w-[460px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      role="region"
      aria-roledescription="carrusel"
      aria-label="Promociones"
    >
      <div className="relative aspect-[933/754]">
        <Image
          aria-hidden
          src="/images/Ellipse 36 (1).png"
          alt=""
          width={933}
          height={754}
          className="pointer-events-none absolute top-1/2 left-1/2 w-[94%] -translate-x-1/2 -translate-y-1/2"
          priority
        />
        {slides.map((slide, i) => {
          const active = i === index % slides.length
          return (
            <div
              key={slide.id}
              aria-hidden={!active}
              className={`absolute inset-x-[2%] top-0 bottom-0 transition-[opacity,transform] duration-1000 ease-in-out ${
                active ? "opacity-100 scale-100" : "opacity-0 scale-[0.97]"
              }`}
            >
              {slide.src.startsWith("/") ? (
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={707}
                  height={841}
                  className="h-full w-full object-contain object-bottom"
                  priority={i === 0}
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element -- imágenes del CMS con host variable
                <img
                  src={slide.src}
                  alt={slide.alt}
                  className="h-full w-full object-contain object-center"
                  loading="lazy"
                />
              )}
            </div>
          )
        })}
      </div>

      {/* Promos del CMS: chip rotativo + puntos */}
      {current ? (
        <div className="relative z-10 mt-4 flex flex-col items-center gap-3">
          <Link
            key={current.id}
            href={current.link_url ?? "/contacto"}
            className="glass reveal is-visible inline-flex max-w-full items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold text-brand-600 shadow-[var(--shadow-soft)] transition-colors hover:bg-brand-50"
          >
            <span aria-hidden>✦</span>
            <span className="truncate">{current.title}</span>
            <span className="underline">Ver más</span>
          </Link>
          {slides.length > 1 ? (
            <div className="flex gap-2">
              {slides.map((slide, i) => (
                <button
                  key={slide.id}
                  type="button"
                  aria-label={`Ir a la diapositiva ${i + 1}`}
                  aria-current={i === index % slides.length}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 rounded-full transition-all ${
                    i === index % slides.length
                      ? "w-6 bg-brand-500"
                      : "w-2.5 bg-brand-500/25 hover:bg-brand-500/50"
                  }`}
                />
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
