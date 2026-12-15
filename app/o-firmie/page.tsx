import { PageHeader } from "@/components/page-header"
import { EditableContent } from "@/components/editable-content"

export default function OFirmiePage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="O Firmie" subtitle="Kim Jestesmy" />

      <section className="px-6 py-16 md:py-20">
        <div className="mx-auto max-w-4xl">
          {/* Editable content area */}
          <EditableContent
            placeholder="Wklej tutaj opis Twojej firmy budowlanej - historie, misje, wartosci, doswiadczenie, zespol..."
            minHeight="min-h-[400px]"
          />
        </div>
      </section>
    </div>
  )
}
