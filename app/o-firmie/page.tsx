import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Gauge, HardHat, MapPinned, TrainTrack, Truck, Users, Wrench } from "lucide-react"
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
    text: "Wykwalifikowane brygady, operatorzy maszyn, sygnaliści oraz inżynierowie z uprawnieniami wykonawczymi i projektowymi.",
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

const fleet = [
  {
    icon: Wrench,
    title: "Maszyny",
    items: ["Koparki dwudrogowe", "Koparki kołowe", "Minikoparki"],
  },
  {
    icon: Truck,
    title: "Transport",
    items: ["Flota samochodów", "Ciągnik siodłowy z naczepą niskopodwoziową"],
  },
  {
    icon: TrainTrack,
    title: "Sprzęt kolejowy",
    items: ["Wózki kolejowe", "Zakrętarki kolejowe", "Piły do szyn", "Naprężacze szyn"],
  },
]

export default function OFirmiePage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="O firmie" subtitle="Kim jesteśmy" />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="font-display text-3xl font-extrabold text-ink md:text-4xl">
              Rodzinna firma z kolejowym doświadczeniem
            </h2>
            <div className="mt-6 flex flex-col gap-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                <strong className="font-semibold text-ink">M-Rail Infrastructure</strong> to rodzinna firma z
                wieloletnim doświadczeniem w branży kolejowej. Na co dzień pracujemy przy infrastrukturze kolejowej
                i wiemy, że na budowie liczy się każdy dzień.
              </p>
              <p>
                Nasz zespół tworzą wykwalifikowane brygady, doświadczeni operatorzy maszyn, przeszkolony personel
                z uprawnieniami m.in. sygnalistów oraz inżynierowie z uprawnieniami wykonawczymi i projektowymi.
              </p>
              <p>
                Dysponujemy <strong className="font-semibold text-ink">rozbudowanym, własnym parkiem maszynowym</strong>:
                koparkami dwudrogowymi, kołowymi i minikoparkami, flotą samochodów z ciągnikiem siodłowym
                i naczepą niskopodwoziową, wózkami kolejowymi oraz specjalistycznym sprzętem kolejowym. Dzięki temu roboty w każdym
                zakresie możemy wykonać samodzielnie.
              </p>
              <p>
                W branży cenią nas przede wszystkim za <strong className="font-semibold text-ink">szybkość
                i mobilność</strong>. Poza wykonawstwem oferujemy wynajem sprawdzonego sprzętu budowlanego — i tu
                obowiązuje ta sama zasada: działamy szybko i tam, gdzie jesteśmy potrzebni.
              </p>
            </div>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-secondary">
            <Image
              src="/images/o-firmie-zespol.jpg"
              alt="Zespół M-Rail Infrastructure podczas prac na budowie"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-white py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-extrabold text-ink md:text-4xl">Własny park maszynowy</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            Sprzęt mamy na własność, dzięki czemu roboty w każdym zakresie możemy wykonać samodzielnie.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {fleet.map(({ icon: Icon, title, items }) => (
              <div key={title} className="rounded-lg border border-border p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-primary text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{title}</h3>
                <ul className="mt-3 flex flex-col gap-1.5 text-sm text-muted-foreground">
                  {items.map((it) => (
                    <li key={it} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-rail" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
