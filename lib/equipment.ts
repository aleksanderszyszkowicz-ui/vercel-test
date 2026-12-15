/**
 * Sprzęt do wynajęcia. Kolejną maszynę dodaj jako nowy obiekt w tablicy `equipment`,
 * a zdjęcia wrzuć do public/images/wynajem/.
 */
export interface EquipmentItem {
  id: string
  name: string
  subtitle: string
  description: string[]
  specs: { label: string; value: string }[]
  features: string[]
  terms: string[]
  photos: { src: string; alt: string }[]
}

export const equipment: EquipmentItem[] = [
  {
    id: "geismar-th70",
    name: "Hydrauliczne naprężacze szyn GEISMAR TH70",
    subtitle: "Zestawy ze spalinowym agregatem hydraulicznym",
    description: [
      "Oferujemy wynajem hydraulicznych naprężaczy szyn kolejowych GEISMAR wraz ze spalinowym agregatem hydraulicznym.",
      "Sprzęt przeznaczony do regulacji naprężeń w torze bezstykowym, wykonywania wstawek szynowych oraz prac związanych ze spawaniem termitowym szyn.",
    ],
    specs: [
      { label: "Model", value: "GEISMAR TH70" },
      { label: "Maksymalna siła rozciągania", value: "700 kN (ok. 70 t)" },
      { label: "Maksymalna siła rozpierania", value: "300 kN (ok. 30 t)" },
      { label: "Skok siłowników", value: "380 mm" },
      { label: "Ciśnienie zasilania hydraulicznego", value: "do 700 bar" },
      { label: "Zasilanie", value: "spalinowy agregat hydrauliczny" },
    ],
    features: [
      "Ręczna pompa do regulacji w razie awarii agregatu",
      "Możliwość naprężania obu toków jednocześnie",
    ],
    terms: [
      "Wynajem krótko- i długoterminowy",
      "Kilka zestawów dostępnych",
      "Cena ustalana indywidualnie w zależności od okresu najmu",
      "Transport do ustalenia",
    ],
    photos: [
      { src: "/images/wynajem/geismar-th70-1.jpg", alt: "Zestaw naprężaczy GEISMAR TH70 z agregatem i przewodami hydraulicznymi" },
      { src: "/images/wynajem/geismar-th70-2.jpg", alt: "Agregat hydrauliczny i siłowniki naprężaczy GEISMAR TH70" },
      { src: "/images/wynajem/geismar-th70-3.jpg", alt: "Dwa agregaty hydrauliczne i siłowniki naprężaczy szyn" },
    ],
  },
]
