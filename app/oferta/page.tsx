import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { EditableContent } from "@/components/editable-content"
import { Truck, Train, Compass } from "lucide-react"

export const metadata: Metadata = { title: "Oferta" }

const sections = [
  {
    id: "wynajem-sprzetu",
    icon: Truck,
    title: "Wynajem sprzętu",
    lead: "Profesjonalny sprzęt do prac torowych",
    placeholder:
      "Wklej tutaj opis oferty wynajmu sprzętu — maszyny torowe, koparki dwudrogowe, pojazdy szynowe, narzędzia specjalistyczne...",
  },
  {
    id: "budowa-infrastruktury",
    icon: Train,
    title: "Budowa infrastruktury kolejowej",
    lead: "Kompleksowe usługi budowy i modernizacji",
    placeholder:
      "Wklej tutaj opis oferty budowy infrastruktury kolejowej — budowa torów, modernizacja linii, przebudowa rozjazdów, naprawa nawierzchni...",
  },
  {
    id: "projektowanie",
    icon: Compass,
    title: "Projektowanie",
    lead: "Dokumentacja techniczna i projekty wykonawcze",
    placeholder:
      "Wklej tutaj opis oferty projektowania — projekty torów, dokumentacja techniczna, kosztorysy, nadzór inwestorski...",
  },
]

export default function OfertaPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Oferta" subtitle="Nasze usługi" />

      {sections.map(({ id, icon: Icon, title, lead, placeholder }, i) => (
        <section
          key={id}
          id={id}
          className={`scroll-mt-24 py-16 md:py-24 ${i % 2 === 1 ? "border-y border-border bg-secondary" : "bg-white"}`}
        >
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-16">
            <div>
              <span className="font-display text-sm font-bold text-rail">0{i + 1}</span>
              <div className="mt-4 flex h-12 w-12 items-center justify-center rounded-md bg-ink text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-bold text-ink">{title}</h2>
              <p className="mt-3 text-muted-foreground">{lead}</p>
            </div>
            <EditableContent placeholder={placeholder} />
          </div>
        </section>
      ))}
    </div>
  )
}
