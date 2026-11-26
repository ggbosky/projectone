import type { MetadataRoute } from "next"
import { site } from "@/lib/site"

export const dynamic = "force-static"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = `https://${site.domain}`
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}${site.legal.privacyPath}`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}${site.legal.cookiesPath}`, changeFrequency: "yearly", priority: 0.3 },
  ]
}
