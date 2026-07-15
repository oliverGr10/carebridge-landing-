import type { Metadata } from "next"
import Link from "next/link"

import { CmsImage } from "@/components/cms-image"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { getWebServices } from "@/lib/api"

export const metadata: Metadata = {
  title: "Servicios de enfermería a domicilio",
  description:
    "Enfermería a domicilio, procedimientos especializados, cuidado de adulto mayor y planes corporativos en Lima y Callao.",
}

export default async function ServiciosPage() {
  const services = await getWebServices()

  return (
    <>
      <PageHero
        eyebrow="Servicios"
        title="Atención profesional para cada necesidad"
        description="Todos nuestros servicios se realizan con personal certificado, supervisión permanente y reporte de cada visita."
      />

      <div className="mx-auto max-w-5xl space-y-10 px-4 py-16 sm:px-6">
        {services.map((service, i) => (
          <Reveal key={service.id}>
            <article
              className={`grid items-center gap-8 rounded-3xl bg-surface p-6 shadow-sm ring-1 ring-black/5 sm:p-8 md:grid-cols-2 ${
                i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
              }`}
            >
              <CmsImage
                src={service.image_url}
                alt={service.title}
                className="h-56 w-full rounded-2xl"
              />
              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  {service.title}
                </h2>
                <div
                  className="prose-site mt-3 text-[15px] text-muted"
                  dangerouslySetInnerHTML={{ __html: service.description }}
                />
                <Link
                  href="/contacto"
                  className="neu-solid mt-5 inline-block rounded-full px-6 py-2.5 text-sm font-bold text-white transition-transform hover:scale-[1.04]"
                >
                  Cotizar este servicio
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </>
  )
}
