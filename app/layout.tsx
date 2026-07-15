import type { Metadata } from "next"
import { Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"

import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { WhatsAppFab } from "@/components/whatsapp-fab"
import { getSettings } from "@/lib/api"

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL("https://icn.pe"),
  title: {
    default: "NurseConnect — Enfermeras a domicilio en Lima",
    template: "%s | NurseConnect",
  },
  description:
    "Servicio de enfermería a domicilio en Lima: enfermeras y técnicos certificados, disponibles 24/7 para el cuidado que tu familia merece.",
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "NurseConnect",
  },
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const settings = await getSettings()

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "NurseConnect",
    description:
      "Servicio de enfermería a domicilio en Lima Metropolitana y Callao.",
    url: "https://icn.pe",
    telephone: settings.contact_phones?.split("/")[0]?.trim(),
    email: settings.contact_email,
    openingHours: settings.business_hours,
    areaServed: ["Lima Metropolitana", "Callao"],
    sameAs: [settings.social_facebook, settings.social_instagram].filter(Boolean),
  }

  return (
    <html lang="es" className={`${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <SiteHeader settings={settings} />
        <main className="flex-1">{children}</main>
        <SiteFooter settings={settings} />
        <WhatsAppFab settings={settings} />
      </body>
    </html>
  )
}
