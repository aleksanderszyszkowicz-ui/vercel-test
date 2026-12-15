import { FileText } from "lucide-react"

interface EditableContentProps {
  placeholder?: string
  minHeight?: string
}

/** Miejsce na treść, która jeszcze nie została dopisana. */
export function EditableContent({
  placeholder = "Wklej tutaj treść do wyświetlenia na stronie...",
  minHeight = "min-h-[240px]",
}: EditableContentProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-ink/15 bg-white px-8 py-14 ${minHeight}`}
    >
      <FileText className="h-8 w-8 text-rail/60" />
      <p className="max-w-md text-center text-sm leading-relaxed text-muted-foreground">{placeholder}</p>
      <span className="mt-1 rounded-full bg-secondary px-3 py-1 text-xs text-muted-foreground">
        Treść w przygotowaniu
      </span>
    </div>
  )
}
