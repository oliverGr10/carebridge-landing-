import Image from "next/image"
import Link from "next/link"

import { CmsImage } from "@/components/cms-image"
import { HeartbeatLine } from "@/components/heartbeat-line"
import { HeroCircleCarousel } from "@/components/hero-circle-carousel"
import { Reveal } from "@/components/reveal"
import { TestimonialsShowcase } from "@/components/testimonials-showcase"
import {
  firstPhone,
  getBanners,
  getSettings,
  getTestimonials,
  getWebServices,
  whatsappNumber,
} from "@/lib/api"

const STEPS = [
  {
    title: "Cuéntanos qué necesitas",
    text: "Llámanos o escríbenos por WhatsApp: evaluamos el caso y te proponemos el servicio adecuado.",
    icon: "/icons/icono_phone.png",
  },
  {
    title: "Asignamos a tu profesional",
    text: "Enfermera o técnico certificado, con experiencia verificada y el perfil correcto para tu paciente.",
    icon: "/images/profesionales_2.png",
  },
  {
    title: "Cuidamos en tu hogar",
    text: "Atención puntual con seguimiento en tiempo real y reporte de cada visita.",
    icon: "/images/map_2.png",
  },
]

const TRUST = [
  {
    value: "24/7",
    label: "Disponibilidad todo el año",
    icon: (
      <path d="M12 7v5l3 3M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
    ),
  },
  {
    value: "+5,000",
    label: "Servicios atendidos",
    icon: (
      <path d="m5 13 4 4L19 7" />
    ),
  },
  {
    value: "+50",
    label: "Profesionales certificados",
    icon: (
      <>
        <circle cx="9" cy="8" r="3" />
        <path d="M2.5 20c.7-3.4 3.3-5.5 6.5-5.5s5.8 2.1 6.5 5.5M16 8.2a3 3 0 1 1 0 5.8M22 20c-.5-2.4-1.9-4.1-3.9-4.9" />
      </>
    ),
  },
  {
    value: "2018",
    label: "Cuidando hogares desde",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2.5" />
        <path d="M3 10h18M8 3v4M16 3v4" />
      </>
    ),
  },
]

/** Texto plano para las cards de servicio (el HTML completo vive en /servicios). */
function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
}

