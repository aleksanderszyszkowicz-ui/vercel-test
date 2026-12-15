import Image from "next/image"
import { Building2, ShieldCheck, Users } from "lucide-react"

const features = [
  {
    icon: Building2,
    title: "Budownictwo",
    text: "Kompleksowa realizacja inwestycji budowlanych od projektu do oddania.",
  },
  {
    icon: ShieldCheck,
    title: "Jakość",
    text: "Gwarantujemy najwyższą jakość wykonania.",
  },
  {
    icon: Users,
    title: "Zespół",
    text: "Wykwalifikowani specjaliści z wieloletnim doświadczeniem.",
  },
]

export function AboutPanel() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-2 aspect-[4/3] overflow-hidden rounded-lg bg-secondary lg:order-1 lg:aspect-auto lg:min-h-[480px]">
          <Image
            src="/images/slide-2-web.jpg"
            alt="Nocne prace torowe na stacji"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div className="order-1 flex flex-col justify-center lg:order-2">
          <span className="accent-bar" />
          <p className="eyebrow mt-5">Dlaczego my</p>
          <h2 className="mt-3 font-display text-3xl font-bold text-ink md:text-4xl">Doświadczenie i profesjonalizm</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Z wieloletnim doświadczeniem w branży budowlanej oferujemy kompleksowe usługi na najwyższym poziomie. Każdy
            projekt realizujemy z dbałością o detale i terminowość.
          </p>

          <div className="mt-10 flex flex-col divide-y divide-border border-y border-border">
            {features.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-5 py-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-secondary text-primary">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
