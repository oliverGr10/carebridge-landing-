import { PageHero } from "@/components/page-hero"
import { getLegal } from "@/lib/api"

export async function LegalPage({
  type,
  eyebrow,
  title,
}: {
  type: "terms_and_conditions" | "privacy_policy"
  eyebrow: string
  title: string
}) {
  const doc = await getLegal(type)

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        {doc.published_at ? (
          <p className="mb-6 text-sm text-muted">
            Versión {doc.version_number} — vigente desde{" "}
            {new Date(doc.published_at).toLocaleDateString("es-PE", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        ) : null}
        <div
          className="prose-site text-[15px] leading-relaxed text-foreground/85"
          dangerouslySetInnerHTML={{ __html: doc.content }}
        />
      </div>
    </>
  )
}
