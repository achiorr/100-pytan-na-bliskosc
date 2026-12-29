import { BookOpen, Layers, MessageCircleHeart, Sparkles } from "lucide-react";
import FamilyBuyCta from "@/components/rodzinne/FamilyBuyCta";
import QuestionCard from "@/components/rodzinne/QuestionCard";
import { PhoneFrame } from "@/components/rodzinne/draw";
import { carouselQuestions, familyDecks, guides } from "@/lib/rodzinne";

/** Telefon z kartą i okładki przewodników obok — bez sugerowania pudełka z kartami. */
function SetVisual() {
  // Od tylnej do przedniej okładki.
  const fan = [
    { guide: guides[3], cls: "left-[66%] top-[42%] rotate-[13deg]" },
    { guide: guides[4], cls: "left-[53%] top-[47%] rotate-[7deg]" },
    { guide: guides[2], cls: "left-[39%] top-1/2 rotate-[1deg]" },
  ];
  return (
    <div
      className="relative mx-auto flex h-[330px] w-full max-w-[400px] items-center justify-center sm:h-[380px]"
      aria-hidden="true"
    >
      {fan.map(({ guide, cls }) => (
        <img
          key={guide.deck}
          src={guide.cover}
          alt=""
          width={360}
          height={710}
          loading="lazy"
          className={`absolute h-auto w-[116px] -translate-y-1/2 rounded-lg shadow-xl ring-1 ring-granat/10 sm:w-[140px] ${cls}`}
        />
      ))}
      <span className="absolute bottom-1 right-2 z-20 rounded-full bg-burgund px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-krem shadow-md sm:right-4">
        6 przewodników PDF
      </span>
      {/* Telefon z kartą */}
      <div className="absolute left-[2%] top-[55%] z-10 w-[150px] -translate-y-1/2 -rotate-[4deg] sm:w-[180px]">
        <PhoneFrame>
          <QuestionCard question={carouselQuestions[2]} hidden />
        </PhoneFrame>
      </div>
    </div>
  );
}

const benefits = [
  {
    icon: Layers,
    title: "6 wirtualnych talii",
    body: (
      <p>
        Ponad 800 pytań do wspólnej zabawy i rozmów. Możesz zagrać sam na sam z dzieckiem, kiedy czekacie razem na
        tramwaj albo siedzicie w poczekalni, albo całą rodziną, kiedy jedziecie samochodem.
      </p>
    ),
  },
  {
    icon: Sparkles,
    title: "24 obszary tematyczne",
    body: (
      <p>
        W każdej talii przeplatają się cztery tematy. Mała ilustracja na karcie podpowiada, czego dotyczy pytanie.
        W przewodniku do talii znajdziecie tę samą ikonę i opis tego, co możecie przy okazji ćwiczyć.
      </p>
    ),
  },
  {
    icon: BookOpen,
    title: "6 przewodników dla rodziców",
    body: (
      <>
        <p>
          Do każdej talii dostajecie przewodnik PDF. Pokazujemy w nim, co możecie powiedzieć i zrobić, kiedy dziecko
          się złości, boi się spróbować, porównuje się z innymi albo pokłóci się z przyjacielem.
        </p>
        <p>
          <a
            href="#przewodniki"
            className="font-semibold text-burgund underline decoration-burgund/40 underline-offset-4 transition-colors hover:decoration-burgund"
          >
            Zobaczcie, co w nich jest
          </a>
        </p>
      </>
    ),
  },
  {
    icon: MessageCircleHeart,
    title: "Jedna karta wystarczy, żeby zacząć",
    body: (
      <p>
        Możecie wylosować pytanie przy kolacji, w poczekalni albo przed snem. Telefon przyda Wam się na początku.
        Potem możecie go odłożyć.
      </p>
    ),
  },
];

export default function FamilyOffer() {
  return (
    <section id="zestaw" className="scroll-mt-16 border-b border-granat/10 bg-rozLight py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-16">
          <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-burgund sm:text-sm">
            Cały zestaw
          </span>
          <h2 className="font-heading text-[28px] font-bold leading-tight tracking-tight text-granat sm:text-4xl lg:text-5xl">
            Rodzinne Stopklatki w Waszym telefonie
          </h2>
        </div>

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Korzyści i podgląd */}
          <div className="lg:col-span-7">
            <ul className="space-y-7">
              {benefits.map(({ icon: Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-burgund/10 text-burgund">
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-[20px] font-bold leading-snug text-granat sm:text-[22px]">
                      {title}
                    </h3>
                    <div className="mt-1.5 space-y-2 text-[17px] leading-[1.6] text-granat/85">{body}</div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <SetVisual />
            </div>
          </div>

          {/* Karta zakupu */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            <div className="rounded-3xl border-2 border-granat/15 bg-krem p-6 shadow-xl sm:p-8">
              <h3 className="font-heading text-[26px] font-bold leading-tight text-granat">
                Zestaw Rodzinnych Stopklatek
              </h3>
              <ul className="mt-5 divide-y divide-granat/10 text-[16px] text-granat">
                {familyDecks.map((d) => (
                  <li key={d.num} className="flex items-center justify-between gap-3 py-2.5">
                    <span className="flex items-center gap-3">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                        style={{ background: d.chapter }}
                      >
                        <img src={d.illustration} alt="" className="h-auto w-[78%]" loading="lazy" />
                      </span>
                      <span className="font-semibold">{d.name}</span>
                    </span>
                    <span className="whitespace-nowrap text-granat/70">{d.cards} kart</span>
                  </li>
                ))}
                <li className="flex items-center justify-between gap-3 py-2.5">
                  <span className="flex items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-burgund/10 text-burgund">
                      <BookOpen className="h-4 w-4" />
                    </span>
                    <span className="font-semibold">6 przewodników dla rodziców</span>
                  </span>
                  <span className="whitespace-nowrap text-granat/70">PDF</span>
                </li>
              </ul>
              <p className="mt-5 rounded-2xl bg-kremDim px-4 py-3 text-center text-[16px] font-bold text-granat">
                Razem 860 kart i 6 przewodników dla rodziców.
              </p>
              <FamilyBuyCta source="zestaw" hideUntilReady className="mt-6" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
