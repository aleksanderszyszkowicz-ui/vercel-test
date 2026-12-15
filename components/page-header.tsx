interface PageHeaderProps {
  title: string
  subtitle?: string
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="carbon-bg border-b border-border/30 px-6 py-16 md:py-20">
      <div className="mx-auto max-w-4xl text-center">
        {subtitle && (
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
            {subtitle}
          </p>
        )}
        <h1 className="text-balance text-2xl font-bold tracking-tight text-foreground md:text-4xl">
          {title}
        </h1>
        <div className="mx-auto mt-4 h-px w-16 bg-primary" />
      </div>
    </div>
  )
}
