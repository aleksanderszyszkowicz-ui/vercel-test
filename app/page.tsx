import type { Metadata } from "next"
import { HeroPanel } from "@/components/home/hero-panel"
import { ServiceBlocks } from "@/components/home/service-blocks"

export const metadata: Metadata = { alternates: { canonical: "/" } }

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroPanel />
      <ServiceBlocks />
    </div>
  )
}
