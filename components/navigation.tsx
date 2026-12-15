"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { Menu, X, ChevronDown, Phone } from "lucide-react"
import { cn } from "@/lib/utils"
import { navItems, company } from "@/lib/site"
import { Logo } from "@/components/logo"

export function Navigation() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [ofertaOpen, setOfertaOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setOfertaOpen(false)
  }, [pathname])

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b bg-white/90 backdrop-blur-md transition-colors",
        scrolled ? "border-border" : "border-transparent"
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link href="/" aria-label="M-Rail Infrastructure — strona główna">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Nawigacja główna">
          {navItems.map((item) =>
            "subItems" in item ? (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setOfertaOpen(true)}
                onMouseLeave={() => setOfertaOpen(false)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-1 px-3 py-2 text-sm font-medium transition-colors",
                    isActive(item.href) ? "text-ink" : "text-muted-foreground hover:text-ink"
                  )}
                >
                  {item.label}
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", ofertaOpen && "rotate-180")} />
                  {isActive(item.href) && <span className="absolute inset-x-3 -bottom-[1px] h-0.5 bg-primary" />}
                </Link>
                {ofertaOpen && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="min-w-[280px] rounded-md border border-border bg-white p-1.5 shadow-[0_12px_32px_-12px_rgba(0,0,0,0.18)]">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          className="block rounded px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-ink"
                        >
                          {subItem.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3 py-2 text-sm font-medium transition-colors",
                  isActive(item.href) ? "text-ink" : "text-muted-foreground hover:text-ink"
                )}
              >
                {item.label}
                {isActive(item.href) && <span className="absolute inset-x-3 -bottom-[1px] h-0.5 bg-primary" />}
              </Link>
            )
          )}
        </nav>

        <a
          href={company.phoneHref}
          className="hidden items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-[#b81116] lg:inline-flex"
        >
          <Phone className="h-4 w-4" />
          {company.phone}
        </a>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-md text-ink hover:bg-secondary lg:hidden"
          aria-label={mobileOpen ? "Zamknij menu" : "Otwórz menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav className="border-t border-border bg-white px-6 pb-6 pt-3 lg:hidden" aria-label="Nawigacja mobilna">
          <div className="flex flex-col">
            {navItems.map((item) => (
              <div key={item.href} className="border-b border-border last:border-0">
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between py-3.5 text-base font-medium",
                    isActive(item.href) ? "text-primary" : "text-ink"
                  )}
                >
                  {item.label}
                </Link>
                {"subItems" in item && (
                  <div className="-mt-1 mb-3 flex flex-col border-l-2 border-border pl-4">
                    {item.subItems.map((subItem) => (
                      <Link key={subItem.href} href={subItem.href} className="py-2 text-sm text-muted-foreground">
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <a
            href={company.phoneHref}
            className="mt-4 flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground"
          >
            <Phone className="h-4 w-4" />
            {company.phone}
          </a>
        </nav>
      )}
    </header>
  )
}
