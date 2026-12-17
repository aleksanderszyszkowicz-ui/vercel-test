"use client"

import { useState } from "react"
import Link from "next/link"
import { MapPin } from "lucide-react"

const MAP_SRC =
  "https://maps.google.com/maps?q=Zak%C5%82adowa+11M%2F2U%2C+50-231+Wroc%C5%82aw%2C+Poland&t=&z=16&ie=UTF8&iwloc=&output=embed"

/**
 * Mapa Google ładowana dopiero po kliknięciu.
 * Do tego momentu Google nie zapisuje żadnych plików cookies w przeglądarce odwiedzającego.
 */
export function ConsentMap() {
  const [loaded, setLoaded] = useState(false)

  if (loaded) {
    return (
      <iframe
        src={MAP_SRC}
        width="100%"
        height="100%"
        style={{ border: 0, filter: "grayscale(1) contrast(1.05)" }}
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
        title="Lokalizacja M-Rail Infrastructure"
      />
    )
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-4 bg-white p-6 text-center">
      <MapPin className="h-8 w-8 text-primary" />
      <p className="font-display text-lg font-bold text-ink">ul. Zakładowa 11M/2U, 50-231 Wrocław</p>
      <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
        Mapa jest dostarczana przez Google. Po jej wyświetleniu Google może zapisać pliki cookies w Twojej
        przeglądarce. Więcej w{" "}
        <Link href="/polityka-cookies" className="font-medium text-ink underline underline-offset-4 hover:text-primary">
          polityce cookies
        </Link>
        .
      </p>
      <div className="flex flex-col gap-2 sm:flex-row">
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="rounded-md bg-ink px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-black"
        >
          Pokaż mapę
        </button>
        <a
          href="https://www.google.com/maps/search/?api=1&query=Zak%C5%82adowa+11M%2F2U+50-231+Wroc%C5%82aw"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-ink/15 px-5 py-3 text-sm font-semibold text-ink transition-colors hover:border-ink"
        >
          Otwórz w Mapach Google
        </a>
      </div>
    </div>
  )
}
