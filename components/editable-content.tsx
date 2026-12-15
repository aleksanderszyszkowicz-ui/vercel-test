import { FileText } from "lucide-react"

interface EditableContentProps {
  placeholder?: string
  minHeight?: string
}

export function EditableContent({
  placeholder = "Wklej tutaj tresc do wyswietlenia na stronie...",
  minHeight = "min-h-[300px]",
}: EditableContentProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 rounded-sm border border-dashed border-border/60 bg-secondary/30 px-8 py-16 ${minHeight}`}
    >
      <FileText className="h-10 w-10 text-muted-foreground/30" />
      <p className="max-w-md text-center text-sm leading-relaxed text-muted-foreground/50">
        {placeholder}
      </p>
      <div className="mt-2 flex items-center gap-2 rounded-sm border border-border/40 px-4 py-2">
        <span className="text-xs text-muted-foreground/40">
          Edytuj kod zrodlowy, aby dodac tresc
        </span>
      </div>
    </div>
  )
}
