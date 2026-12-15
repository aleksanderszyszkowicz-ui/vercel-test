import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Mail, Phone } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { PhotoCarousel } from "@/components/photo-carousel"
import { EquipmentCard } from "@/components/equipment-card"
import { equipment } from "@/lib/equipment"
import { company, rentalPhotos } from "@/lib/site"

export const metadata: Metadata = {
  title: "Wynajem naprężaczy szyn GEISMAR TH70 i wózków kolejowych",
  description:
    "Wynajem hydraulicznych naprężaczy szyn kolejowych GEISMAR TH70 z agregatem (700 kN) oraz wózków kolejowych od 400 zł/doba. Najem krótko- i długoterminowy. M-Rail Infrastructure, Wrocław.",
  alternates: { canonical: "/oferta/wynajem-sprzetu" },
  openGraph: {
    title: "Wynajem naprężaczy szyn GEISMAR TH70 i wózków kolejowych | M-Rail Infrastructure",
    images: [{ url: "/images/wynajem/geismar-th70-1.jpg" }],
  },
}

/** Dane strukturalne sprzętu dla Google. */
const productsLd = {
  "@context": "https://schema.org",
  "@graph": equipment.map((item) => ({
    "@type": "Product",
    name: item.name,
    description: item.description.join(" "),
    image: item.photos.map((p) => `https://m-rail.pl${p.src}`),
    brand: { "@type": "Brand", name: item.id.startsWith("geismar") ? "GEISMAR" : "M-Rail Infrastructure" },
    ...(item.id === "wozek-kolejowy"
      ? {
          offers: {
            "@type": "Offer",
            priceCurrency: "PLN",
            price: "400",
            availability: "https://schema.org/InStock",
            seller: { "@id": "https://m-rail.pl/#firma" },
          },
        }
      : {}),
  })),
}

const steps = [
  { title: "Zadzwoń lub napisz", text: "Powiedz, jakiego sprzętu potrzebujesz, gdzie i na jak długo." },
  { title: "Sprawdzamy dostępność", text: "Potwierdzamy, które maszyny są wolne w Twoim terminie." },
  { title: "Ustalamy warunki", text: "Uzgadniamy termin, okres wynajmu i warunki współpracy." },
]

export default function WynajemSprzetuPage() {
  return (
    <div className="flex flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productsLd) }} />
      <PageHeader
        title="Wynajem sprzętu"
        subtitle="Oferta"
        description="Wynajmujemy własny sprzęt kolejowy do prac torowych: hydrauliczne naprężacze szyn GEISMAR TH70 z agregatami oraz wózki kolejowe."
      />

      {/* Zdjęcia + szybki kontakt */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
          <PhotoCarousel photos={rentalPhotos} />
          <div className="rounded-lg bg-ink p-8 text-white md:p-10">
            <p className="eyebrow !text-primary">Zapytaj o dostępność</p>
            <p className="mt-3 font-display text-2xl font-bold">Potrzebujesz sprzętu w konkretnym terminie?</p>
            <div className="mt-6 flex flex-col gap-3">
              {[
                { label: company.phone, href: company.phoneHref },
                { label: company.phone2, href: company.phone2Href },
              ].map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  className="group flex items-center gap-3 rounded-md border border-white/15 px-4 py-3 font-display text-lg font-bold transition-colors hover:border-primary hover:bg-primary"
                >
                  <Phone className="h-5 w-5 text-primary transition-colors group-hover:text-white" />
                  {p.label}
                </a>
              ))}
              {["wynajem@m-rail.pl", company.email].map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}?subject=${encodeURIComponent("Wynajem sprzętu")}`}
                  className="group flex items-center gap-3 rounded-md border border-white/15 px-4 py-3 font-display text-lg font-bold transition-colors hover:border-primary hover:bg-primary"
                >
                  <Mail className="h-5 w-5 text-primary transition-colors group-hover:text-white" />
                  {email}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sprzęt do wynajęcia */}
      <section id="sprzet" className="scroll-mt-24 border-y border-border bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">Sprzęt do wynajęcia</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">Maszyny i sprzęt dostępne w naszej flocie.</p>
          <div className="mt-10 flex flex-col gap-8">
            {equipment.map((item) => (
              <EquipmentCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* Jak wynająć */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-bold text-ink md:text-4xl">Jak wynająć sprzęt</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.title} className="rounded-lg border border-border p-7">
                <h3 className="font-display text-xl font-bold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ol>
          <Link
            href="/kontakt#dzial-wynajmu"
            className="mt-10 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b81116]"
          >
            Zapytaj o wynajem
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
