import Link from "next/link"
import Image from "next/image"
import { Facebook, Instagram, Linkedin, Phone, Mail, MapPin } from "lucide-react"

const navItems = [
  { label: "Strona Glowna", href: "/" },
  { label: "O Firmie", href: "/o-firmie" },
  { label: "Oferta", href: "/oferta" },
  { label: "Realizacje", href: "/realizacje" },
  { label: "Kariera", href: "/kariera" },
  { label: "Kontakt", href: "/kontakt" },
]

export function Footer() {
  return (
    <>
      <div className="mx-auto max-w-[1400px]">
        <div className="h-1 w-full bg-primary" />
        <footer className="bg-card carbon-bg">
          <div className="mx-auto max-w-7xl px-6 py-10">
            <div className="grid gap-8 md:grid-cols-4">
              {/* Company */}
              <div className="flex flex-col gap-3">
                <div className="relative h-44 w-52 overflow-hidden">
                  <Image
                    src="/images/logo.png"
                    alt="M-Rail Infrastructure - logo"
                    fill
                    className="object-contain object-left"
                    sizes="208px"
                  />
                </div>
              </div>

              {/* Navigation */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">
                  Nawigacja
                </h3>
                <nav className="flex flex-col gap-1.5" aria-label="Nawigacja stopki">
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="text-xs text-muted-foreground transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Contact */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">
                  Kontakt
                </h3>
                <div className="flex flex-col gap-2">
                  <a href="tel:+48792031180" className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary">
                    <Phone className="h-3.5 w-3.5" />
                    +48 792 031 180
                  </a>
                  <a href="mailto:biuro@m-rail.pl" className="flex items-center gap-2 text-xs text-muted-foreground transition-colors hover:text-primary">
                    <Mail className="h-3.5 w-3.5" />
                    biuro@m-rail.pl
                  </a>
                  <span className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin className="h-3.5 w-3.5" />
                    ul. Zakładowa 11M/2U, 50-231 Wrocław
                  </span>
                  <div className="mt-2 flex flex-col gap-1 border-t border-border/30 pt-2">
                    <span className="text-xs text-muted-foreground">M-RAIL Infrastructure Sp.z o.o.</span>
                    <span className="text-xs text-muted-foreground">NIP: 8952269400</span>
                    <span className="text-xs text-muted-foreground">REGON: 527934246</span>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="flex flex-col gap-3">
                <h3 className="text-xs font-semibold uppercase tracking-widest text-foreground">
                  Social Media
                </h3>
                <div className="flex items-center gap-3">
                  <a
                    href="#"
                    className="flex h-8 w-8 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    aria-label="Facebook"
                  >
                    <Facebook className="h-4 w-4" />
                  </a>
                  <a
                    href="#"
                    className="flex h-8 w-8 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    aria-label="Instagram"
                  >
                    <Instagram className="h-4 w-4" />
                  </a>
                  <a
                    href="#"
                    className="flex h-8 w-8 items-center justify-center rounded-sm border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom bar */}
            <div className="mt-8 border-t border-border/50 pt-6 text-center">
              <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
                {'© 2026 M-Rail Infrastructure Sp.z o.o. Wszelkie prawa zastrzezone.'}
              </p>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}