export default async function HomePage() {
  const [banners, services, testimonials, settings] = await Promise.all([
    getBanners(),
    getWebServices(),
    getTestimonials(),
    getSettings(),
  ])

  const phone = firstPhone(settings)
  const wa = whatsappNumber(settings)

  return (
    <>
      {/* ── Hero claro con carrusel circular (estilo referencia) ── */}
      <section className="section-bg-tint relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-20 -left-24 size-80 rounded-full bg-brand-300/15 blur-3xl"
        />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pt-20 pb-16 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:pt-24">
          <div>
            <Reveal>
              <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-widest text-brand-600 uppercase shadow-[var(--shadow-soft)]">
                <svg
                  viewBox="0 0 24 24"
                  className="size-3.5"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M12 21s-7.5-4.9-9.7-9.2C.7 8.6 2.5 5 6 5c2 0 3.4 1.1 4 2.2C10.6 6.1 12 5 14 5c3.5 0 5.3 3.6 3.7 6.8C15.5 16.1 12 21 12 21Z" />
                </svg>
                Enfermería a domicilio en Lima y Callao
              </span>
            </Reveal>
            <Reveal delay={100}>
              <h1 className="mt-5 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">
                El cuidado que tu familia merece,{" "}
                <span className="relative whitespace-nowrap text-brand-600">
                  en tu hogar
                  <HeartbeatLine className="absolute -bottom-3 left-0 h-4 w-full text-brand-400" />
                </span>
              </h1>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted">
                Enfermeras y técnicos certificados que atienden donde más
                importa: al lado de los tuyos. Coordinamos, supervisamos y te
                reportamos cada visita.
              </p>
            </Reveal>
            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contacto"
                  className="neu-solid rounded-full px-7 py-3.5 text-sm font-bold text-white transition-transform hover:scale-[1.04] active:scale-100"
                >
                  Solicita tu servicio
                </Link>
                {wa ? (
                  <a
                    href={`https://wa.me/${wa}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border-2 border-brand-500/20 px-7 py-3 text-sm font-bold text-brand-600 transition-colors hover:border-brand-400 hover:bg-brand-50"
                  >
                    Escríbenos por WhatsApp
                  </a>
                ) : null}
              </div>
            </Reveal>
            {phone ? (
              <Reveal delay={400}>
                <p className="mt-6 text-sm text-muted">
                  ¿Prefieres llamar?{" "}
                  <a
                    href={`tel:${phone.replace(/\s/g, "")}`}
                    className="font-bold text-brand-600 hover:underline"
                  >
                    {phone}
                  </a>{" "}
                  · {settings.business_hours}
                </p>
              </Reveal>
            ) : null}
          </div>

          <Reveal delay={200}>
            <HeroCircleCarousel banners={banners} />
          </Reveal>
        </div>
      </section>

      {/* ── Cifras de confianza ──────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {TRUST.map((item, i) => (
            <Reveal key={item.label} delay={i * 100}>
              <div className="flex h-full flex-col items-center gap-3 rounded-2xl bg-surface px-4 py-6 text-center shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-soft-lg)]">
                <span className="neu-solid flex size-12 items-center justify-center rounded-full text-white">
                  <svg
                    viewBox="0 0 24 24"
                    className="size-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    {item.icon}
                  </svg>
                </span>
                <p className="text-2xl font-bold text-brand-600 sm:text-3xl">
                  {item.value}
                </p>
                <p className="text-sm text-muted">{item.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Servicios: banner cyan + cards superpuestas ──────── */}
      <section className="mx-auto max-w-6xl px-4 pt-4 pb-20 sm:px-6">
        <Reveal>
          <div className="rounded-[2.5rem] bg-gradient-to-br from-brand-600 to-brand-500 px-8 pt-12 pb-32 text-white sm:px-12">
            <div className="grid gap-6 md:grid-cols-2 md:items-center">
              <h2 className="max-w-md text-3xl font-bold tracking-tight sm:text-4xl">
                Atención profesional para cada necesidad
              </h2>
              <p className="text-sm leading-relaxed text-white/85 md:text-base">
                Todos nuestros servicios se realizan con personal certificado,
                supervisión permanente y reporte de cada visita, en la
                comodidad del hogar del paciente.
              </p>
            </div>
          </div>
        </Reveal>

        <div className="relative z-10 -mt-24 grid gap-5 px-2 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {services.slice(0, 4).map((service, i) => (
            <Reveal key={service.id} delay={i * 100}>
              <article className="flex h-full flex-col items-center rounded-2xl bg-white p-6 text-center shadow-[var(--shadow-soft-lg)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_60px_-16px_hsl(var(--shadow-color)/0.28)]">
                <div className="size-16 overflow-hidden rounded-full ring-4 ring-brand-100">
                  <CmsImage
                    src={service.image_url}
                    alt=""
                    className="h-full w-full"
                  />
                </div>
                <h3 className="mt-4 font-bold">{service.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">
                  {stripHtml(service.description)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 text-center">
          <Link
            href="/servicios"
            className="neu-solid inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white transition-transform hover:scale-[1.04] active:scale-100"
          >
            Ver todos los servicios
            <span aria-hidden>→</span>
          </Link>
        </Reveal>
      </section>

      {/* ── Cómo funciona + Testimonios ──────────────────────── */}
      <section className="section-bg-tint relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-brand-300/10 blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/3 -left-24 size-72 rounded-full bg-brand-500/10 blur-3xl"
        />

        {/* Cómo funciona */}
        <div className="relative mx-auto max-w-6xl px-4 pt-20 pb-16 sm:px-6">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-500">
              Así de simple
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Tu servicio en tres pasos
            </h2>
          </Reveal>
          <div className="relative mt-12 grid gap-10 md:grid-cols-3">
            <div
              aria-hidden
              className="absolute top-10 right-[16.6%] left-[16.6%] hidden border-t-2 border-dashed border-brand-500/25 md:block"
            />
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 150}>
                <div className="relative rounded-3xl bg-surface p-6 shadow-[var(--shadow-soft)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-soft-lg)]">
                  <div className="neu-solid relative flex size-[72px] items-center justify-center rounded-2xl p-2">
                    <div className="flex size-full items-center justify-center rounded-xl bg-white">
                      <Image
                        src={step.icon}
                        alt=""
                        width={34}
                        height={34}
                        className="size-[34px]"
                      />
                    </div>
                    <span className="absolute -top-2.5 -right-2.5 flex size-6 items-center justify-center rounded-full bg-white text-xs font-bold text-brand-600 ring-4 ring-brand-50">
                      {i + 1}
                    </span>
                  </div>
                  <h3 className="mt-5 text-lg font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {step.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

      </section>

      {/* ── Testimonios: racimo de avatares + cita rotativa ──── */}
      <section
        id="testimonios"
        className="relative scroll-mt-6 overflow-hidden bg-brand-50"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute top-0 right-0 size-96 -translate-y-1/4 translate-x-1/4 rounded-full bg-brand-100/70"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-0 size-80 -translate-x-1/3 -translate-y-1/3 rounded-full bg-brand-100/70"
        />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <Reveal>
            <p className="text-sm font-bold uppercase tracking-widest text-brand-500">
              Testimonios
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Familias y empresas que confían en NurseConnect
            </h2>
          </Reveal>
          <Reveal delay={150} className="mt-12">
            <TestimonialsShowcase testimonials={testimonials} />
          </Reveal>
        </div>
      </section>

      {/* ── CTA final ────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-r from-brand-800 via-brand-600 to-brand-500">
        <HeartbeatLine className="absolute inset-x-0 top-1/2 h-16 w-full -translate-y-1/2 text-white/10" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 text-center sm:px-6">
          <Reveal>
            <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Hoy es un buen día para darle a tu familia el cuidado que merece
            </h2>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contacto"
                className="rounded-full bg-white px-7 py-3.5 text-sm font-bold text-brand-800 transition-transform hover:scale-[1.04]"
              >
                Solicita tu servicio
              </Link>
              {phone ? (
                <a
                  href={`tel:${phone.replace(/\s/g, "")}`}
                  className="rounded-full border-2 border-white/40 px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
                >
                  Llámanos: {phone}
                </a>
              ) : null}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
