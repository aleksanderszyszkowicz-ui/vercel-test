import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { ProjectCard } from "@/components/project-card"
import { ImagePlus } from "lucide-react"

export const metadata: Metadata = { title: "Realizacje" }

const projects = [
  {
    image: "/images/project-1.jpg",
    title: "Biurowiec klasy A",
    description: "Realizacja nowoczesnego biurowca klasy A w centrum miasta. Powierzchnia użytkowa 5 000 m².",
    year: "2025",
  },
  {
    image: "/images/project-2.jpg",
    title: "Osiedle mieszkaniowe",
    description: "Budowa osiedla mieszkaniowego — 120 lokali w trzech budynkach wielorodzinnych.",
    year: "2024",
  },
  {
    image: "/images/project-3.jpg",
    title: "Hala produkcyjna",
    description: "Kompleksowa budowa hali produkcyjno-magazynowej o powierzchni 3 200 m².",
    year: "2024",
  },
]

export default function RealizacjePage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Realizacje" subtitle="Nasze projekty" />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-x-8 gap-y-12 px-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}

          <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-ink/15 bg-secondary p-6">
            <ImagePlus className="h-8 w-8 text-rail/60" />
            <p className="text-sm font-medium text-muted-foreground">Dodaj nową realizację</p>
            <p className="text-xs text-muted-foreground/70">Wklej zdjęcie i opis projektu</p>
          </div>
        </div>
      </section>
    </div>
  )
}
