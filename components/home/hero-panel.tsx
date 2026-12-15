import { ArrowRight, Mail, Phone } from "lucide-react"
import Link from "next/link"
import { company } from "@/lib/site"

export function HeroPanel() {
  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-14 pt-10 md:pt-16 lg:grid-cols-[1.3fr_1fr] lg:gap-16 lg:pb-20">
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
          <p className="mt-7 max-w-xl text-pretty text-lg font-semibold leading-relaxed text-ink">
            Wynajem sprzętu budowlanego i kolejowego oraz wykonawstwo infrastruktury kolejowej.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/oferta/wynajem-sprzetu"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#b81116]"
            >
              Wynajmij sprzęt
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/oferta/wykonawstwo"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ink/15 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              Wykonawstwo
            </Link>
          </div>
        </div>

        {/* Szybki kontakt w sprawie wynajmu */}
        <div className="rounded-lg bg-ink p-8 text-white md:p-10">
          <p className="eyebrow !text-primary">Wynajem sprzętu</p>
          <p className="mt-3 font-display text-2xl font-bold leading-tight md:text-3xl">
            Potrzebujesz maszyny na budowę?
          </p>
          <p className="mt-3 text-white/65">Zadzwoń lub napisz i zapytaj o dostępność sprzętu w Twoim terminie.</p>
          <div className="mt-7 flex flex-col gap-3">
            {[
              { label: company.phone, href: company.phoneHref },
              { label: company.phone2, href: company.phone2Href },
            ].map((p) => (
              <a
                key={p.href}
                href={p.href}
                className="group flex items-center gap-3 rounded-md border border-white/15 px-4 py-3 font-display text-lg font-bold transition-colors hover:border-primary hover:bg-primary"
              >
                <Phone className="h-5 w-5 text-primary transition-colors group-hover:text-white" />
                {p.label}
              </a>
            ))}
            <a
              href={`mailto:${company.email}?subject=${encodeURIComponent("Wynajem sprzętu")}`}
              className="group flex items-center gap-3 rounded-md border border-white/15 px-4 py-3 font-display text-lg font-bold transition-colors hover:border-primary hover:bg-primary"
            >
              <Mail className="h-5 w-5 text-primary transition-colors group-hover:text-white" />
              {company.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
