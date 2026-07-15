import type { Metadata } from "next"
import Link from "next/link"

import { CmsImage } from "@/components/cms-image"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { getStories } from "@/lib/api"

export const metadata: Metadata = {
  title: "Nosotros — Nuestra historia",
  description:
    "NurseConnect: quiénes somos, cómo nacimos y por qué miles de familias en Lima confían en nuestro equipo de enfermería a domicilio.",
}

export default async function NosotrosPage() {
  const stories = await getStories()

  return (
    <>
      <PageHero
        eyebrow="Nosotros"
        title="Cuidar personas es lo que sabemos hacer"
        description="Nuestra historia, nuestro equipo y la forma en que trabajamos."
      />

      <div className="mx-auto max-w-5xl space-y-16 px-4 py-16 sm:px-6">
        {stories.map((story, i) => (
          <Reveal key={story.id}>
            <article
              className={`grid items-center gap-8 md:grid-cols-2 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <CmsImage
                src={story.image_url}
                alt={`Historia de NurseConnect ${i + 1}`}
                className="h-64 w-full rounded-3xl shadow-md"
              />
              <div
                className="prose-site text-[15px] leading-relaxed text-foreground/85"
                dangerouslySetInnerHTML={{ __html: story.description }}
              />
            </article>
          </Reveal>
        ))}

        <Reveal>
          <div className="rounded-3xl bg-gradient-to-r from-brand-600 to-brand-500 p-8 text-center text-white sm:p-10">
            <h2 className="text-2xl font-bold">¿Conversamos sobre tu caso?</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-white/85">
              Cada paciente es distinto. Cuéntanos qué necesitas y te
              orientamos sin compromiso.
            </p>
            <Link
              href="/contacto"
              className="mt-6 inline-block rounded-full bg-white px-7 py-3 text-sm font-bold text-brand-700 transition-transform hover:scale-[1.04]"
            >
              Ir a contacto
            </Link>
          </div>
        </Reveal>
      </div>
    </>
  )
}
