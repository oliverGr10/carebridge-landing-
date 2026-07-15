"use client"

import { useActionState } from "react"

import {
  submitContactLead,
  type ContactFormState,
} from "@/app/contacto/actions"

const initialState: ContactFormState = { status: "idle" }

const inputClass =
  "w-full rounded-xl border border-brand-900/10 bg-white/80 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted/60 focus:border-brand-400 focus:ring-2 focus:ring-brand-400/30"

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactLead,
    initialState
  )

  if (state.status === "success") {
    return (
      <div className="glass rounded-3xl p-8 text-center shadow-[var(--shadow-soft)]">
        <div className="neu-raised mx-auto flex size-14 items-center justify-center rounded-full text-2xl text-brand-600">
          ✓
        </div>
        <h2 className="mt-4 text-xl font-bold">¡Mensaje enviado!</h2>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
          Gracias por escribirnos. Nuestro equipo te contactará muy pronto para
          orientarte.
        </p>
      </div>
    )
  }

  return (
    <form
      action={formAction}
      className="glass space-y-4 rounded-3xl p-6 shadow-[var(--shadow-soft)] sm:p-8"
    >
      <div>
        <label htmlFor="cf-name" className="mb-1.5 block text-sm font-bold">
          Nombre completo *
        </label>
        <input
          id="cf-name"
          name="name"
          required
          maxLength={120}
          placeholder="¿Cómo te llamas?"
          className={inputClass}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-phone" className="mb-1.5 block text-sm font-bold">
            Teléfono
          </label>
          <input
            id="cf-phone"
            name="phone"
            type="tel"
            maxLength={20}
            placeholder="999 999 999"
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="cf-email" className="mb-1.5 block text-sm font-bold">
            Correo
          </label>
          <input
            id="cf-email"
            name="email"
            type="email"
            maxLength={120}
            placeholder="tucorreo@ejemplo.com"
            className={inputClass}
          />
        </div>
      </div>
      <p className="text-xs text-muted">
        * Déjanos al menos un teléfono o un correo.
      </p>

      <div>
        <label htmlFor="cf-message" className="mb-1.5 block text-sm font-bold">
          ¿En qué podemos ayudarte? *
        </label>
        <textarea
          id="cf-message"
          name="message"
          required
          rows={4}
          maxLength={2000}
          placeholder="Cuéntanos sobre el paciente, el tipo de cuidado que necesita y el distrito."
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
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.message}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isPending}
        className="neu-solid w-full rounded-full px-7 py-3.5 text-sm font-bold text-white transition-transform hover:scale-[1.02] disabled:opacity-60 disabled:hover:scale-100"
      >
        {isPending ? "Enviando…" : "Enviar mensaje"}
      </button>
    </form>
  )
}
