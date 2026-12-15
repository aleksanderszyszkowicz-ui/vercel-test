import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function HeroPanel() {
  return (
    <section className="carbon-bg relative flex items-center justify-center overflow-hidden border-b border-border/30 px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl text-center">
        <h1 className="text-balance font-black uppercase leading-none tracking-tight text-foreground">
          <span className="block text-5xl md:text-7xl lg:text-8xl xl:text-9xl">
            <span className="text-primary">M</span>{'-Rail'}
          </span>
          <span className="block text-3xl md:text-5xl lg:text-6xl xl:text-7xl mt-1 tracking-wider">
            {'Infrastructure'}
          </span>
        </h1>
        <p className="mt-6 text-lg font-medium uppercase tracking-[0.3em] text-muted-foreground md:text-xl lg:text-2xl">
          KOLEJ NA NAS!
        </p>
        <div className="mx-auto mt-4 h-px w-16 bg-primary" />
        <p className="mx-auto mt-6 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
          {/* Placeholder - edytuj ten tekst */}
          Kompleksowe wykonastwo infrastruktury kolejowej i obiektów inżynierii lądowej.
          Specjalizujemy się w budowie i renowacji linii kolejowych
          oraz infrastruktury stacyjnej. Dysponujemy najlepszymi profesjonalistami z branży.
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/kontakt"
            className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Skontaktuj sie
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/realizacje"
            className="inline-flex items-center gap-2 rounded-sm border border-border px-6 py-3 text-xs font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Nasze realizacje
          </Link>
        </div>
      </div>
    </section>
  )
}
