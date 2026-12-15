import { PageHeader } from "@/components/page-header"
import { ProjectCard } from "@/components/project-card"
import { ImagePlus } from "lucide-react"

const projects = [
  {
    image: "/images/project-1.jpg",
    title: "Biurowiec Klasy A",
    description:
      "Realizacja nowoczesnego biurowca klasy A w centrum miasta. Powierzchnia uzytkowa 5 000 m2.",
    year: "2025",
  },
  {
    image: "/images/project-2.jpg",
    title: "Osiedle Mieszkaniowe",
    description:
      "Budowa osiedla mieszkaniowego - 120 lokali w trzech budynkach wielorodzinnych.",
    year: "2024",
  },
  {
    image: "/images/project-3.jpg",
    title: "Hala Produkcyjna",
    description:
      "Kompleksowa budowa hali produkcyjno-magazynowej o powierzchni 3 200 m2.",
    year: "2024",
  },
]

export default function RealizacjePage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Realizacje" subtitle="Nasze Projekty" />

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-6xl">
          {/* Project grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => (
              <ProjectCard key={i} {...project} />
            ))}

            {/* Add new project placeholder */}
            <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-sm border border-dashed border-border/60 bg-secondary/20 p-6 transition-colors hover:border-primary/30">
              <ImagePlus className="h-10 w-10 text-muted-foreground/30" />
              <p className="text-center text-xs text-muted-foreground/50">
                Dodaj nowa realizacje
              </p>
              <p className="text-center text-[10px] text-muted-foreground/30">
                Wklej zdjecie i opis projektu
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
