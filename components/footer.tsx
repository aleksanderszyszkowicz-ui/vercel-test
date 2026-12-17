import Image from "next/image"
import Link from "next/link"
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react"
import { navItems, company } from "@/lib/site"

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      {/* CTA */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <div>
            <h2 className="font-display text-2xl font-bold md:text-3xl">Potrzebujesz sprzętu na budowę?</h2>
            <p className="mt-2 text-white/60">Wynajem sprzętu budowlanego i kolejowego oraz wykonawstwo infrastruktury kolejowej.</p>
          </div>
          <Link
            href="/kontakt#dzial-wynajmu"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b81116]"
          >
            Zapytaj o wynajem
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[auto_0.8fr_1fr_1.4fr] lg:gap-12">
        {/* Logo */}
        <Link
          href="/"
          aria-label="M-Rail Infrastructure — strona główna"
          className="flex h-48 w-48 items-center justify-center rounded-lg bg-white p-5"
        >
          <Image
            src="/images/logo-full-solid.png"
            alt="M-Rail Infrastructure"
            width={396}
            height={535}
            className="h-full w-auto"
          />
        </Link>

        {/* Nawigacja */}
        <div>
          <h3 className="eyebrow !text-white/40">Nawigacja</h3>
          <nav className="mt-4 flex flex-col gap-2.5" aria-label="Nawigacja stopki">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="text-sm text-white/75 transition-colors hover:text-white">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Kontakt */}
        <div>
          <h3 className="eyebrow !text-white/40">Kontakt</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            <a href={company.phoneHref} className="flex items-center gap-2.5 text-white/75 hover:text-white">
              <Phone className="h-4 w-4 text-primary" />
              {company.phone}
            </a>
            <a href={company.phone2Href} className="flex items-center gap-2.5 text-white/75 hover:text-white">
              <Phone className="h-4 w-4 text-primary" />
              {company.phone2}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2.5 text-white/75 hover:text-white">
              <Mail className="h-4 w-4 text-primary" />
              {company.email}
            </a>
            <span className="flex items-start gap-2.5 text-white/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {company.street}
                <br />
                {company.city}
              </span>
            </span>
          </div>
        </div>

        {/* Dane firmy */}
        <div>
          <h3 className="eyebrow !text-white/40">Dane firmy</h3>
          <div className="mt-4 text-sm leading-relaxed text-white/60">
            <p className="font-semibold text-white/85">{company.legalName}</p>
            <p className="mt-1">
              z siedzibą we Wrocławiu, adres: {company.street}, {company.city}
            </p>
            <p className="mt-3">{company.court}</p>
            <p className="mt-3">
              KRS: {company.krs}
              <br />
              NIP: {company.nip}
              <br />
              REGON: {company.regon}
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-xs text-white/40">
          <div className="flex flex-col justify-between gap-2 sm:flex-row">
            <span>© {new Date().getFullYear()} {company.legalName} Wszelkie prawa zastrzeżone.</span>
            <Link href="/polityka-cookies" className="text-white/60 hover:text-white">
              Polityka cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
