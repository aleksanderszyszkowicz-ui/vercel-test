import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PhotoCarousel } from "@/components/photo-carousel"
import { homeRentalPhotos, worksPhotos } from "@/lib/site"

/** Dwa główne bloki strony głównej: wynajem sprzętu (wyróżniony) i wykonawstwo. */
export function ServiceBlocks() {
  return (
    <>
      {/* Wynajem sprzętu: główny nacisk */}
      <section id="wynajem" className="bg-ink py-16 text-white md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16">
          <PhotoCarousel photos={homeRentalPhotos} className="aspect-[4/5] lg:aspect-[5/6]" />
          <div>
            <p className="eyebrow !text-white/45">Wynajem sprzętu</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold md:text-5xl">
              Wynajem sprzętu budowlanego i kolejowego
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/70">
              Udostępniamy własny sprzęt do prac torowych. Zapytaj o dostępność maszyn w Twoim terminie.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/oferta/wynajem-sprzetu"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b81116]"
              >
                Zobacz sprzęt do wynajęcia
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/kontakt#dzial-wynajmu"
                className="inline-flex items-center justify-center rounded-md border border-white/20 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-white"
              >
                Zapytaj o dostępność
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Wykonawstwo */}
      <section id="wykonawstwo" className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="eyebrow">Wykonawstwo</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-ink md:text-5xl">
              Wykonawstwo infrastruktury kolejowej
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted-foreground">
              Budowa i renowacja linii kolejowych, infrastruktury stacyjnej oraz obiektów inżynierii lądowej.
            </p>
            <Link
              href="/oferta/wykonawstwo"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-ink px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-black"
            >
              Zakres prac
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <PhotoCarousel photos={worksPhotos} className="order-1 lg:order-2" />
        </div>
      </section>
    </>
  )
}
