import type { MetadataRoute } from "next"

const SITE_URL = "https://m-rail.pl"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/oferta/wynajem-sprzetu", priority: 0.9 },
    { path: "/oferta/wykonawstwo", priority: 0.8 },
    { path: "/oferta", priority: 0.7 },
    { path: "/realizacje", priority: 0.7 },
    { path: "/o-firmie", priority: 0.6 },
    { path: "/kontakt", priority: 0.6 },
    { path: "/kariera", priority: 0.3 },
    { path: "/polityka-cookies", priority: 0.2 },
  ]
  return pages.map(({ path, priority }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  }))
}
