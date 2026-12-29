/**
 * Dane podstrony /rodzinne (Rodzinne Stopklatki).
 *
 * Treści pytań pochodzą z ostatecznego CSV v3 (zmienione-karty-v3.csv) albo,
 * dla kart spoza tego pliku, z instrukcji składu strony. Grafiki kart z zipów
 * nie są tu używane, bo część z nich ma jeszcze starsze brzmienie pytań.
 * Karty rysujemy w HTML, dzięki czemu tekst jest dostępny dla czytników ekranu.
 */

/* ------------------------------------------------------------------ */
/*  Sprzedaż (zmienne NEXT_PUBLIC_FAMILY_* nadpisują te wartości)      */
/* ------------------------------------------------------------------ */

/** Adres zamówienia Rodzinnych Stopklatek. Pusty = tryb przed sprzedażą. */
export const FAMILY_CHECKOUT_URL = process.env.NEXT_PUBLIC_FAMILY_CHECKOUT_URL || "https://edu.5kamieni.pl/zamowienie/?add-to-cart=47433&price-id=1";

/** Cena w złotych, np. "49". Pusta = przycisk bez kwoty. */
export const FAMILY_PRICE = process.env.NEXT_PUBLIC_FAMILY_PRICE || "39";

/** Jedno potwierdzone zdanie o warunkach dostępu, wyświetlane pod przyciskiem. */
export const FAMILY_ACCESS_NOTE = process.env.NEXT_PUBLIC_FAMILY_ACCESS_NOTE || "Cena premierowa. Płacicie raz i macie bezterminowy dostęp.";

/** Sprzedaż jest podpięta, gdy znamy adres zamówienia. */
export const FAMILY_SALES_READY = FAMILY_CHECKOUT_URL.length > 0;

export const FAMILY_PRODUCT = {
  contentName: "Rodzinne Stopklatki – 6 talii i przewodnik dla rodziców",
  contentId: "rodzinne-stopklatki",
  value: Number(FAMILY_PRICE) || 0,
};

/* ------------------------------------------------------------------ */
/*  Talie, obszary i pytania                                           */
/* ------------------------------------------------------------------ */

const G = "/rodzinne/grafiki";

export interface Area {
  id: string;
  name: string;
  icon: string;
}

export const areas: Record<string, Area> = {
  "1.1": { id: "1.1", name: "Kreatywność i wspólna zabawa", icon: `${G}/1.1-paleta.webp` },
  "1.2": { id: "1.2", name: "Więź i poczucie przynależności", icon: `${G}/1.2-przytulenie.webp` },
  "1.3": { id: "1.3", name: "Tożsamość rodzinna i wspólne doświadczenia", icon: `${G}/1.3-album.webp` },
  "1.4": { id: "1.4", name: "Uważność i wdzięczność", icon: `${G}/1.4-slonecznik.webp` },
  "2.1": { id: "2.1", name: "Poznawanie siebie i swoich możliwości", icon: `${G}/2.1-lustro.webp` },
  "2.2": { id: "2.2", name: "Rozpoznawanie i komunikowanie potrzeb", icon: `${G}/2.2-dymek-z-sercem.webp` },
  "2.3": { id: "2.3", name: "Świadomość ciała i zmysłów", icon: `${G}/2.3-ucho.webp` },
  "2.4": { id: "2.4", name: "Poczucie własnej wartości i samożyczliwość", icon: `${G}/2.4-serce-na-dloni.webp` },
  "3.1": { id: "3.1", name: "Rozpoznawanie i rozumienie emocji", icon: `${G}/3.1-maski.webp` },
  "3.2": { id: "3.2", name: "Akceptacja emocji", icon: `${G}/3.2-serce-w-objeciach.webp` },
  "3.3": { id: "3.3", name: "Wyrażanie emocji", icon: `${G}/3.3-megafon.webp` },
  "3.4": { id: "3.4", name: "Regulacja emocji i koregulacja", icon: `${G}/3.4-oddech.webp` },
  "4.1": { id: "4.1", name: "Podejmowanie wyzwań", icon: `${G}/4.1-szczyt-z-flaga.webp` },
  "4.2": { id: "4.2", name: "Oswajanie lęku i niepewności", icon: `${G}/4.2-lew.webp` },
  "4.3": { id: "4.3", name: "Radzenie sobie z błędami i porażkami", icon: `${G}/4.3-olowek-z-gumka.webp` },
  "4.4": { id: "4.4", name: "Wytrwałość, elastyczność i szukanie wsparcia", icon: `${G}/4.4-roslinka-w-skale.webp` },
  "5.1": { id: "5.1", name: "Empatia i przyjmowanie perspektywy innych", icon: `${G}/5.1-okulary.webp` },
  "5.2": { id: "5.2", name: "Asertywność i stawianie granic", icon: `${G}/5.2-stop.webp` },
  "5.3": { id: "5.3", name: "Budowanie i podtrzymywanie relacji rówieśniczych", icon: `${G}/5.3-przyjaciele.webp` },
  "5.4": { id: "5.4", name: "Rozwiązywanie konfliktów i naprawianie relacji", icon: `${G}/5.4-plaster.webp` },
  "6.1": { id: "6.1", name: "Odkrywanie wartości", icon: `${G}/6.1-kompas.webp` },
  "6.2": { id: "6.2", name: "Podejmowanie świadomych decyzji", icon: `${G}/6.2-drogowskaz.webp` },
  "6.3": { id: "6.3", name: "Marzenia i wyznaczanie celów", icon: `${G}/6.3-spadajaca-gwiazda.webp` },
  "6.4": { id: "6.4", name: "Ciekawość świata i wielkie pytania", icon: `${G}/6.4-teleskop.webp` },
};

