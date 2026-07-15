import { CmsImage } from "@/components/cms-image"
import { HeartbeatLine } from "@/components/heartbeat-line"


export function HeroVisual({ imageUrl }: { imageUrl?: string | null }) {
  const hasImage = imageUrl != null && /^https?:\/\//.test(imageUrl)

  return (
    <div className="relative mx-auto w-full max-w-md lg:max-w-none">

      <div className="relative aspect-[4/3.4] overflow-hidden rounded-[2rem] shadow-2xl shadow-brand-900/20 ring-1 ring-black/5">
        {hasImage ? (
          <CmsImage src={imageUrl} alt="Atención de enfermería NurseConnect" className="h-full w-full" />
        ) : (
          <div className="relative h-full w-full bg-gradient-to-br from-brand-50 via-white to-brand-200/15">

            <svg className="absolute inset-0 h-full w-full text-brand-600/[0.05]" aria-hidden>
              <defs>
                <pattern id="cross" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path d="M22 14h4v8h8v4h-8v8h-4v-8h-8v-4h8z" fill="currentColor" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#cross)" />
            </svg>
            <HeartbeatLine className="absolute inset-x-6 top-[38%] h-14 w-auto text-brand-400/70" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-center">
              <p className="text-sm font-bold text-brand-800/70">
                Supervisión y reporte de cada visita
              </p>
            </div>
          </div>
        )}
      </div>

      <div className="float-slow absolute -top-5 -right-3 w-56 rounded-2xl bg-surface p-4 shadow-xl ring-1 ring-black/5 sm:-right-8">
        <div className="flex items-start gap-3">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </span>
          <div>
            <p className="text-sm font-bold leading-tight">Cita confirmada</p>
            <p className="mt-0.5 text-xs text-muted">
              Enfermera asignada · Hoy, 3:00 pm
            </p>
          </div>
        </div>
      </div>

      <div className="float-slower absolute -bottom-6 -left-3 rounded-2xl bg-surface px-5 py-3.5 shadow-xl ring-1 ring-black/5 sm:-left-8">
        <p className="text-xs text-muted">Calificación de clientes</p>
        <p className="text-lg font-bold text-brand-600">
          ★★★★★ <span className="text-sm font-medium text-foreground">4.9 / 5</span>
        </p>
      </div>

      <div className="float-slowest absolute top-[58%] -right-2 flex items-center gap-2 rounded-full bg-surface py-2 pr-4 pl-2 shadow-lg ring-1 ring-black/5 sm:-right-6">
        <span className="pulse-dot size-2.5 rounded-full bg-emerald-500" />
        <p className="text-xs font-bold">Disponibles ahora · 24/7</p>
      </div>
    </div>
  )
}
