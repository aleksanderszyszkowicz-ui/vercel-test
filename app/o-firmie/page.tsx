import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Gauge, HardHat, ImagePlus, MapPinned, Users } from "lucide-react"
import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = {
  title: "O firmie",
  description:
    "M-Rail Infrastructure — rodzinna firma z wieloletnim doświadczeniem w branży kolejowej. Wykonawstwo i wynajem sprzętu budowlanego.",
}

const values = [
  {
    icon: Users,
    title: "Rodzinna firma",
    text: "Wieloletnie doświadczenie w branży kolejowej.",
  },
  {
    icon: HardHat,
    title: "Własny zespół",
    text: "Wykwalifikowane brygady, operatorzy maszyn oraz inżynierowie z uprawnieniami wykonawczymi i projektowymi.",
  },
  {
    icon: Gauge,
    title: "Szybkość",
    text: "Szybkie działanie to nasz priorytet — w wykonawstwie i w wynajmie sprzętu.",
  },
  {
    icon: MapPinned,
    title: "Mobilność",
    text: "Działamy mobilnie: ludzie i sprzęt trafiają tam, gdzie są potrzebni.",
  },
]

export default function OFirmiePage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="O firmie" subtitle="Kim jesteśmy" />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <span className="accent-bar" />
            <h2 className="mt-5 font-display text-3xl font-extrabold text-ink md:text-4xl">
              Rodzinna firma z kolejowym doświadczeniem
            </h2>
            <div className="mt-6 flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                <strong className="font-semibold text-ink">M-Rail Infrastructure</strong> to rodzinna firma z
                wieloletnim doświadczeniem w branży kolejowej. Na co dzień pracujemy przy infrastrukturze kolejowej
                i wiemy, że na budowie liczy się każdy dzień.
              </p>
              <p>
                Nasz zespół tworzą wykwalifikowane brygady, doświadczeni operatorzy maszyn oraz inżynierowie
                z uprawnieniami wykonawczymi i projektowymi.
              </p>
              <p>
                W branży cenią nas przede wszystkim za <strong className="font-semibold text-ink">szybkość
                i mobilność</strong>. Poza wykonawstwem oferujemy wynajem sprawdzonego sprzętu budowlanego — i tu
                obowiązuje ta sama zasada: działamy szybko i tam, gdzie jesteśmy potrzebni.
              </p>
            </div>
          </div>

          {/* Miejsce na zdjęcie */}
          <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-ink/15 bg-secondary">
            <ImagePlus className="h-9 w-9 text-rail/60" />
            <p className="text-sm font-medium text-muted-foreground">Miejsce na zdjęcie</p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-5 px-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }) => (
            <div key={title} className="rounded-lg bg-white p-7">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-ink text-white">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 sm:flex-row">
          <Link
            href="/oferta/wynajem-sprzetu"
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b81116]"
          >
            Wynajem sprzętu
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/oferta/wykonawstwo"
            className="inline-flex items-center justify-center gap-2 rounded-md border border-ink/15 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
          >
            Wykonawstwo
          </Link>
        </div>
      </section>
    </div>
  )
}
