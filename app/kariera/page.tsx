import type { Metadata } from "next"
import { Mail } from "lucide-react"
import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = { alternates: { canonical: "/kariera" }, title: "Kariera" }

const careerEmail = "kadry@m-rail.pl"

export default function KarieraPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Kariera" subtitle="Dołącz do nas" />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-lg border border-border bg-secondary p-8 md:p-12">
            <h2 className="font-display text-2xl font-extrabold text-ink md:text-3xl">
              Obecnie nie prowadzimy rekrutacji
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Aktualnie nie poszukujemy pracowników na żadne stanowisko. Osoby szczególnie zainteresowane współpracą
              z nami prosimy o kontakt mailowy.
            </p>
            <a
              href={`mailto:${careerEmail}?subject=${encodeURIComponent("Współpraca z M-Rail Infrastructure")}`}
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-black"
            >
              <Mail className="h-4 w-4" />
              {careerEmail}
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
