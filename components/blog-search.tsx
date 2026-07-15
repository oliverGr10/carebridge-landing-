"use client"

import { useMemo, useState } from "react"
import Link from "next/link"

import { CmsImage } from "@/components/cms-image"
import { Reveal } from "@/components/reveal"
import type { BlogPostSummary } from "@/lib/api"

export function BlogSearch({ posts }: { posts: BlogPostSummary[] }) {
  const [query, setQuery] = useState("")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter((p) =>
      `${p.title} ${p.excerpt ?? ""}`.toLowerCase().includes(q)
    )
  }, [posts, query])

  return (
    <div className="space-y-10">
      <div className="mx-auto max-w-md">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar en el blog…"
          className="w-full rounded-full border border-brand-900/10 bg-white/80 px-5 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"
        />
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-sm text-muted">
          No encontramos artículos que coincidan con “{query}”.
        </p>
      ) : (
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((post, i) => (
            <Reveal key={post.id} delay={(i % 3) * 80}>
              <Link
                href={`/blog/${post.slug}`}
                className="group block overflow-hidden rounded-3xl bg-surface shadow-sm ring-1 ring-black/5 transition-transform hover:scale-[1.02]"
              >
                <CmsImage src={post.image_url} alt={post.title} className="h-44 w-full" />
                <div className="space-y-2 p-5">
                  {post.published_at ? (
                    <p className="text-xs font-bold uppercase tracking-wide text-brand-500">
                      {new Date(post.published_at).toLocaleDateString("es-PE", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  ) : null}
                  <h2 className="text-lg font-bold leading-snug group-hover:text-brand-600">
                    {post.title}
                  </h2>
                  {post.excerpt ? (
                    <p className="line-clamp-2 text-sm text-muted">{post.excerpt}</p>
                  ) : null}
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  )
}
