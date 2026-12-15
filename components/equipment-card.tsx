import { Check, Mail, Phone } from "lucide-react"
import { PhotoCarousel } from "@/components/photo-carousel"
import { company } from "@/lib/site"
import type { EquipmentItem } from "@/lib/equipment"

export function EquipmentCard({ item }: { item: EquipmentItem }) {
  return (
    <article id={item.id} className="scroll-mt-24 overflow-hidden rounded-lg border border-border bg-white">
      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="p-4 sm:p-6 lg:p-8">
          <PhotoCarousel photos={item.photos} className={item.photoAspect ?? "aspect-[3/4]"} />
        </div>

        <div className="flex flex-col p-6 pt-2 sm:p-8 lg:pl-4">
          <p className="eyebrow !text-primary">Do wynajęcia</p>
          <h3 className="mt-3 font-display text-2xl font-extrabold text-ink md:text-3xl">{item.name}</h3>
          <p className="mt-1 text-muted-foreground">{item.subtitle}</p>
          {item.price && (
            <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
              <span className="font-display text-2xl font-extrabold text-primary">{item.price}</span>
              {item.priceNote && <span className="text-sm text-muted-foreground">{item.priceNote}</span>}
            </p>
          )}

          <div className="mt-5 flex flex-col gap-3 leading-relaxed text-ink/80">
            {item.description.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <h4 className="eyebrow mt-8">Specyfikacja techniczna</h4>
          <dl className="mt-3 divide-y divide-border border-y border-border text-sm">
            {item.specs.map((s) => (
              <div key={s.label} className="grid grid-cols-[1fr_auto] gap-4 py-2.5 sm:grid-cols-[1.2fr_1fr]">
                <dt className="text-muted-foreground">{s.label}</dt>
                <dd className="text-right font-semibold text-ink sm:text-left">{s.value || <span className="font-normal text-rail">—</span>}</dd>
              </div>
            ))}
          </dl>

          {item.features.length > 0 && (
          <ul className="mt-5 flex flex-col gap-2 text-sm text-ink">
            {item.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {f}
              </li>
            ))}
          </ul>
          )}


          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={`mailto:wynajem@m-rail.pl?cc=${company.email}&subject=${encodeURIComponent(`Wynajem: ${item.name}`)}`}
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#b81116]"
            >
              <Mail className="h-4 w-4" />
              Zapytaj o ten sprzęt
            </a>
            <a
              href={company.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-ink/15 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:border-ink"
            >
              <Phone className="h-4 w-4" />
              {company.phone}
            </a>
          </div>
        </div>
      </div>
    </article>
  )
}
