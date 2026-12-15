import { PageHeader } from "@/components/page-header"
import { Mail, Phone, MapPin, User, Calculator, Wrench } from "lucide-react"

export default function KontaktPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Kontakt" subtitle="Skontaktuj sie z nami" />

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl text-center">

          {/* Company address */}
          <div className="mb-16">
            <div className="mb-4 flex items-center justify-center gap-3">
              <MapPin className="h-6 w-6 text-primary" />
              <h2 className="text-xl font-bold uppercase tracking-wider text-foreground">
                Siedziba firmy
              </h2>
            </div>
            <p className="text-lg font-semibold text-foreground">
              M-Rail Infrastructure Sp. z o.o.
            </p>
            <p className="mt-1 text-base text-muted-foreground">
              ul. Zakladowa 11M/2U
            </p>
            <p className="text-base text-muted-foreground">
              50-231 Wroclaw
            </p>
          </div>

          {/* Departments */}
          <div className="grid gap-10 md:grid-cols-2">

            {/* Dzial Kadr */}
            <div className="rounded-sm border border-border/50 bg-secondary/30 p-8">
              <div className="mb-4 flex items-center justify-center gap-3">
                <User className="h-5 w-5 text-primary" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Dzial Kadr
                </h3>
              </div>
              <div className="flex flex-col items-center gap-2">
                <a href="mailto:kadry@m-rail.pl" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <Mail className="h-4 w-4" />
                  kadry@m-rail.pl
                </a>
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  XXX XXX XXX
                </span>
              </div>
            </div>

            {/* Dzial Ksiegowosci */}
            <div className="rounded-sm border border-border/50 bg-secondary/30 p-8">
              <div className="mb-4 flex items-center justify-center gap-3">
                <Calculator className="h-5 w-5 text-primary" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Dzial Ksiegowosci
                </h3>
              </div>
              <div className="flex flex-col items-center gap-2">
                <a href="mailto:biuro@m-rail.pl" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <Mail className="h-4 w-4" />
                  biuro@m-rail.pl
                </a>
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  XXX XXX XXX
                </span>
              </div>
            </div>

            {/* Prezes Zarzadu */}
            <div className="rounded-sm border border-border/50 bg-secondary/30 p-8">
              <div className="mb-4 flex items-center justify-center gap-3">
                <User className="h-5 w-5 text-primary" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Prezes Zarzadu
                </h3>
              </div>
              <div className="flex flex-col items-center gap-2">
                <a href="mailto:mieszko.szyszkowicz@m-rail.pl" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <Mail className="h-4 w-4" />
                  mieszko.szyszkowicz@m-rail.pl
                </a>
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  XXX XXX XXX
                </span>
              </div>
            </div>

            {/* Dzial Techniczny */}
            <div className="rounded-sm border border-border/50 bg-secondary/30 p-8">
              <div className="mb-4 flex items-center justify-center gap-3">
                <Wrench className="h-5 w-5 text-primary" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-foreground">
                  Dzial Techniczny
                </h3>
              </div>
              <div className="flex flex-col items-center gap-2">
                <a href="mailto:aleksander.szyszkowicz@m-rail.pl" className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary">
                  <Mail className="h-4 w-4" />
                  aleksander.szyszkowicz@m-rail.pl
                </a>
                <span className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-4 w-4" />
                  XXX XXX XXX
                </span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="px-6 pb-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <h2 className="text-lg font-bold uppercase tracking-wider text-foreground">
              Nasza lokalizacja
            </h2>
          </div>
          <div className="aspect-[16/9] w-full overflow-hidden rounded-sm border border-border/50">
            <iframe
              src="https://maps.google.com/maps?q=Zak%C5%82adowa+11M%2F2U%2C+50-231+Wroc%C5%82aw%2C+Poland&t=&z=16&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0 }}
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
