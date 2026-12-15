import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"
import { EditableContent } from "@/components/editable-content"

export const metadata: Metadata = { title: "O firmie" }

export default function OFirmiePage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="O firmie" subtitle="Kim jesteśmy" />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <EditableContent
            placeholder="Wklej tutaj opis firmy — historię, misję, wartości, doświadczenie, zespół..."
            minHeight="min-h-[360px]"
          />
        </div>
      </section>
    </div>
  )
}
