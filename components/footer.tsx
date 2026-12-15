import Link from "next/link"
import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin, ArrowRight } from "lucide-react"
import { Logo } from "@/components/logo"
import { navItems, company } from "@/lib/site"

const socials = [
  { label: "Facebook", href: "#", icon: Facebook },
  { label: "Instagram", href: "#", icon: Instagram },
  { label: "LinkedIn", href: "#", icon: Linkedin },
]

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      {/* CTA */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
          <div>
            <span className="accent-bar mb-4" />
            <h2 className="font-display text-2xl font-bold md:text-3xl">Masz inwestycję kolejową?</h2>
            <p className="mt-2 text-white/60">Porozmawiajmy o zakresie, terminach i sprzęcie.</p>
          </div>
          <Link
            href="/kontakt"
            className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b81116]"
          >
            Zapytaj o wycenę
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-[1.2fr_1fr_1.4fr_auto]">
        <div>
          <Logo variant="light" />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/60">
            Kompleksowe wykonawstwo infrastruktury kolejowej i obiektów inżynierii lądowej.
          </p>
        </div>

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

        <div>
          <h3 className="eyebrow !text-white/40">Kontakt</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            <a href={company.phoneHref} className="flex items-center gap-2.5 text-white/75 hover:text-white">
              <Phone className="h-4 w-4 text-primary" />
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2.5 text-white/75 hover:text-white">
              <Mail className="h-4 w-4 text-primary" />
              {company.email}
            </a>
            <span className="flex items-start gap-2.5 text-white/75">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {company.street}, {company.city}
            </span>
            <div className="mt-2 border-t border-white/10 pt-3 text-xs leading-6 text-white/45">
              {company.name}
              <br />
              NIP: {company.nip} · REGON: {company.regon}
            </div>
          </div>
        </div>

        <div>
          <h3 className="eyebrow !text-white/40">Social media</h3>
          <div className="mt-4 flex gap-2">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-md border border-white/15 text-white/70 transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-6 text-xs text-white/40">
          © {new Date().getFullYear()} {company.name}. Wszelkie prawa zastrzeżone.
        </div>
      </div>
    </footer>
  )
}
