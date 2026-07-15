import { HeartbeatLine } from "@/components/heartbeat-line"

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <section className="section-bg-tint relative overflow-hidden border-b border-brand-100">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-12 sm:px-6">
        <p className="text-sm font-bold uppercase tracking-widest text-brand-500">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
          {title}
        </h1>
        {description ? (
          <p className="mt-4 max-w-xl leading-relaxed text-muted">{description}</p>
        ) : null}
        <HeartbeatLine className="mt-6 h-5 w-56 text-brand-500" />
      </div>
    </section>
  )
}
