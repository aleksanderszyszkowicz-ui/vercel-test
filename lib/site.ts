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
  { src: "/images/slide-1-web.jpg", alt: "Koparka dwudrogowa podczas prac torowych" },
  { src: "/images/slide-3-web.jpg", alt: "Sprzęt M-Rail na torach podczas nocnych prac" },
]

export const worksPhotos = [
  { src: "/images/slide-2-web.jpg", alt: "Nocne prace torowe na stacji" },
  { src: "/images/slide-3-web.jpg", alt: "Prace przy wymianie nawierzchni kolejowej" },
  { src: "/images/slide-1-web.jpg", alt: "Roboty torowe na szlaku" },
]
