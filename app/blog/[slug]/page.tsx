import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"

import { BlogComments } from "@/components/blog-comments"
import { CmsImage } from "@/components/cms-image"
import { Reveal } from "@/components/reveal"
import { getBlogComments, getBlogPost } from "@/lib/api"

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post) return { title: "Artículo no encontrado" }
  return {
    title: post.title,
    description: post.excerpt ?? undefined,
  }
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getBlogPost(slug)
  if (!post) notFound()

  const comments = await getBlogComments(slug)

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Reveal>
        <Link href="/blog" className="text-sm font-bold text-brand-600 hover:underline">
          ← Volver al blog
        </Link>

        <h1 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
          {post.title}
        </h1>
        {post.published_at ? (
          <p className="mt-2 text-sm text-muted">
            {new Date(post.published_at).toLocaleDateString("es-PE", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        ) : null}

        {post.image_url ? (
          <CmsImage
            src={post.image_url}
            alt={post.title}
            className="mt-8 h-64 w-full rounded-3xl sm:h-96"
          />
        ) : null}

        <div
          className="prose-site mt-8 text-[15px] leading-relaxed"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </Reveal>

      <div className="mt-16 border-t border-brand-900/10 pt-10">
        <BlogComments slug={slug} comments={comments} />
      </div>
    </div>
  )
}
