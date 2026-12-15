import { Building2, Shield, Users } from "lucide-react"

export function AboutPanel() {
  return (
    <section className="carbon-bg relative border-b border-border/30 px-6 py-16 md:py-20">

      <div className="mx-auto max-w-4xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            Dlaczego My
          </p>
          <h2 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Doswiadczenie i Profesjonalizm
          </h2>
          <div className="mx-auto mt-3 h-px w-12 bg-primary" />
        </div>

        <p className="mx-auto mb-12 max-w-2xl text-center text-sm leading-relaxed text-muted-foreground">
          {/* Placeholder - edytuj ten tekst */}
          Z wieloletnim doswiadczeniem w branzy budowlanej,
          oferujemy kompleksowe uslugi na najwyzszym poziomie.
          Kazdy projekt realizujemy z dbalocia o detale i terminowosc.
        </p>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="flex flex-col items-center gap-3 rounded-sm border border-border/50 bg-secondary/50 p-6 text-center transition-colors hover:border-primary/30">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary/10">
              <Building2 className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Budownictwo
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Kompleksowa realizacja inwestycji budowlanych od projektu do oddania.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 rounded-sm border border-border/50 bg-secondary/50 p-6 text-center transition-colors hover:border-primary/30">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary/10">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Jakosc
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Gwrantujemy najwyższą jakośc wykonania.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 rounded-sm border border-border/50 bg-secondary/50 p-6 text-center transition-colors hover:border-primary/30">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-primary/10">
              <Users className="h-5 w-5 text-primary" />
            </div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
              Zespol
            </h3>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Wykwalifikowani specjalisci z wieloletnim doswiadczeniem.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
