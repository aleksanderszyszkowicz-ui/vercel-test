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
  /** Cena widoczna na karcie, np. "od 400 zł / doba". Puste = brak ceny. */
  price?: string
  priceNote?: string
  /** Proporcje zdjęć w galerii karty: pionowe "aspect-[3/4]" (domyślnie) lub poziome "aspect-[4/3]". */
  photoAspect?: string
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
      "Wynajmujemy krótko- i długoterminowo — posiadamy kilka zestawów. Cenę ustalamy indywidualnie w zależności od okresu najmu, transport do uzgodnienia.",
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
    photos: [
      { src: "/images/wynajem/geismar-th70-1.jpg", alt: "Zestaw naprężaczy GEISMAR TH70 z agregatem i przewodami hydraulicznymi" },
      { src: "/images/wynajem/geismar-th70-2.jpg", alt: "Agregat hydrauliczny i siłowniki naprężaczy GEISMAR TH70" },
      { src: "/images/wynajem/geismar-th70-3.jpg", alt: "Dwa agregaty hydrauliczne i siłowniki naprężaczy szyn" },
    ],
  },
  {
    id: "wozek-kolejowy",
    name: "Wózek kolejowy",
    subtitle: "Wózek z burtami do przewozu materiałów po torze",
    description: [
      "Oferujemy wynajem wózka kolejowego z burtami do przewozu materiałów i sprzętu po torze.",
      "Wózek może być ciągnięty przez koparkę dwudrogową.",
    ],
    specs: [
      { label: "Waga", value: "" },
      { label: "Długość", value: "" },
      { label: "Szerokość", value: "" },
      { label: "Ładowność", value: "" },
    ],
    features: [],
    price: "od 400 zł / doba",
    priceNote: "cena do negocjacji",
    photoAspect: "aspect-[4/3]",
    photos: [
      { src: "/images/wynajem/wozek-kolejowy-1.jpg", alt: "Koparka dwudrogowa ciągnąca wózek kolejowy po torze" },
      { src: "/images/wynajem/wozek-kolejowy-2.jpg", alt: "Skrzynia ładunkowa wózka kolejowego" },
      { src: "/images/wynajem/wozek-kolejowy-3.jpg", alt: "Wózek kolejowy M-Rail z boku" },
    ],
  },
]
