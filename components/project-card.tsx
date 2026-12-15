interface ProjectCardProps {
  image: string
  title: string
  description: string
  year: string
}

export function ProjectCard({ image, title, description, year }: ProjectCardProps) {
  return (
    <div className="group overflow-hidden rounded-sm border border-border/50 bg-card transition-colors hover:border-primary/30">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-secondary">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
        <span className="absolute right-3 top-3 rounded-sm bg-primary/90 px-2 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
          {year}
        </span>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground">
          {title}
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  )
}
