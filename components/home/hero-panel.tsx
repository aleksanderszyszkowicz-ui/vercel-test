import { ArrowRight, ArrowUpRight, Train, Truck, Compass } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const services = [
  { icon: Train, label: "Budowa infrastruktury kolejowej", href: "/oferta#budowa-infrastruktury" },
  { icon: Truck, label: "Wynajem sprzętu", href: "/oferta#wynajem-sprzetu" },
  { icon: Compass, label: "Projektowanie", href: "/oferta#projektowanie" },
]

export function HeroPanel() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 pb-16 pt-10 md:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:pb-24">
        <div>
          <p className="eyebrow flex items-center gap-3 !text-primary">
            <span className="h-[3px] w-8 bg-primary" />
            Kolej na nas!
          </p>
          <h1 className="mt-6 font-display text-[2rem] font-extrabold uppercase leading-[0.95] tracking-tight text-ink min-[400px]:text-[2.25rem] sm:text-6xl lg:text-5xl xl:text-[4rem]">
            <span className="text-primary">M</span>-Rail
            <br />
            Infrastructure
          </h1>
          <p className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Kompleksowe wykonawstwo infrastruktury kolejowej i obiektów inżynierii lądowej. Specjalizujemy się w
            budowie i renowacji linii kolejowych oraz infrastruktury stacyjnej. Dysponujemy najlepszymi
            profesjonalistami z branży.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/kontakt"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#b81116]"
            >
              Skontaktuj się
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/realizacje"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ink/15 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Nasze realizacje
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-secondary">
            <Image
              src="/images/slide-1-web.jpg"
              alt="Koparka dwudrogowa M-Rail podczas prac torowych"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-6 left-6 hidden items-center gap-3 rounded-md bg-white px-5 py-4 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.25)] sm:flex">
            <span className="h-10 w-1 bg-primary" />
            <div>
              <p className="text-xs font-medium text-muted-foreground">Siedziba firmy</p>
              <p className="font-display text-base font-bold text-ink">Wrocław</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pasek usług */}
      <div className="border-y border-border bg-secondary">
        <div className="mx-auto grid max-w-7xl divide-y divide-border px-6 md:grid-cols-3 md:divide-x md:divide-y-0">
          {services.map(({ icon: Icon, label, href }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center justify-between gap-4 py-6 md:px-8 md:first:pl-0 md:last:pr-0"
            >
              <span className="flex items-center gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-ink transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-display text-base font-bold text-ink">{label}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-rail transition-colors group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
