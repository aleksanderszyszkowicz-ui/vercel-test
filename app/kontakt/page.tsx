import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { Mail, Phone, MapPin, User, Wrench, Building2, Truck } from "lucide-react"
import { company } from "@/lib/site"

export const metadata: Metadata = { alternates: { canonical: "/kontakt" }, title: "Kontakt" }

const departments = [
  {
    icon: Truck,
    id: "dzial-wynajmu",
    title: "Dział Wynajmu",
    emails: ["wynajem@m-rail.pl", "biuro@m-rail.pl"],
    phones: [company.phone, company.phone2],
    highlight: true,
  },
  {
    icon: Building2,
    id: "biuro",
    title: "Biuro",
    emails: ["biuro@m-rail.pl"],
    phones: [company.phone, company.phone2],
  },
  {
    icon: Wrench,
    id: "dzial-techniczny",
    title: "Dział Techniczny",
    emails: ["aleksander.szyszkowicz@m-rail.pl"],
    phones: [company.phone2],
  },
  {
    icon: User,
    id: "dzial-kadr",
    title: "Dział Kadr",
    emails: ["kadry@m-rail.pl"],
    phones: [] as string[],
  },
]

const tel = (p: string) => `tel:${p.replace(/\s/g, "")}`

export default function KontaktPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Kontakt" subtitle="Skontaktuj się z nami" />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
          {/* Siedziba */}
          <div className="rounded-lg bg-ink p-8 text-white md:p-10">
            <MapPin className="h-6 w-6 text-primary" />
            <p className="eyebrow mt-6 !text-white/50">Siedziba firmy</p>
            <p className="mt-3 font-display text-2xl font-bold">{company.name}</p>
            <p className="mt-3 text-white/70">
              {company.street}
              <br />
              {company.city}
            </p>
            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-sm">
              <a href={company.phoneHref} className="flex items-center gap-3 text-white/80 hover:text-white">
                <Phone className="h-4 w-4 text-primary" />
                {company.phone}
              </a>
              <a href={company.phone2Href} className="flex items-center gap-3 text-white/80 hover:text-white">
                <Phone className="h-4 w-4 text-primary" />
                {company.phone2}
              </a>
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 text-white/80 hover:text-white">
                <Mail className="h-4 w-4 text-primary" />
                {company.email}
              </a>
            </div>
            <p className="mt-6 text-xs leading-6 text-white/40">
              NIP: {company.nip}
              <br />
              REGON: {company.regon}
            </p>
          </div>

          {/* Działy */}
          <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
            {departments.map(({ id, icon: Icon, title, emails, phones, highlight }) => (
              <div key={title} id={id} className="flex scroll-mt-28 flex-col bg-white p-7 target:ring-2 target:ring-inset target:ring-primary">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-md ${
                    highlight ? "bg-primary text-white" : "bg-secondary text-primary"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-5 font-display text-lg font-bold text-ink">{title}</h3>
                <div className="mt-3 flex flex-col gap-2">
                  {emails.map((email) => (
                    <a
                      key={email}
                      href={`mailto:${email}`}
                      className="flex items-center gap-2 break-all text-sm text-muted-foreground hover:text-primary"
                    >
                      <Mail className="h-4 w-4 shrink-0" />
                      {email}
                    </a>
                  ))}
                  {phones.map((phone) => (
                    <a
                      key={phone}
                      href={tel(phone)}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
                    >
                      <Phone className="h-4 w-4 shrink-0" />
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="border-t border-border bg-secondary py-16 md:py-20">
        <div className="mx-auto max-w-7xl px-6">
          <h2 className="font-display text-3xl font-bold text-ink">Nasza lokalizacja</h2>
          <div className="mt-8 aspect-[16/9] w-full overflow-hidden rounded-lg border border-border md:aspect-[21/9]">
            <iframe
              src="https://maps.google.com/maps?q=Zak%C5%82adowa+11M%2F2U%2C+50-231+Wroc%C5%82aw%2C+Poland&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, filter: "grayscale(1) contrast(1.05)" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokalizacja M-Rail Infrastructure"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
