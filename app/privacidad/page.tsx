import type { Metadata } from "next"

import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Política de privacidad y tratamiento de datos personales de NurseConnect (Ley N.º 29733).",
}

export default function PrivacidadPage() {
  return (
    <LegalPage
      type="privacy_policy"
      eyebrow="Legal"
      title="Política de privacidad"
    />
  )
}
