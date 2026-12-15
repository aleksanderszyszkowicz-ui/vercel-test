import { PageHeader } from "@/components/page-header"
import { EditableContent } from "@/components/editable-content"
import { Truck, Train, Compass } from "lucide-react"

export default function OfertaPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Oferta" subtitle="Nasze Uslugi" />

      {/* Wynajem Sprzetu Section */}
      <section id="wynajem-sprzetu" className="scroll-mt-48 border-b border-border/30 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-primary/10">
              <Truck className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold uppercase tracking-wider text-foreground">
                Wynajem Sprzetu
              </h2>
              <p className="text-sm text-muted-foreground">Profesjonalny sprzet do prac torowych</p>
            </div>
          </div>
          <EditableContent
            placeholder="Wklej tutaj opis oferty wynajmu sprzetu - maszyny torowe, koparki dwudrogowe, pojazdy szynowe, narzedzia specjalistyczne..."
            minHeight="min-h-[300px]"
          />
        </div>
      </section>

      {/* Budowa Infrastruktury Kolejowej Section */}
      <section id="budowa-infrastruktury" className="scroll-mt-48 border-b border-border/30 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-primary/10">
              <Train className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold uppercase tracking-wider text-foreground">
                Budowa Infrastruktury Kolejowej
              </h2>
              <p className="text-sm text-muted-foreground">Kompleksowe uslugi budowy i modernizacji</p>
            </div>
          </div>
          <EditableContent
            placeholder="Wklej tutaj opis oferty budowy infrastruktury kolejowej - budowa torow, modernizacja linii, przebudowa rozjazdow, naprawa nawierzchni..."
            minHeight="min-h-[300px]"
          />
        </div>
      </section>

      {/* Projektowanie Section */}
      <section id="projektowanie" className="scroll-mt-48 px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-sm bg-primary/10">
              <Compass className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h2 className="text-2xl font-bold uppercase tracking-wider text-foreground">
                Projektowanie
              </h2>
              <p className="text-sm text-muted-foreground">Dokumentacja techniczna i projekty wykonawcze</p>
            </div>
          </div>
          <EditableContent
            placeholder="Wklej tutaj opis oferty projektowania - projekty torow, dokumentacja techniczna, kosztorysy, nadzor inwestorski..."
            minHeight="min-h-[300px]"
          />
        </div>
      </section>
    </div>
  )
}
