import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Building2, Train, Warehouse } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { PhotoCarousel } from "@/components/photo-carousel"
import { EditableContent } from "@/components/editable-content"
import { worksPhotos } from "@/lib/site"

export const metadata: Metadata = {
  title: "Wykonawstwo infrastruktury kolejowej",
  description: "Budowa i renowacja linii kolejowych, infrastruktury stacyjnej oraz obiektów inżynierii lądowej.",
}

const scope = [
  { icon: Train, title: "Linie kolejowe", text: "Budowa i renowacja linii kolejowych." },
  { icon: Warehouse, title: "Infrastruktura stacyjna", text: "Budowa i renowacja infrastruktury stacyjnej." },
  { icon: Building2, title: "Inżynieria lądowa", text: "Wykonawstwo obiektów inżynierii lądowej." },
]

export default function WykonawstwoPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="Wykonawstwo"
        subtitle="Oferta"
        description="Kompleksowe wykonawstwo infrastruktury kolejowej i obiektów inżynierii lądowej."
      />

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl items-start gap-10 px-6 lg:grid-cols-2 lg:gap-16">
          <PhotoCarousel photos={worksPhotos} />
          <div>
            <span className="accent-bar" />
            <h2 className="mt-5 font-display text-3xl font-bold text-ink">Zakres prac</h2>
            <div className="mt-8 flex flex-col divide-y divide-border border-y border-border">
              {scope.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex items-start gap-5 py-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-secondary text-ink">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <span className="accent-bar" />
          <h2 className="mt-5 font-display text-3xl font-bold text-ink md:text-4xl">Co robimy</h2>
          <div className="mt-10">
            <EditableContent placeholder="Tu pojawi się szczegółowy opis prac — rodzaje robót, technologie, dla kogo pracujemy." />
          </div>
          <Link
            href="/kontakt"
            className="mt-10 inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-black"
          >
            Porozmawiajmy o inwestycji
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
