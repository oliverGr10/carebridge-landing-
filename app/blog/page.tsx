import type { Metadata } from "next"

import { BlogSearch } from "@/components/blog-search"
import { PageHero } from "@/components/page-hero"
import { getBlogPosts } from "@/lib/api"

export const metadata: Metadata = {
  title: "Blog — Enfermería a domicilio",
  description:
    "Consejos, guías y novedades sobre cuidado de adultos mayores y enfermería a domicilio en Lima y Callao.",
}

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Consejos para el cuidado en casa"
        description="Guías prácticas escritas por nuestro equipo de enfermería para acompañarte en el cuidado de tu familia."
      />

      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        {posts.length === 0 ? (
          <p className="text-center text-sm text-muted">
            Todavía no hay artículos publicados. Vuelve pronto.
          </p>
        ) : (
          <BlogSearch posts={posts} />
        )}
      </div>
    </>
  )
}
