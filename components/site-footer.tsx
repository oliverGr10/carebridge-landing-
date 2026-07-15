import Image from "next/image"
import Link from "next/link"

import { BrandMark } from "@/components/brand-mark"
import type { SiteSettings } from "@/lib/api"

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-950 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <BrandMark invert iconClassName="size-7" textClassName="text-lg" />
          <p className="text-sm leading-relaxed text-white/70">
            Enfermeras y técnicos certificados a domicilio en Lima
            Metropolitana y Callao.
          </p>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-bold uppercase tracking-wide text-white/60">
            Contacto
          </p>
          {settings.contact_phones ? <p>{settings.contact_phones}</p> : null}
          {settings.contact_email ? (
            <p>
              <a
                href={`mailto:${settings.contact_email}`}
                className="hover:text-brand-300"
              >
                {settings.contact_email}
              </a>
            </p>
          ) : null}
          {settings.business_hours ? (
            <p className="text-white/70">{settings.business_hours}</p>
          ) : null}
          <div className="flex gap-3 pt-1">
            {settings.social_facebook ? (
              <a
                href={settings.social_facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex size-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-500"
              >
                <Image
                  src="/svg/facebook.svg"
                  alt=""
                  width={10}
                  height={20}
                  className="h-4 w-auto"
                />
              </a>
            ) : null}
            {settings.social_instagram ? (
              <a
                href={settings.social_instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex size-9 items-center justify-center rounded-full bg-white/10 transition-colors hover:bg-brand-500"
              >
                <Image
                  src="/svg/instagram.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="size-[18px]"
                />
              </a>
            ) : null}
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <p className="font-bold uppercase tracking-wide text-white/60">Legal</p>
          <p>
            <Link href="/terminos" className="hover:text-brand-300">
              Términos y condiciones
            </Link>
          </p>
          <p>
            <Link href="/privacidad" className="hover:text-brand-300">
              Política de privacidad
            </Link>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {year} NurseConnect. Todos los derechos reservados.
      </div>
    </footer>
  )
}
