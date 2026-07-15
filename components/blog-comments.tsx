"use client"

import { useActionState } from "react"

import { submitBlogComment, type BlogCommentFormState } from "@/app/blog/actions"
import type { BlogComment } from "@/lib/api"

const initialState: BlogCommentFormState = { status: "idle" }

const inputClass =
  "w-full rounded-xl border border-brand-900/10 bg-white/80 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"

function CommentForm({ slug }: { slug: string }) {
  const action = submitBlogComment.bind(null, slug)
  const [state, formAction, isPending] = useActionState(action, initialState)

  if (state.status === "success") {
    return (
      <div className="glass rounded-2xl p-6 text-center shadow-[var(--shadow-soft)]">
        <div className="neu-raised mx-auto flex size-12 items-center justify-center rounded-full text-xl text-brand-600">
          ✓
        </div>
        <h3 className="mt-3 text-lg font-bold">¡Gracias por tu comentario!</h3>
        <p className="mx-auto mt-1.5 max-w-sm text-sm text-muted">
          Lo revisaremos y lo publicaremos pronto.
        </p>
      </div>
    )
  }

  return (
    <form action={formAction} className="glass space-y-4 rounded-2xl p-6 shadow-[var(--shadow-soft)]">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="bc-name" className="mb-1.5 block text-sm font-bold">
            Nombre *
          </label>
          <input
            id="bc-name"
            name="name"
            required
            maxLength={200}
            placeholder="¿Cómo te llamas?"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="bc-email" className="mb-1.5 block text-sm font-bold">
            Correo *
          </label>
          <input
            id="bc-email"
            name="email"
            type="email"
            required
            maxLength={255}
            placeholder="tucorreo@ejemplo.com"
            className={inputClass}
          />
          <p className="mt-1 text-xs text-muted">No se hará público.</p>
        </div>
      </div>

      <div>
        <label htmlFor="bc-content" className="mb-1.5 block text-sm font-bold">
          Comentario *
        </label>
        <textarea
          id="bc-content"
          name="content"
          required
          rows={4}
          maxLength={3000}
          placeholder="Escribe tu comentario…"
          className={inputClass}
        />
      </div>

      {/* Honeypot anti-spam: invisible para humanos */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
      />

      {state.status === "error" ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{state.message}</p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="neu-solid rounded-full px-7 py-3 text-sm font-bold text-white transition-transform hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100"
      >
        {isPending ? "Publicando…" : "Publicar comentario"}
      </button>
    </form>
  )
}

export function BlogComments({
  slug,
  comments,
}: {
  slug: string
  comments: BlogComment[]
}) {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">
        {comments.length > 0 ? `Comentarios (${comments.length})` : "Deja un comentario"}
      </h2>

      {comments.length > 0 ? (
        <ul className="space-y-4">
          {comments.map((c) => (
            <li key={c.id} className="rounded-2xl bg-surface p-5 shadow-sm ring-1 ring-black/5">
              <div className="flex items-center justify-between">
                <p className="font-bold">{c.name}</p>
                <p className="text-xs text-muted">
                  {new Date(c.created_at).toLocaleDateString("es-PE", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.content}</p>
            </li>
          ))}
        </ul>
      ) : null}

      <CommentForm slug={slug} />
    </div>
  )
}
