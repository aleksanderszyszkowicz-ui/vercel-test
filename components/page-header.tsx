interface PageHeaderProps {
  title: string
  subtitle?: string
  description?: string
}

export function PageHeader({ title, subtitle, description }: PageHeaderProps) {
  return (
    <div className="border-b border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-6 py-14 md:py-20">
        <span className="accent-bar" />
        {subtitle && <p className="eyebrow mt-5">{subtitle}</p>}
        <h1 className="mt-3 font-display text-4xl font-extrabold text-ink md:text-5xl">{title}</h1>
        {description && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{description}</p>}
      </div>
    </div>
  )
}
