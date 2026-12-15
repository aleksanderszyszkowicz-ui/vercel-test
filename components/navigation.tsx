"use client"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Strona Glowna", href: "/" },
  { label: "O Firmie", href: "/o-firmie" },
  { 
    label: "Oferta", 
    href: "/oferta",
    subItems: [
      { label: "Wynajem Sprzetu", href: "/oferta#wynajem-sprzetu" },
      { label: "Budowa Infrastruktury Kolejowej", href: "/oferta#budowa-infrastruktury" },
      { label: "Projektowanie", href: "/oferta#projektowanie" },
    ]
  },
  { label: "Realizacje", href: "/realizacje" },
  { label: "Kariera", href: "/kariera" },
  { label: "Kontakt", href: "/kontakt" },
]

export function Navigation() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [ofertaOpen, setOfertaOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/95 carbon-bg backdrop-blur-md">
      <div className="relative mx-auto flex h-44 max-w-7xl items-center px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0 -ml-4">
          <div className="relative h-40 w-[26rem] sm:h-44 sm:w-[30rem] overflow-hidden">
            <Image
              src="/images/logo.png"
              alt="M-Rail Infrastructure - logo"
              fill
              className="object-contain object-left"
              priority
              sizes="(max-width: 640px) 416px, 480px"
            />
          </div>
        </Link>

        {/* Desktop navigation - centered on page */}
        <nav className="absolute inset-0 hidden items-center justify-center lg:flex" aria-label="Nawigacja glowna">
          {navItems.map((item) => (
            item.subItems ? (
              <div 
                key={item.href} 
                className="relative"
                onMouseEnter={() => setOfertaOpen(true)}
                onMouseLeave={() => setOfertaOpen(false)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-1 px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors",
                    pathname === item.href || pathname.startsWith(item.href)
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                  <ChevronDown className={cn("h-3 w-3 transition-transform", ofertaOpen && "rotate-180")} />
                  {(pathname === item.href || pathname.startsWith(item.href)) && (
                    <span className="absolute bottom-0 left-4 right-4 h-px bg-primary" />
                  )}
                </Link>
                {/* Dropdown */}
                {ofertaOpen && (
                  <div className="absolute left-0 top-full pt-2">
                    <div className="min-w-[280px] rounded-sm border border-border/50 bg-card py-2 shadow-lg">
                      {item.subItems.map((subItem) => (
                        <Link
                          key={subItem.href}
                          href={subItem.href}
                          className="block px-4 py-2.5 text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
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
                  "relative px-4 py-2 text-xs font-medium uppercase tracking-wider transition-colors",
                  pathname === item.href
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {item.label}
                {pathname === item.href && (
                  <span className="absolute bottom-0 left-4 right-4 h-px bg-primary" />
                )}
              </Link>
            )
          ))}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="absolute right-6 flex h-10 w-10 items-center justify-center text-foreground lg:hidden"
          aria-label={mobileOpen ? "Zamknij menu" : "Otworz menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation */}
      {mobileOpen && (
        <nav className="border-t border-border/50 bg-background px-6 py-4 lg:hidden" aria-label="Nawigacja mobilna">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <div key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => !item.subItems && setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between px-3 py-2.5 text-sm font-medium uppercase tracking-wider transition-colors",
                    pathname === item.href || pathname.startsWith(item.href + "/")
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                  {item.subItems && <ChevronDown className="h-4 w-4" />}
                </Link>
                {item.subItems && (
                  <div className="ml-4 flex flex-col gap-1 border-l border-border/30 pl-4">
                    {item.subItems.map((subItem) => (
                      <Link
                        key={subItem.href}
                        href={subItem.href}
                        onClick={() => setMobileOpen(false)}
                        className="px-3 py-2 text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {subItem.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>
      )}
      {/* Red horizontal stripe below navigation */}
      <div className="h-1 w-full bg-primary" />
    </header>
  )
}
