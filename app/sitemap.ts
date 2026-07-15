import type { MetadataRoute } from "next"

const BASE = "https://icn.pe"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/servicios`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE}/nosotros`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/contacto`, lastModified: now, changeFrequency: "yearly", priority: 0.8 },
    { url: `${BASE}/terminos`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE}/privacidad`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ]
}
