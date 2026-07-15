"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { BrandMark } from "@/components/brand-mark"
import type { SiteSettings } from "@/lib/api"

const NAV = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/#testimonios", label: "Testimonios" },
  { href: "/blog", label: "Blog" },
  { href: "/contacto", label: "Contacto" },
]

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  )
}

function MailIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-10 6L2 7" />
    </svg>
  )
}

/**
 * Header de dos niveles (estilo referencia): barra superior con logo,
 * datos de contacto y CTA; debajo, pastilla de navegación flotante que se
 * superpone al inicio del contenido.
 */
export function SiteHeader({ settings }: { settings: SiteSettings }) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const phone = settings.contact_phones?.split("/")[0]?.trim()

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div
        aria-hidden
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, var(--aurora-copper), var(--brand-blue-600), var(--aurora-copper))",
        }}
      />
      {/* Nivel 1: logo + contacto + CTA */}
      <div className="flex h-16 items-center gap-4 px-4 sm:px-6 lg:px-10">
        <Link
          href="/"
          className="flex shrink-0 items-center transition-transform hover:scale-[1.03]"
          aria-label="NurseConnect — Inicio"
        >
          <BrandMark textClassName="h-8" />
        </Link>

        <div className="ml-auto hidden items-center gap-7 lg:flex">
          {phone ? (
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="group flex items-center gap-2.5"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                <PhoneIcon className="size-4" />
              </span>
              <span>
                <span className="block text-[11px] font-bold tracking-wide text-muted uppercase">
                  Llámanos
                </span>
                <span className="block text-sm font-bold group-hover:text-brand-600">
                  {phone}
                </span>
              </span>
            </a>
          ) : null}
          {settings.contact_email ? (
            <a
              href={`mailto:${settings.contact_email}`}
              className="group flex items-center gap-2.5"
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-brand-100 text-brand-600">
                <MailIcon className="size-4" />
              </span>
              <span>
                <span className="block text-[11px] font-bold tracking-wide text-muted uppercase">
                  Escríbenos
                </span>
                <span className="block text-sm font-bold group-hover:text-brand-600">
                  {settings.contact_email}
                </span>
              </span>
            </a>
          ) : null}
        </div>

        <div className="ml-auto flex items-center gap-2 lg:ml-8">
          <Link
            href="/contacto"
            className="hidden rounded-full border-2 border-brand-500 px-5 py-2 text-sm font-bold text-brand-600 transition-colors hover:bg-brand-500 hover:text-white sm:inline-flex"
          >
            Solicita tu servicio
          </Link>
          <button
            type="button"
            className="flex size-10 items-center justify-center rounded-md text-foreground/70 md:hidden"
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Colchón: la pastilla cuelga sobre este espacio, no sobre el contacto */}
      <div aria-hidden className="hidden h-6 md:block" />

      {/* Nivel 2: barra de navegación colgando del header (estilo referencia) */}
      <div className="pointer-events-none absolute inset-x-0 top-full z-40 hidden justify-center px-6 md:flex">
        <nav
          aria-label="Principal"
          className="glass pointer-events-auto flex -translate-y-1/2 items-center rounded-full px-4 py-1 shadow-[var(--shadow-soft-lg)]"
        >
          {NAV.map((item, i) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : !item.href.startsWith("/#") && pathname.startsWith(item.href)
            return (
              <span key={item.href} className="flex items-center">
                {i > 0 ? (
                  <span aria-hidden className="h-4 w-px bg-brand-900/10" />
                ) : null}
                <Link
                  href={item.href}
                  className={`px-5 py-2.5 text-sm font-bold transition-colors ${
                    active
                      ? "text-brand-600"
                      : "text-foreground/65 hover:text-brand-500"
                  }`}
                >
                  {item.label}
                </Link>
              </span>
            )
          })}
        </nav>
      </div>

      {open ? (
        <nav
          className="border-t border-brand-900/5 bg-white px-4 py-3 md:hidden"
          aria-label="Principal móvil"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-md px-3 py-2.5 text-sm font-bold text-foreground/80 hover:bg-brand-50"
            >
              {item.label}
            </Link>
          ))}
          {phone ? (
            <a
              href={`tel:${phone.replace(/\s/g, "")}`}
              className="neu-solid mt-2 flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-white"
            >
              <PhoneIcon className="size-4" />
              {phone}
            </a>
          ) : null}
        </nav>
      ) : null}
    </header>
  )
}
