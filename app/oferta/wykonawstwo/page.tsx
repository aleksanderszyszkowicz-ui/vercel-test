import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Hammer, Layers, Shovel, TrainTrack } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { PhotoCarousel } from "@/components/photo-carousel"
import { wykonawstwoPhotos } from "@/lib/site"

export const metadata: Metadata = { alternates: { canonical: "/oferta/wykonawstwo" },
  title: "Wykonawstwo infrastruktury kolejowej",
  description:
    "Kompleksowa realizacja inwestycji kolejowych: branża torowa, peronowa, prace rozbiórkowe i ziemne.",
}

const scope = [
  {
    icon: TrainTrack,
    title: "Branża torowa",
    items: [
      "Kompleksowy montaż nawierzchni torowej",
      "Montaż rozjazdów zwykłych oraz blokowych",
      "Wymiana wstawek torowych",
      "Regulacja naprężeń w torze bezstykowym",
      "Montaż przejazdów",
      "Prace naprawcze i utrzymaniowe",
      "Nawiercanie szyn",
    ],
  },
  {
    icon: Layers,
    title: "Branża peronowa",
    lead: "Kompleksowy montaż peronów w każdej technologii, w tym:",
    items: ["L+P", "S+K", "Montaż izolacji, wylewki, prace brukowe"],
  },
  {
    icon: Hammer,
    title: "Prace rozbiórkowe",
    items: ["Rozbiórki peronów", "Rozbiórki torów", "Rozbiórki przejazdów", "Inne prace rozbiórkowe"],
  },
  {
    icon: Shovel,
    title: "Prace ziemne",
    items: ["Korytowanie", "Wymiana gruntu", "Nasypy", "Wykopy"],
  },
]

export default function WykonawstwoPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="Wykonawstwo"
        subtitle="Oferta"
        description="Kompleksowe wykonawstwo infrastruktury kolejowej i obiektów inżynierii lądowej."
      />

      {/* Zakres prac */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-ink md:text-4xl">Zakres prac</h2>
              <p className="mt-3 text-lg text-muted-foreground">Kompleksowa realizacja inwestycji kolejowych</p>
            </div>
            <PhotoCarousel photos={wykonawstwoPhotos} />
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {scope.map(({ icon: Icon, title, lead, items }) => (
              <div key={title} className="rounded-lg border border-border p-7">
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-ink text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
                </div>
                {lead && <p className="mt-4 text-sm font-medium text-ink">{lead}</p>}
                <ul className="mt-4 flex flex-col gap-2 text-sm text-muted-foreground">
                  {items.map((it) => (
                    <li key={it} className="flex gap-2.5">
                      <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-rail" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/realizacje"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ink/15 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Zobacz nasze realizacje
            </Link>
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-black"
            >
              Porozmawiajmy o inwestycji
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

    </div>
  )
}
