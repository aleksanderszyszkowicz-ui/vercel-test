import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = { alternates: { canonical: "/oferta" }, title: "Oferta" }

const offers = [
  {
    href: "/oferta/wynajem-sprzetu",
    label: "Wynajem sprzętu",
    title: "Wynajem sprzętu budowlanego i kolejowego",
    text: "Własny sprzęt do prac torowych. Sprawdź, co możesz u nas wynająć.",
    image: "/images/wynajem/wozek-kolejowy-1.jpg",
    dark: true,
  },
  {
    href: "/oferta/wykonawstwo",
    label: "Wykonawstwo",
    title: "Wykonawstwo infrastruktury kolejowej",
    text: "Budowa i renowacja linii kolejowych, infrastruktury stacyjnej oraz obiektów inżynierii lądowej.",
    image: "/images/realizacje/montaz-toru.jpg",
    dark: false,
  },
]

export default function OfertaPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Oferta" subtitle="Nasze usługi" />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-2">
          {offers.map((o) => (
            <Link
              key={o.href}
              href={o.href}
              className={`group overflow-hidden rounded-lg border ${
                o.dark ? "border-ink bg-ink text-white" : "border-border bg-white text-ink"
              }`}
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={o.image}
                  alt=""
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-8">
                <p className={`eyebrow ${o.dark ? "!text-white/45" : ""}`}>{o.label}</p>
                <h2 className="mt-3 font-display text-2xl font-extrabold md:text-3xl">{o.title}</h2>
                <p className={`mt-3 ${o.dark ? "text-white/70" : "text-muted-foreground"}`}>{o.text}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Szczegóły
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
