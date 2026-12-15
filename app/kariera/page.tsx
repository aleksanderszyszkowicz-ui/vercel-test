import { PageHeader } from "@/components/page-header"
import { Briefcase, HardHat, Ruler, Truck } from "lucide-react"

const positions = [
  {
    icon: HardHat,
    title: "Kierownik Budowy",
    type: "Pelny etat",
    location: "Warszawa",
    description:
      "Poszukujemy doswiadczonego kierownika budowy do nadzoru nad realizacja inwestycji mieszkaniowych.",
  },
  {
    icon: Ruler,
    title: "Inzynier Budowy",
    type: "Pelny etat",
    location: "Warszawa i okolice",
    description:
      "Dolacz do naszego zespolu jako inzynier budowy. Wymagane wyksztalcenie techniczne i minimum 2 lata doswiadczenia.",
  },
  {
    icon: Truck,
    title: "Operator Maszyn Budowlanych",
    type: "Pelny etat",
    location: "Cala Polska",
    description:
      "Zatrudnimy operatora maszyn budowlanych z aktualnymi uprawnieniami.",
  },
  {
    icon: Briefcase,
    title: "Specjalista ds. Zamowien",
    type: "Pelny etat",
    location: "Warszawa",
    description:
      "Poszukujemy osoby do dzialu zamowien i logistyki materialow budowlanych.",
  },
]

export default function KarieraPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Kariera" subtitle="Dolacz Do Nas" />

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          <p className="mb-10 text-center text-sm leading-relaxed text-muted-foreground">
            Szukamy ambitnych ludzi, ktorzy chca budowac z nami przyszlosc.
            Oferujemy stabilne zatrudnienie, konkurencyjne wynagrodzenie
            i mozliwosc rozwoju zawodowego.
          </p>

          <div className="flex flex-col gap-4">
            {positions.map((pos, i) => {
              const Icon = pos.icon
              return (
                <div
                  key={i}
                  className="group flex items-start gap-5 rounded-sm border border-border/50 bg-card p-6 transition-colors hover:border-primary/30"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-primary/10">
                    <Icon className="h-5 w-5 text-primary" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
                        {pos.title}
                      </h3>
                      <div className="flex items-center gap-2">
                        <span className="rounded-sm bg-secondary px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                          {pos.type}
                        </span>
                        <span className="rounded-sm bg-secondary px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                          {pos.location}
                        </span>
                      </div>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                      {pos.description}
                    </p>
                  </div>

                  <div className="hidden shrink-0 sm:block">
                    <span className="inline-flex items-center rounded-sm border border-border px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground transition-colors group-hover:border-primary group-hover:text-primary">
                      Aplikuj
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="mt-10 rounded-sm border border-border/50 bg-secondary/30 p-8 text-center">
            <p className="text-sm text-muted-foreground">
              {'Nie znalazles odpowiedniej oferty? Wyslij swoje CV na adres '}
              <a
                href="mailto:kariera@firma.pl"
                className="font-medium text-primary transition-colors hover:text-primary/80"
              >
                kariera@firma.pl
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
