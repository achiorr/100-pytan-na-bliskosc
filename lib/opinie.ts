/**
 * Opinie o Stopklatkach dla par.
 *
 * Cytaty są dosłowne: skróty oznaczamy „(…)", niczego nie poprawiamy.
 * Przy komentarzach publicznych podpisem jest samo imię. Przy mailach
 * i wiadomościach prywatnych imię dopisujemy dopiero po zgodzie autora.
 */
export interface LongOpinion {
  /** Zdanie z opinii pokazane dużą czcionką. */
  lead: string;
  body: string[];
  author?: string;
  source: string;
  /** Tło karty: pastelowy kolor jednej z talii. */
  bg: string;
}

export interface ShortOpinion {
  text: string;
  author: string;
  source: string;
}

export const heroOpinion: ShortOpinion = {
  text: "Wspaniałe narzędzie. Mam na telefonie. Korzystamy 😉",
  author: "Joanna",
  source: "komentarz na Facebooku",
};

export const longOpinions: LongOpinion[] = [
  {
    lead: "Aplikacja jest rewelacyjna!",
    body: [
      "Musimy przyznać, że to naprawdę dobry pomysł na wspólne chwile. Niektóre pytania skłaniały do refleksji nawet czasem ze łzami wzruszenia (…), inne wywoływały uśmiech, a jeszcze inne prowadziły do rozmów, na które w codziennym zabieganiu nie zawsze jest czas (…).",
      "Fajnie było zatrzymać się na chwilę i spojrzeć na siebie samych ale też na ukochaną osobę z innej perspektywy lub cofnąć się w czasie.",
    ],
    source: "Z wiadomości do nas",
    bg: "#F7E0E6",
  },
  {
    lead: "…trochę na nowo zaciekawiliśmy się sobą",
    body: [
      "Mają bardzo atrakcyjną i przystępną formę - jak kolorowe cukierki! Korzystaliśmy z chłopakiem póki co dwa razy i pozwoliły nam na otworzenie nieoczywistej rozmowy (…).",
      "Na pewno będziemy dużo z nich korzystać - po prostu dla zabawy, ale też by poruszyć poważniejsze tematy.",
    ],
    source: "Z maila do nas",
    bg: "#E5E4F4",
  },
  {
    lead: "Pobrałam właśnie Wasze stopklatki i jestem zachwycona! 😄",
    body: [
      "To coś czego dla nas szukałam, idealne narzędzie dla naszych zasobów i czasowych możliwości.",
    ],
    source: "Z wiadomości do nas",
    bg: "#E8EFCE",
  },
];

export const shortOpinions: ShortOpinion[] = [
  {
    text: "Kupione! Są świetne, właśnie testujemy ❤️",
    author: "Hania",
    source: "komentarz na Facebooku",
  },
  {
    text: "Wersja dla par jak najbardziej sprawdza się też w gabinecie na sesjach",
    author: "Alicja",
    source: "komentarz na Facebooku",
  },
  {
    text: "Kupiłam. Świetne!!!",
    author: "Mira",
    source: "komentarz na Facebooku",
  },
  {
    text: "Świetne!!! 👏🏻🥰👌",
    author: "Ania",
    source: "komentarz na Instagramie",
  },
];
