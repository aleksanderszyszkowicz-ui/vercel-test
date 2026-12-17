import type { Metadata } from "next"
import Link from "next/link"
import { PageHeader } from "@/components/page-header"
import { company } from "@/lib/site"

export const metadata: Metadata = {
  title: "Polityka cookies",
  description: "Informacje o plikach cookies i podobnych technologiach na stronie m-rail.pl.",
  alternates: { canonical: "/polityka-cookies" },
}

const UPDATED = "17 grudnia 2026 r."

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-12 font-display text-xl font-bold text-ink md:text-2xl">{children}</h2>
}

export default function PolitykaCookiesPage() {
  return (
    <div className="flex flex-col">
      <PageHeader title="Polityka cookies" subtitle="Informacje prawne" />

      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-3xl px-6 text-base leading-relaxed text-ink/80 [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-primary [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
          <p className="!mt-0 text-sm text-muted-foreground">Ostatnia aktualizacja: {UPDATED}</p>

          <H2>1. Kto odpowiada za stronę</H2>
          <p>
            Administratorem strony m-rail.pl jest {company.legalName} z siedzibą we Wrocławiu, {company.street},{" "}
            {company.city}, KRS {company.krs}, NIP {company.nip}, REGON {company.regon}. W sprawach związanych z tą
            polityką możesz napisać na adres <a href={`mailto:${company.email}`}>{company.email}</a>.
          </p>

          <H2>2. Czym są pliki cookies</H2>
          <p>
            Pliki cookies („ciasteczka”) to małe pliki tekstowe zapisywane w przeglądarce podczas odwiedzania strony
            internetowej. Podobnie działają inne technologie zapisujące informacje na urządzeniu, np. pamięć
            lokalna przeglądarki. W tej polityce nazywamy je łącznie „cookies”.
          </p>

          <H2>3. Czy ta strona używa cookies</H2>
          <p>
            <strong className="font-semibold text-ink">Sama strona m-rail.pl nie zapisuje żadnych plików cookies</strong>{" "}
            — ani własnych, ani reklamowych, ani śledzących. Nie korzystamy z Google Analytics, pikseli reklamowych
            ani wtyczek mediów społecznościowych.
          </p>

          <H2>4. Statystyki odwiedzin</H2>
          <p>
            Do liczenia odwiedzin używamy narzędzia Vercel Web Analytics dostarczanego przez firmę hostującą stronę
            (Vercel Inc.). Narzędzie to <strong className="font-semibold text-ink">nie używa plików cookies</strong>{" "}
            i nie zapisuje niczego na Twoim urządzeniu. Gromadzi wyłącznie zbiorcze, zanonimizowane dane, np. liczbę
            wyświetleń podstron, rodzaj przeglądarki i urządzenia oraz kraj, z którego nastąpiło wejście. Na ich
            podstawie nie identyfikujemy konkretnych osób.
          </p>

          <H2>5. Mapa Google na stronie Kontakt</H2>
          <p>
            Na stronie <Link href="/kontakt">Kontakt</Link> możesz wyświetlić mapę z naszą lokalizacją, dostarczaną
            przez Google. Mapa ładuje się <strong className="font-semibold text-ink">dopiero po kliknięciu przycisku
            „Pokaż mapę”</strong>. Do tego momentu Google nie zapisuje żadnych cookies w Twojej przeglądarce.
          </p>
          <p>
            Po wyświetleniu mapy Google może zapisać własne pliki cookies i przetwarzać dane zgodnie ze swoimi
            zasadami. Nie mamy wpływu na te pliki. Szczegóły znajdziesz w{" "}
            <a href="https://policies.google.com/technologies/cookies?hl=pl" target="_blank" rel="noopener noreferrer">
              informacjach Google o plikach cookies
            </a>{" "}
            i w{" "}
            <a href="https://policies.google.com/privacy?hl=pl" target="_blank" rel="noopener noreferrer">
              polityce prywatności Google
            </a>
            .
          </p>

          <H2>6. Hosting strony</H2>
          <p>
            Strona jest hostowana przez Vercel Inc. Jak każdy serwer, serwery Vercel automatycznie zapisują
            podstawowe dane techniczne potrzebne do wyświetlenia strony i ochrony przed nadużyciami (np. adres IP,
            datę i godzinę żądania, rodzaj przeglądarki). Te dane nie są zapisywane na Twoim urządzeniu.
          </p>

          <H2>7. Jak zarządzać cookies w przeglądarce</H2>
          <p>
            W każdej chwili możesz usunąć zapisane pliki cookies albo zablokować ich zapisywanie w ustawieniach
            przeglądarki:
          </p>
          <ul>
            <li>
              <a href="https://support.google.com/chrome/answer/95647?hl=pl" target="_blank" rel="noopener noreferrer">
                Google Chrome
              </a>
            </li>
            <li>
              <a
                href="https://support.mozilla.org/pl/kb/usuwanie-ciasteczek-i-danych-stron-firefox"
                target="_blank"
                rel="noopener noreferrer"
              >
                Mozilla Firefox
              </a>
            </li>
            <li>
              <a
                href="https://support.microsoft.com/pl-pl/microsoft-edge/usuwanie-plik%C3%B3w-cookie-w-przegl%C4%85darce-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09"
                target="_blank"
                rel="noopener noreferrer"
              >
                Microsoft Edge
              </a>
            </li>
            <li>
              <a href="https://support.apple.com/pl-pl/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">
                Safari
              </a>
            </li>
          </ul>
          <p>Zablokowanie cookies nie wpływa na działanie strony m-rail.pl — poza mapą Google.</p>

          <H2>8. Zmiany polityki</H2>
          <p>
            Jeśli zaczniemy używać nowych narzędzi zapisujących cookies, zaktualizujemy tę politykę i — gdy będzie to
            wymagane — poprosimy o Twoją zgodę, zanim takie pliki zostaną zapisane.
          </p>
        </div>
      </section>
    </div>
  )
}
