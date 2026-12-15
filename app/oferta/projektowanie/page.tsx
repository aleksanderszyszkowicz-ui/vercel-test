import type { Metadata } from "next"
import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = { alternates: { canonical: "/oferta/projektowanie" }, title: "Projektowanie", robots: { index: false } }

export default function ProjektowaniePage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Projektowanie" subtitle="Oferta" />
      <section className="bg-white py-24" />
    </div>
  )
}
