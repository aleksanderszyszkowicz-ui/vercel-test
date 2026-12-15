import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { PhotoCarousel } from "@/components/photo-carousel"
import { realizacjePhotos } from "@/lib/site"
import { EditableContent } from "@/components/editable-content"

export const metadata: Metadata = { alternates: { canonical: "/realizacje" },
  title: "Realizacje",
  description: "Realizacje M-Rail Infrastructure — prace przy infrastrukturze kolejowej.",
}

export default function RealizacjePage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="Realizacje"
        subtitle="Nasze projekty"
        description="Zrealizowane przez nas inwestycje kolejowe."
      />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <PhotoCarousel photos={realizacjePhotos} className="mx-auto max-w-4xl aspect-[4/3]" />
          <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-3 sm:flex-row">
            <Link
              href="/oferta/wykonawstwo"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ink/15 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Zakres prac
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

      {/* Lista inwestycji */}
      <section className="border-t border-border bg-secondary py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="font-display text-3xl font-extrabold text-ink md:text-4xl">Lista inwestycji</h2>
          <p className="mt-3 text-muted-foreground">Wybrane inwestycje kolejowe, przy których pracowaliśmy.</p>
          <div className="mt-10">
            <EditableContent placeholder="Tu pojawi się lista zrealizowanych inwestycji — nazwa, miejsce, rok i zakres prac." />
          </div>
        </div>
      </section>
    </div>
  )
}
