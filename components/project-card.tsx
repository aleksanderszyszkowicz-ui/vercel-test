import Image from "next/image"

interface ProjectCardProps {
  image: string
  title: string
  description: string
  year: string
}

export function ProjectCard({ image, title, description, year }: ProjectCardProps) {
  return (
    <article className="group">
      <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-secondary">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span className="absolute left-4 top-4 rounded bg-white px-2.5 py-1 text-xs font-semibold text-ink">
          {year}
        </span>
      </div>
      <div className="pt-5">
        <h3 className="font-display text-lg font-bold text-ink transition-colors group-hover:text-primary">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
      </div>
    </article>
  )
}
