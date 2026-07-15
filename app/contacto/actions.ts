"use server"

const API_URL = process.env.API_URL ?? "http://localhost:8080/api/v1"

export type ContactFormState = {
  status: "idle" | "success" | "error"
  message?: string
}

export async function submitContactLead(
  _prev: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const name = String(formData.get("name") ?? "").trim()
  const phone = String(formData.get("phone") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const message = String(formData.get("message") ?? "").trim()
  // Honeypot: campo invisible para humanos; si viene lleno es un bot.
  const website = String(formData.get("website") ?? "")

  if (website) {
    // Éxito falso: no persistimos ni delatamos el honeypot.
    return { status: "success" }
  }

  if (!name || !message) {
    return {
      status: "error",
      message: "Cuéntanos tu nombre y qué necesitas.",
    }
  }
  if (!phone && !email) {
    return {
      status: "error",
      message: "Déjanos al menos un teléfono o un correo para responderte.",
    }
  }

  try {
    const res = await fetch(`${API_URL}/public/contact-leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name,
        phone: phone || null,
        email: email || null,
        message,
      }),
    })

    if (res.status === 429) {
      return {
        status: "error",
        message:
          "Has enviado varios mensajes seguidos. Espera unos minutos o llámanos directamente.",
      }
    }
    if (!res.ok) {
      const body = await res.json().catch(() => null)
      return {
        status: "error",
        message:
          body?.message ??
          "No pudimos enviar tu mensaje. Inténtalo de nuevo o llámanos.",
      }
    }

    return { status: "success" }
  } catch {
    return {
      status: "error",
      message: "No pudimos conectar con el servidor. Inténtalo en un momento.",
    }
  }
}