export interface FamilyDeck {
  n: number;
  num: string;
  name: string;
  /** Nazwa w miejscowniku/bierniku do zdań typu „Zacznijcie od …”. */
  cards: number;
  /** Jasne tło górnej części karty. */
  light: string;
  /** Kolor fali, przycisków i plakietek talii. */
  dark: string;
  /** Kolor nazwy talii na karcie (ciemniejszy, czytelny na jasnym tle). */
  ink: string;
  /** Tekst na plakietce w kolorze `dark`. */
  onDark: string;
  /** Kolor rozdziału z przewodnika PDF. */
  chapter: string;
  illustration: string;
  cover: string;
  /** Jedno zdanie: o czym jest talia. */
  about: string;
  desc: string;
}

export const familyDecks: FamilyDeck[] = [
  {
    n: 1,
    num: "01",
    name: "Nasza wioska",
    cards: 130,
    light: "#FFE4D1",
    dark: "#D9572B",
    ink: "#8E2E0F",
    onDark: "#FFFFFF",
    chapter: "#F9E4D6",
    illustration: `${G}/01-nasza-wioska-talia.webp`,
    cover: "/rodzinne/okladki/1-nasza-wioska.webp",
    about: "O rodzinie, bliskości i wspólnej zabawie.",
    desc: "Wymyślicie coś razem, powspominacie rodzinne przygody i sprawdzicie, po czym każde z Was poznaje, że jest dla innych ważne.",
  },
  {
    n: 2,
    num: "02",
    name: "Las odkrywców",
    cards: 140,
    light: "#DDF1CF",
    dark: "#3E8E3B",
    ink: "#245E22",
    onDark: "#FFFFFF",
    chapter: "#E3EFD9",
    illustration: `${G}/02-las-odkrywcow-talia.webp`,
    cover: "/rodzinne/okladki/2-las-odkrywcow.webp",
    about: "O poznawaniu i akceptowaniu siebie.",
    desc: "Co już umiem? Kiedy potrzebuję pomocy? Co w sobie lubię? Dziecko może lepiej poznać siebie, a Wy odkryć, co od jakiegoś czasu robi już po swojemu.",
  },
  {
    n: 3,
    num: "03",
    name: "Ocean emocji",
    cards: 150,
    light: "#CFF0EE",
    dark: "#0B8389",
    ink: "#075A5E",
    onDark: "#FFFFFF",
    chapter: "#D9EFEE",
    illustration: `${G}/03-ocean-emocji-talia.webp`,
    cover: "/rodzinne/okladki/3-ocean-emocji.webp",
    about: "O rozumieniu i wyrażaniu emocji.",
    desc: "Poszukacie słów na to, co czujecie. Może się okazać, że jedno z Was chce się przytulić, a drugie potrzebuje, żeby przez chwilę nikt o nic nie pytał.",
  },
  {
    n: 4,
    num: "04",
    name: "Góry odwagi",
    cards: 140,
    light: "#FFF0C2",
    dark: "#F2B01E",
    ink: "#7A4B05",
    onDark: "#3B2A06",
    chapter: "#FBEBCD",
    illustration: `${G}/04-gory-odwagi-talia.webp`,
    cover: "/rodzinne/okladki/4-gory-odwagi.webp",
    about: "O wyzwaniach, lęku i radzeniu sobie z porażkami.",
    desc: "Porozmawiacie o pierwszych próbach, tremie i przegranych. Dziecko może Wam podpowiedzieć, kiedy chce usłyszeć „dasz radę”, a kiedy woli, żebyście po prostu byli obok.",
  },
  {
    n: 5,
    num: "05",
    name: "Mosty przyjaźni",
    cards: 160,
    light: "#FFDCE4",
    dark: "#D9365A",
    ink: "#9C1A3C",
    onDark: "#FFFFFF",
    chapter: "#F7DFE3",
    illustration: `${G}/05-mosty-przyjazni-talia.webp`,
    cover: "/rodzinne/okladki/5-mosty-przyjazni.webp",
    about: "O przyjaźni, empatii i stawianiu granic.",
    desc: "Spróbujecie spojrzeć na tę samą sytuację oczami dwóch osób. Możecie przećwiczyć, jak dołączyć do zabawy, odmówić koledze albo odezwać się po kłótni.",
  },
  {
    n: 6,
    num: "06",
    name: "Latarnia marzeń",
    cards: 140,
    light: "#DFE4FF",
    dark: "#34449E",
    ink: "#26337A",
    onDark: "#FFFFFF",
    chapter: "#E5E4F6",
    illustration: `${G}/06-latarnia-marzen-talia.webp`,
    cover: "/rodzinne/okladki/6-latarnia-marzen.webp",
    about: "O marzeniach, wyborach i tym, co ważne.",
    desc: "Będzie o tym, co dla każdego z Was ważne, jak podejmujecie decyzje i o czym marzycie. Są tu też pytania, przy których dorośli sami będą musieli chwilę pomyśleć.",
  },
];

