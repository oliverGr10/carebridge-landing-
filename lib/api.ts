const API_URL = process.env.API_URL ?? "http://localhost:8080/api/v1"

const REVALIDATE_SECONDS = 300

export type Banner = {
  id: string
  image_url: string
  title: string | null
  link_url: string | null
  sort_order: number
}

export type WebService = {
  id: string
  title: string
  description: string
  image_url: string | null
  sort_order: number
}

export type Testimonial = {
  id: string
  name: string
  position: string | null
  company: string | null
  content: string
  image_url: string | null
  sort_order: number
}

export type Story = {
  id: string
  image_url: string
  description: string
  sort_order: number
}

export type BlogPostSummary = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  image_url: string | null
  published_at: string | null
}

export type BlogPostDetail = {
  id: string
  title: string
  slug: string
  excerpt: string | null
  content: string
  image_url: string | null
  published_at: string | null
}

export type BlogComment = {
  id: string
  name: string
  content: string
  created_at: string
}

export type LegalDoc = {
  version_number: number
  content: string
  published_at: string | null
}

export type SiteSettings = {
  business_hours?: string
  contact_email?: string
  contact_phones?: string
  social_facebook?: string
  social_instagram?: string
}

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${API_URL}/public${path}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  })
  if (!res.ok) {
    throw new Error(`API pública respondió ${res.status} en ${path}`)
  }
  return res.json()
}

function bySortOrder<T extends { sort_order: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => a.sort_order - b.sort_order)
}

export async function getBanners(): Promise<Banner[]> {
  return bySortOrder(await get<Banner[]>("/banners?audience=web"))
}

export async function getWebServices(): Promise<WebService[]> {
  return bySortOrder(await get<WebService[]>("/web-services"))
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return bySortOrder(await get<Testimonial[]>("/testimonials"))
}

export async function getStories(): Promise<Story[]> {
  return bySortOrder(await get<Story[]>("/stories"))
}

export async function getBlogPosts(): Promise<BlogPostSummary[]> {
  return get<BlogPostSummary[]>("/blog-posts")
}

export async function getBlogPost(slug: string): Promise<BlogPostDetail | null> {
  const res = await fetch(`${API_URL}/public/blog-posts/${slug}`, {
    next: { revalidate: REVALIDATE_SECONDS },
  })
  if (res.status === 404) return null
  if (!res.ok) throw new Error(`API pública respondió ${res.status} en /blog-posts/${slug}`)
  return res.json()
}

export async function getBlogComments(slug: string): Promise<BlogComment[]> {
  return get<BlogComment[]>(`/blog-posts/${slug}/comments`)
}

export async function getLegal(
  type: "terms_and_conditions" | "privacy_policy"
): Promise<LegalDoc> {
  return get<LegalDoc>(`/legal/${type}`)
}

export async function getSettings(): Promise<SiteSettings> {
  // A diferencia del /site/settings interno (lista key/value), el público
  // devuelve directamente el objeto con las claves whitelisted.
  return get<SiteSettings>("/settings")
}

/** Primer teléfono de contact_phones ("01 304 3018 / +51 973 157 751"). */
export function firstPhone(settings: SiteSettings): string | null {
  return settings.contact_phones?.split("/")[0]?.trim() ?? null
}


export function whatsappNumber(settings: SiteSettings): string | null {
  const mobile = settings.contact_phones
    ?.split("/")
    .map((p) => p.replace(/\D/g, ""))
    .find((p) => p.length >= 11 && p.startsWith("51"))
  return mobile ?? null
}
