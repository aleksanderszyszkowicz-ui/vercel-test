import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { ArrowRight, Briefcase, HardHat, MapPin, Ruler, Truck } from "lucide-react"

export const metadata: Metadata = { title: "Kariera" }

const positions = [
  {
    icon: HardHat,
    title: "Kierownik budowy",
    type: "Pełny etat",
    location: "Warszawa",
    description: "Poszukujemy doświadczonego kierownika budowy do nadzoru nad realizacją inwestycji mieszkaniowych.",
  },
  {
    icon: Ruler,
    title: "Inżynier budowy",
    type: "Pełny etat",
    location: "Warszawa i okolice",
    description:
      "Dołącz do naszego zespołu jako inżynier budowy. Wymagane wykształcenie techniczne i minimum 2 lata doświadczenia.",
  },
  {
    icon: Truck,
    title: "Operator maszyn budowlanych",
    type: "Pełny etat",
    location: "Cała Polska",
    description: "Zatrudnimy operatora maszyn budowlanych z aktualnymi uprawnieniami.",
  },
  {
    icon: Briefcase,
    title: "Specjalista ds. zamówień",
    type: "Pełny etat",
    location: "Warszawa",
    description: "Poszukujemy osoby do działu zamówień i logistyki materiałów budowlanych.",
  },
]

const careerEmail = "kariera@firma.pl"

export default function KarieraPage() {
  return (
    <div className="flex flex-col">
      <PageHeader
        title="Kariera"
        subtitle="Dołącz do nas"
        description="Szukamy ambitnych ludzi, którzy chcą budować z nami przyszłość. Oferujemy stabilne zatrudnienie, konkurencyjne wynagrodzenie i możliwość rozwoju zawodowego."
      />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="flex flex-col border-t border-border">
            {positions.map(({ icon: Icon, title, type, location, description }) => (
              <a
                key={title}
                href={`mailto:${careerEmail}?subject=${encodeURIComponent(`Aplikacja: ${title}`)}`}
                className="group flex flex-col gap-4 border-b border-border py-7 sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-secondary text-ink transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{description}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                    <span className="rounded-full bg-secondary px-3 py-1">{type}</span>
                    <span className="flex items-center gap-1 rounded-full bg-secondary px-3 py-1">
                      <MapPin className="h-3 w-3" />
                      {location}
                    </span>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors group-hover:text-primary">
                  Aplikuj
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>

          <div className="mt-12 rounded-lg bg-secondary p-8 text-center">
            <p className="text-muted-foreground">
              Nie znalazłeś odpowiedniej oferty? Wyślij swoje CV na adres{" "}
              <a href={`mailto:${careerEmail}`} className="font-semibold text-primary hover:underline">
                {careerEmail}
              </a>
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
