import type { Metadata } from "next"

import { ContactForm } from "@/components/contact-form"
import { PageHero } from "@/components/page-hero"
import { Reveal } from "@/components/reveal"
import { firstPhone, getSettings, whatsappNumber } from "@/lib/api"

export const metadata: Metadata = {
  title: "Contacto — Solicita tu servicio",
  description:
    "Escríbenos o llámanos para coordinar enfermería a domicilio en Lima y Callao. Respondemos muy rápido, todos los días.",
}

export default async function ContactoPage() {
  const settings = await getSettings()
  const phone = firstPhone(settings)
  const wa = whatsappNumber(settings)

  return (
    <>
      <PageHero
        eyebrow="Contacto"
        title="Cuéntanos qué necesitas"
        description="Completa el formulario y te contactamos, o escríbenos directo por WhatsApp si es urgente."
      />

      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
        <Reveal>
          <div className="space-y-6">
            <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-brand-500 p-6 text-white sm:p-8">
              <h2 className="text-xl font-bold">Atención inmediata</h2>
              <p className="mt-1 text-sm text-white/85">
                {settings.business_hours ?? "Todos los días"}
              </p>
              <div className="mt-5 space-y-3 text-sm">
                {settings.contact_phones ? (
                  <p>
                    <span className="font-bold">Teléfonos: </span>
                    {settings.contact_phones}
                  </p>
                ) : null}
                {settings.contact_email ? (
                  <p>
                    <span className="font-bold">Correo: </span>
                    {settings.contact_email}
                  </p>
                ) : null}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                {wa ? (
                  <a
                    href={`https://wa.me/${wa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-brand-700 transition-transform hover:scale-[1.04]"
                  >
                    WhatsApp
                  </a>
                ) : null}
                {phone ? (
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="rounded-full border-2 border-white/40 px-5 py-2 text-sm font-bold text-white hover:bg-white/10"
                  >
                    Llamar ahora
                  </a>
                ) : null}
              </div>
            </div>

            <div className="rounded-3xl bg-surface p-6 text-sm leading-relaxed text-muted shadow-sm ring-1 ring-black/5">
              <p className="font-bold text-foreground">Cobertura</p>
              <p className="mt-1">
                Atendemos en Lima Metropolitana y Callao, en el domicilio del
                paciente.
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <ContactForm />
        </Reveal>
      </div>
    </>
  )
}
