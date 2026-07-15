import type { Metadata } from "next"

import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: "Términos y condiciones del servicio de NurseConnect.",
}

export default function TerminosPage() {
  return (
    <LegalPage
      type="terms_and_conditions"
      eyebrow="Legal"
      title="Términos y condiciones"
    />
  )
}
