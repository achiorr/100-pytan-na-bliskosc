import { FlaskConical, Heart, Home, MessageCircle } from "lucide-react";
import FamilyBuyCta from "@/components/rodzinne/FamilyBuyCta";
import GuidePreview from "@/components/rodzinne/GuidePreview";
import { familyDecks, guides, nbsp } from "@/lib/rodzinne";

const common = [
  {
    icon: Home,
    title: "Sytuacje, które znacie z domu",
    text: "Córka stoi w kurtce w przedpokoju i mówi, że jednak nie idzie na basen. Od takich scen zaczynamy większość rozdziałów.",
  },
  {
    icon: MessageCircle,
    title: "Zdania, od których możecie zacząć",
    text: "Na przykład: „Zastanawiam się, czy nie jest ci przykro po tych zawodach. Nie musimy teraz o tym rozmawiać. Zajrzę do ciebie wieczorem”.",
  },
  {
    icon: FlaskConical,
    title: "Badania opisane prostym językiem",
    text: "Opowiadamy, co sprawdzili badacze, i podajemy źródła. Jeśli wyniki nie są jednoznaczne, też o tym piszemy.",
  },
  {
    icon: Heart,
    title: "Chwila tylko dla Was",
    text: "Co się z Wami dzieje, kiedy dziecko płacze, boi się albo po dwóch wyjściach odkłada wymarzone łyżwy? W każdym przewodniku jest o tym osobny rozdział.",
  },
];

/** 06 • Sześć przewodników dla rodziców: okładki, konkretne sytuacje i podgląd stron. */
export default function FamilyGuides() {
  return (
    <section
      id="przewodniki"
      aria-labelledby="przewodniki-title"
      className="scroll-mt-16 border-b border-granat/10 bg-white py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-12">
          <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-burgund sm:text-sm">
            Dla Was, rodziców
          </span>
          <h2
            id="przewodniki-title"
            className="font-heading text-[28px] font-bold leading-tight tracking-tight text-granat sm:text-4xl"
          >
            Do każdej talii dostajecie przewodnik
          </h2>
          <p className="mt-3 text-[17px] leading-[1.6] text-granat/80 sm:text-lg">
            {nbsp(
              "Czasem dziecko odpowie „nie wiem”, a czasem powie coś, co trudno Wam usłyszeć. W sześciu przewodnikach pokazujemy, jak możecie wtedy z nim rozmawiać. Przydadzą się Wam także w dni, kiedy w ogóle nie gracie.",
            )}
          </p>
        </div>

        <p aria-hidden="true" className="-mt-4 mb-4 text-center text-[13px] font-medium text-granat/60 md:hidden">
          Przesuńcie w bok →
        </p>
        <ul className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {guides.map((g) => {
            const deck = familyDecks[g.deck - 1];
            return (
              <li
                key={g.deck}
                className="grid w-[86%] shrink-0 snap-start grid-cols-[88px_1fr] grid-rows-[auto_1fr] gap-x-4 rounded-3xl p-5 sm:grid-cols-[120px_1fr] sm:gap-x-5 sm:p-6 md:w-auto"
                style={{ background: deck.light }}
              >
                <img
                  src={g.cover}
                  alt={`Okładka przewodnika do talii ${deck.name}`}
                  width={360}
                  height={710}
                  loading="lazy"
                  className="h-auto w-full rounded-lg shadow-lg ring-1 ring-granat/10 sm:row-span-2"
                />
                <div>
                  <p className="text-[12px] font-bold uppercase tracking-[0.12em]" style={{ color: deck.ink }}>
                    {deck.name}
                  </p>
                  <h3 className="mt-1.5 text-balance font-heading text-[20px] font-bold leading-snug text-granat sm:text-[22px]">
                    {nbsp(g.title)}
                  </h3>
                </div>
                <div className="col-span-2 mt-4 flex flex-col sm:col-span-1 sm:col-start-2">
                  <p className="text-[15px] font-semibold text-granat">Dowiecie się między innymi:</p>
                  <ul className="mt-2 space-y-2 text-[16px] leading-[1.5] text-granat/90">
                    {g.inside.map((t) => (
                      <li key={t} className="flex gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ background: deck.dark }}
                        />
                        <span>{nbsp(t)}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-5">
                    <GuidePreview name={deck.name} pages={g.pages} />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <h3 className="mt-12 text-center font-heading text-[24px] font-bold leading-snug text-granat sm:mt-16 sm:text-[28px]">
          Co znajdziecie w każdym z nich?
        </h3>
        <ul className="mt-7 grid grid-cols-1 gap-x-10 gap-y-7 sm:mt-9 md:grid-cols-2">
          {common.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-4">
              <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-burgund/10 text-burgund">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <h4 className="font-heading text-[19px] font-bold leading-snug text-granat sm:text-[21px]">{title}</h4>
                <p className="mt-1 text-[16px] leading-[1.6] text-granat/85 sm:text-[17px]">{nbsp(text)}</p>
              </div>
            </li>
          ))}
        </ul>

        <p className="mx-auto mt-10 max-w-2xl rounded-2xl bg-kremDim px-5 py-4 text-center text-[16px] leading-[1.6] text-granat sm:text-[17px]">
          {nbsp(
            "Przewodniki to pliki PDF, które wygodnie przeczytacie na telefonie. Na początku podpowiadamy, od której strony zacząć, a na końcu piszemy, kiedy warto porozmawiać z psychologiem albo lekarzem.",
          )}
        </p>

        <FamilyBuyCta source="przewodniki" className="mt-9" />
      </div>
    </section>
  );
}
