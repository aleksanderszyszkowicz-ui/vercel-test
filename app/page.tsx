import { HeroPanel } from "@/components/home/hero-panel"
import { CarouselPanel } from "@/components/home/carousel-panel"
import { AboutPanel } from "@/components/home/about-panel"

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroPanel />
      <CarouselPanel />
      <AboutPanel />
    </div>
  )
}
