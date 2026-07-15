"use server"

const API_URL = process.env.API_URL ?? "http://localhost:8080/api/v1"

export type BlogCommentFormState = {
  status: "idle" | "success" | "error"
  message?: string
}

export async function submitBlogComment(
  slug: string,
  _prev: BlogCommentFormState,
  formData: FormData
): Promise<BlogCommentFormState> {
  const name = String(formData.get("name") ?? "").trim()
  const email = String(formData.get("email") ?? "").trim()
  const content = String(formData.get("content") ?? "").trim()
  // Honeypot: campo invisible para humanos; si viene lleno es un bot.
  const website = String(formData.get("website") ?? "")

  if (website) {
    // Éxito falso: no persistimos ni delatamos el honeypot.
    return { status: "success" }
  }

  if (!name || !email || !content) {
    return {
      status: "error",
      message: "Completa tu nombre, correo y comentario.",
    }
  }

  try {
    const res = await fetch(`${API_URL}/public/blog-posts/${slug}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, content }),
    })

    if (res.status === 429) {
      return {
        status: "error",
        message: "Has comentado varias veces seguidas. Espera unos minutos.",
      }
    }
    if (!res.ok) {
      const body = await res.json().catch(() => null)
      return {
        status: "error",
        message: body?.message ?? "No pudimos publicar tu comentario. Inténtalo de nuevo.",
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
