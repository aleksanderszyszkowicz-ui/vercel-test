export const navItems = [
  { label: "Strona główna", href: "/" },
  { label: "O firmie", href: "/o-firmie" },
  {
    label: "Oferta",
    href: "/oferta",
    subItems: [
      { label: "Wynajem sprzętu", href: "/oferta#wynajem-sprzetu" },
      { label: "Budowa infrastruktury kolejowej", href: "/oferta#budowa-infrastruktury" },
      { label: "Projektowanie", href: "/oferta#projektowanie" },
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
  email: "biuro@m-rail.pl",
  street: "ul. Zakładowa 11M/2U",
  city: "50-231 Wrocław",
  nip: "8952269400",
  regon: "527934246",
}