export interface Question {
  /** ID z CSV v3 (np. 1.1.18). Służy tylko do danych, nie jest wyświetlane. */
  id: string;
  text: string;
}

export const deckOf = (q: Question) => familyDecks[Number(q.id.split(".")[0]) - 1];
export const areaOf = (q: Question) => areas[q.id.split(".").slice(0, 2).join(".")];

const q = (id: string, text: string): Question => ({ id, text });

/** 01 • Otwarcie — pierwsza karta to restauracja dla smoków. */
export const heroQuestions: Question[] = [
  q("1.1.18", "W naszej kuchni otwiera się restauracja dla smoków. Co podajemy na śniadanie?"),
  q("2.1.02", "Czego możesz mnie nauczyć? Od czego zaczniemy?"),
  q("3.1.11", "Gdyby Twój dzisiejszy humor był pogodą, to jaka by ona była?"),
  q("4.2.13", "Masz kieszonkowego smoka, który boi się wszystkiego nowego. Jak pokażesz mu nową szkołę?"),
  q("5.1.12", "Widzisz na zdjęciu dziecko siedzące samo na ławce. Jakie dwie różne historie pasują do tego zdjęcia?"),
  q("6.3.13", "Dostajesz bilet z pustym miejscem na cel podróży. Co wpiszesz i kogo zabierzesz?"),
];

/** 03 • Karuzela — po jednym pytaniu z każdej talii. */
export const carouselQuestions: Question[] = [
  q("1.1.14", "Gdybyśmy mieli orkiestrę, ale mogli grać tylko na tym, co mamy w kuchni, to na czym grałby każdy z nas?"),
  q("2.4.13", "Ktoś zna Cię tylko ze zdjęcia. Jak myślisz, co w Tobie polubi, kiedy spędzicie razem cały dzień?"),
  q("3.4.02", "Co mogę dla Ciebie zrobić, kiedy płaczesz? A czego lepiej wtedy nie robić?"),
  q("4.1.08", "Jak mogę Cię zachęcić do spróbowania czegoś nowego? Kiedy zaczynam już za bardzo namawiać?"),
  q("5.4.13", "Po kłótni oboje chcecie się pogodzić, ale nikt nie wie, jak zacząć. Gdyby to był komiks, co pojawiłoby się w pierwszym dymku?"),
  q("6.4.19", "Obok Ciebie stoi ktoś, kto wygląda dokładnie tak jak Ty. O co mogę Was zapytać, żeby Cię rozpoznać?"),
];

/** 09 • Zakończenie. */
export const closingQuestion = heroQuestions[1];

/* ------------------------------------------------------------------ */
/*  Przewodniki dla rodziców — po jednym do każdej talii               */
/* ------------------------------------------------------------------ */

