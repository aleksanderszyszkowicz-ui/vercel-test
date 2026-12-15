import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { PhotoCarousel } from "@/components/photo-carousel"
import { worksPhotos } from "@/lib/site"

export const metadata: Metadata = {
  title: "Realizacje",
  description: "Realizacje M-Rail Infrastructure — prace przy infrastrukturze kolejowej.",
}

export default function RealizacjePage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="Realizacje"
        subtitle="Nasze projekty"
        description="Zdjęcia z naszych budów — prace torowe przy infrastrukturze kolejowej."
      />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <PhotoCarousel photos={worksPhotos} className="mx-auto max-w-5xl aspect-[3/2]" />
          <div className="mx-auto mt-10 flex max-w-5xl flex-col gap-3 sm:flex-row">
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
    </div>
  )
}
