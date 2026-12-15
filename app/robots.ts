import type { MetadataRoute } from "next"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/oferta/projektowanie"] },
    sitemap: "https://m-rail.pl/sitemap.xml",
    host: "https://m-rail.pl",
  }
}