/** Twarda spacja po jednoliterowych słowach, żeby nie zostawały na końcu wiersza. */
export const nbsp = (t: string) => t.replace(/(^|[\s(„])([aiouwzAIOUWZ]) /g, "$1$2\u00a0");

export interface GuidePage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface FamilyGuide {
  /** Numer talii, do której należy przewodnik. */
  deck: number;
  /** Tytuł z okładki PDF. */
  title: string;
  /** Mała okładka do kart i wizualizacji zestawu. */
  cover: string;
  /** Konkretne sytuacje z przewodnika, zapisane jako dalszy ciąg „Dowiecie się między innymi:”. */
  inside: string[];
  /** Strony do podglądu: okładka, spis treści i jeden rozdział. */
  pages: GuidePage[];
}

const P = "/rodzinne/przewodniki";

/** Podgląd: pliki -okladka, -spis i -rozdzial wyrenderowane z gotowych PDF-ów. */
const guidePages = (slug: string, deckName: string, chapter: string): GuidePage[] => [
  { src: `${P}/${slug}-okladka.webp`, alt: `Okładka przewodnika do talii ${deckName}`, width: 840, height: 1656 },
  { src: `${P}/${slug}-spis.webp`, alt: `Spis treści przewodnika do talii ${deckName}`, width: 840, height: 1656 },
  { src: `${P}/${slug}-rozdzial.webp`, alt: `Rozdział ${chapter}`, width: 840, height: 1656 },
];

export const guides: FamilyGuide[] = [
  {
    deck: 1,
    title: "Po czym dziecko poznaje, że ma w rodzinie swoje miejsce?",
    cover: `${P}/1-nasza-wioska-okladka-mala.webp`,
    inside: [
      "co możecie odpowiedzieć, kiedy dziecko mówi, że bardziej kochacie jego brata albo siostrę",
      "jak pokazać dziecku po kłótni, że nadal ma u Was swoje miejsce",
      "jak zapraszać do wspólnego czasu jedenastolatka, który woli zostać w swoim pokoju",
    ],
    pages: guidePages("1-nasza-wioska", "Nasza wioska", "„Mamo, patrz!”"),
  },
  {
    deck: 2,
    title: "Jak pomóc dziecku poznać siebie i polubić to, kim jest?",
    cover: `${P}/2-las-odkrywcow-okladka-mala.webp`,
    inside: [
      "co możecie powiedzieć, kiedy dziecko porównuje się z innymi",
      "jakie potrzeby mogą się kryć za pytaniem „Kupisz mi telefon?”",
      "dlaczego po przesadnej pochwale dziecko, które w siebie wątpi, może unikać trudniejszych zadań",
    ],
    pages: guidePages("2-las-odkrywcow", "Las odkrywców", "„Kupisz mi telefon?”"),
  },
  {
    deck: 3,
    title: "Jak pomóc dziecku radzić sobie z emocjami?",
    cover: `${P}/3-ocean-emocji-okladka-mala.webp`,
    inside: [
      "jak zrozumieć złość dziecka i jednocześnie zatrzymać bicie",
      "jak pomóc dziecku przed występem, zanim emocje się rozkręcą",
      "jak wrócić do rozmowy, kiedy sami na dziecko nakrzyczycie",
    ],
    pages: guidePages("3-ocean-emocji", "Ocean emocji", "„Jak zrozumieć złość i jednocześnie zatrzymać bicie?”"),
  },
  {
    deck: 4,
    title: "Jak pomóc dziecku mierzyć się z trudnościami?",
    cover: `${P}/4-gory-odwagi-okladka-mala.webp`,
    inside: [
      "co może się kryć za słowami „Nie chcę tam iść”",
      "jak razem wybrać pierwszy krok, kiedy dziecko się boi",
      "co możecie zrobić, kiedy po sprawdzianie słyszycie „Jestem do niczego”",
    ],
    pages: guidePages("4-gory-odwagi", "Góry odwagi", "„Nie chcę tam iść”"),
  },
  {
    deck: 5,
    title: "Jak pomóc dziecku zaprzyjaźnić się z innymi i zadbać o siebie?",
    cover: `${P}/5-mosty-przyjazni-okladka-mala.webp`,
    inside: [
      "jak pomóc dziecku dołączyć do zabawy, która już trwa",
      "jak dziecko może odmówić koleżance, choć boi się, że ona się obrazi",
      "co możecie zrobić od razu, kiedy ktoś krzywdzi je w szkole albo w sieci",
    ],
    pages: guidePages("5-mosty-przyjazni", "Mosty przyjaźni", "„Jak jej odmówię, to się obrazi”"),
  },
  {
    deck: 6,
    title: "Jak pomóc dziecku odkryć, na czym mu zależy?",
    cover: `${P}/6-latarnia-marzen-okladka-mala.webp`,
    inside: [
      "jak pomóc dziecku, które długo nie może się zdecydować",
      "jaki plan mu się przyda, kiedy ma mnóstwo pomysłów i trudno mu zacząć",
      "co możecie odpowiedzieć, kiedy po raz kolejny pyta „dlaczego?”",
    ],
    pages: guidePages("6-latarnia-marzen", "Latarnia marzeń", "„Ile razy dziecko może zapytać »dlaczego«?”"),
  },
];

/** Zdarzenie otwierające wskazaną talię w karuzeli (z sekcji „Dla kogo”). */
export const OPEN_DECK_EVENT = "rodzinne:open-deck";
