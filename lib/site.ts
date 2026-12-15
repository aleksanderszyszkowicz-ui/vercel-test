export const navItems = [
  { label: "Strona główna", href: "/" },
  { label: "O firmie", href: "/o-firmie" },
  {
    label: "Oferta",
    href: "/oferta",
    subItems: [
      { label: "Wynajem sprzętu", href: "/oferta/wynajem-sprzetu" },
      { label: "Wykonawstwo", href: "/oferta/wykonawstwo" },
      { label: "Projektowanie", href: "/oferta/projektowanie" },
    ],
  },
  { label: "Realizacje", href: "/realizacje" },
  { label: "Kariera", href: "/kariera" },
  { label: "Kontakt", href: "/kontakt" },
] as const

export const company = {
  name: "M-Rail Infrastructure Sp. z o.o.",
  phone: "+48 792 031 180",
  phoneHref: "tel:+48792031180",
  phone2: "+48 530 565 817",
  phone2Href: "tel:+48530565817",
  email: "biuro@m-rail.pl",
  street: "ul. Zakładowa 11M/2U",
  city: "50-231 Wrocław",
  nip: "8952269400",
  regon: "527934246",
  krs: "0001090903",
  legalName: "M-RAIL INFRASTRUCTURE Sp. z o.o.",
  court: "Sąd Rejonowy dla Wrocławia-Fabrycznej we Wrocławiu, VI Wydział Gospodarczy Krajowego Rejestru Sądowego",
}

/** Zdjęcia do karuzel. Dodaj tu kolejne pliki z public/images, gdy będą nowe zdjęcia. */
export const rentalPhotos = [
  { src: "/images/wynajem/wozek-kolejowy-1.jpg", alt: "Koparka dwudrogowa ciągnąca wózek kolejowy po torze" },
  { src: "/images/wynajem/geismar-th70-1-szeroki.jpg", alt: "Naprężacze szyn GEISMAR TH70 z agregatem hydraulicznym" },
  { src: "/images/wynajem/geismar-th70-2-szeroki.jpg", alt: "Siłowniki naprężaczy szyn GEISMAR TH70" },
  { src: "/images/wynajem/geismar-th70-3-szeroki.jpg", alt: "Spalinowe agregaty hydrauliczne do naprężaczy szyn" },
]

export const worksPhotos = [
  { src: "/images/realizacje/montaz-toru.jpg", alt: "Montaż nawierzchni torowej na szlaku" },
  { src: "/images/realizacje/ciecie-szyn-noc.jpg", alt: "Nocne cięcie szyn na stacji" },
  { src: "/images/realizacje/tor-nowa-nawierzchnia.jpg", alt: "Nowa nawierzchnia torowa na podkładach betonowych" },
  { src: "/images/realizacje/prace-ziemne-koparka.jpg", alt: "Prace ziemne przy budowie torowiska" },
  { src: "/images/realizacje/geodezja-budowa.jpg", alt: "Obsługa geodezyjna na budowie M-Rail" },
]

/** Zdjęcie do bloku wynajmu na stronie głównej. */
export const homeRentalPhotos = [
  { src: "/images/wynajem/geismar-th70-1.jpg", alt: "Naprężacze szyn GEISMAR TH70 z agregatami hydraulicznymi" },
  { src: "/images/wynajem/wozek-kolejowy-pion.jpg", alt: "Koparka dwudrogowa ciągnąca wózek kolejowy po torze" },
]

/** Karuzela w zakładce Wykonawstwo: zdjęcia z prac + peron. */
export const wykonawstwoPhotos = [
  ...worksPhotos,
  { src: "/images/realizacje/peron-gotowy.jpg", alt: "Nowy peron z nawierzchnią i ścieżką dotykową" },
]

/** Karuzela w zakładce Realizacje (najpierw perony). */
export const realizacjePhotos = [
  { src: "/images/realizacje/peron-gotowy.jpg", alt: "Nowy peron z nawierzchnią i ścieżką dotykową" },
  { src: "/images/realizacje/perony-budowa.jpg", alt: "Budowa peronów pod nową siecią trakcyjną" },
  { src: "/images/realizacje/peron-montaz-l.jpg", alt: "Montaż elementów peronowych L z koparką" },
  { src: "/images/realizacje/tor-stacja.jpg", alt: "Nowy tor na podkładach betonowych na stacji" },
  { src: "/images/realizacje/naprezanie-noc.jpg", alt: "Nocna regulacja naprężeń w torze naprężaczami hydraulicznymi" },
]
