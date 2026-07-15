"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

import type { Banner } from "@/lib/api"

export function PromoBar({ banners }: { banners: Banner[] }) {
  const promos = banners.filter((b) => b.title)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (promos.length < 2) return
    const t = setInterval(() => setIndex((i) => (i + 1) % promos.length), 5000)
    return () => clearInterval(t)
  }, [promos.length])

  if (promos.length === 0) return null
  const promo = promos[index]

  const content = (
    <span
      key={promo.id}
      className="reveal is-visible inline-flex items-center gap-2"
    >
      <span aria-hidden>✦</span>
      {promo.title}
      {promo.link_url ? <span className="underline">Ver más</span> : null}
    </span>
  )

  return (
    <div className="glass-strong text-center text-[13px] font-semibold text-brand-800">
      {promo.link_url ? (
        <Link href={promo.link_url} className="block px-4 py-2 hover:bg-brand-100/50">
          {content}
        </Link>
      ) : (
        <p className="px-4 py-2">{content}</p>
      )}
    </div>
  )
}
