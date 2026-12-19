"use client";

import { useEffect, useRef, useState } from "react";
import { Shuffle } from "lucide-react";
import QuestionCard from "@/components/rodzinne/QuestionCard";
import FamilyBuyCta from "@/components/rodzinne/FamilyBuyCta";
import { areas, familyDecks, OPEN_DECK_EVENT, type FamilyDeck } from "@/lib/rodzinne";
import { areaCounts, areaSamples } from "@/lib/rodzinne-obszary";

/** 32 pytania, 35 pytań, 22 pytania… */
function pytania(n: number) {
  const d = n % 10;
  const dd = n % 100;
  return d >= 2 && d <= 4 && (dd < 12 || dd > 14) ? `${n} pytania` : `${n} pytań`;
}

const areaIdsOf = (deck: FamilyDeck) => [1, 2, 3, 4].map((k) => `${deck.n}.${k}`);

function SamplePanel({ areaId, sample, onNext }: { areaId: string; sample: number; onNext: () => void }) {
  const area = areas[areaId];
  const deck = familyDecks[Number(areaId.split(".")[0]) - 1];
  const list = areaSamples[areaId];
  const question = list[sample % list.length];

  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-[200px] overflow-hidden rounded-[26px] shadow-xl shadow-granat/15 ring-1 ring-granat/10 sm:w-[260px]">
        <QuestionCard question={question} showHint={false} />
      </div>
      <p className="mt-5 text-[12px] font-bold uppercase tracking-[0.16em]" style={{ color: deck.ink }}>
        {deck.name} · {pytania(areaCounts[areaId])}
      </p>
      <p className="mt-1 max-w-xs font-heading text-[20px] font-bold leading-snug text-granat">{area.name}</p>
      <button
        type="button"
        onClick={onNext}
        className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-granat/20 bg-white px-5 py-2 text-[14px] font-semibold text-granat transition-colors hover:border-granat/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-granat"
      >
        <Shuffle aria-hidden="true" className="h-4 w-4" />
        Inne pytanie z tego obszaru
      </button>
      {deck.n === 1 && (
        <p className="mt-3 max-w-xs text-[13.5px] leading-[1.5] text-granat/70">
          Ten obszar jest w darmowej talii. Wszystkie jego pytania wylosujecie w telefonie na górze strony.
        </p>
      )}
    </div>
  );
}

function AreaTile({
  id,
  deck,
  on,
  onPick,
}: {
  id: string;
  deck: FamilyDeck;
  on: boolean;
  onPick: (id: string) => void;
}) {
  const a = areas[id];
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onPick(id)}
      className={`flex min-h-11 cursor-pointer flex-col items-start gap-2 rounded-2xl border-2 bg-white/80 p-2.5 text-left transition-all duration-150 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-granat ${
        on ? "shadow-md" : "border-transparent"
      }`}
      style={on ? { borderColor: deck.dark, background: "#fff" } : undefined}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FBF8F3] ring-1 ring-granat/5">
        <img src={a.icon} alt="" width={160} height={160} loading="lazy" className="h-7 w-7" />
      </span>
      <span className="text-[13px] font-semibold leading-[1.3] text-granat break-words">{a.name}</span>
      <span className="mt-auto text-[11.5px] font-medium text-granat/60">{pytania(areaCounts[id])}</span>
    </button>
  );
}

export default function AreasMap() {
  const [active, setActive] = useState("1.1");
  const [sample, setSample] = useState(0);

  const pick = (id: string) => {
    setActive(id);
    setSample(0);
  };
  const nextSample = () => setSample((s) => s + 1);
  const deck = familyDecks[Number(active.split(".")[0]) - 1];
  const pickDeck = (d: FamilyDeck) => pick(`${d.n}.1`);
  const sectionRef = useRef<HTMLElement>(null);

  // Na telefonie karuzela talii jest schowana, więc odnośniki z „Kiedy się przydadzą”
  // otwierają talię tutaj. Na komputerze obsługuje je karuzela.
  useEffect(() => {
    const onOpen = (e: Event) => {
      const i = (e as CustomEvent<number>).detail;
      if (typeof i !== "number") return;
      setActive(`${i + 1}.1`);
      setSample(0);
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener(OPEN_DECK_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_DECK_EVENT, onOpen);
  }, []);

  return (
    <section
      id="obszary"
      ref={sectionRef}
      aria-labelledby="obszary-title"
      className="scroll-mt-16 border-b border-granat/10 bg-white py-12 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-7 max-w-2xl text-center sm:mb-12">
          <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-burgund sm:text-sm">
            Co ćwiczycie, kiedy rozmawiacie
          </span>
          <h2 id="obszary-title" className="font-heading text-[28px] font-bold leading-tight tracking-tight text-granat sm:text-4xl">
            24 obszary, w których dziecko rośnie
          </h2>
          <p className="mt-3 text-[17px] leading-[1.6] text-granat/80 sm:text-lg">
            Każda talia ma cztery obszary, a każdy obszar to od 30 do 40 pytań. W zależności od tego, czego
            potrzebuje w rozwoju Twoje dziecko, możesz wybrać talię, która je w tym wesprze. Raz zaczynacie od zabawy,
            raz od wspomnienia, raz od „a co byś zrobił, gdyby…”. Wybierzcie obszar i zobaczcie, jak brzmi pytanie.
          </p>
        </div>

        {/* Telefon: wybór talii, jej cztery obszary i przykład */}
        <div className="lg:hidden">
          <div
            role="group"
            aria-label="Wybierz talię"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-3 [scrollbar-width:none]"
          >
            {familyDecks.map((d) => {
              const on = d.n === deck.n;
              return (
                <button
                  key={d.num}
                  type="button"
                  aria-pressed={on}
                  onClick={() => pickDeck(d)}
                  className="flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border py-1 pl-1 pr-3.5 text-[14px] font-semibold transition-colors"
                  style={
                    on
                      ? { background: d.dark, color: d.onDark, borderColor: d.dark }
                      : { background: d.light, color: d.ink, borderColor: "transparent" }
                  }
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
                    <img src={d.illustration} alt="" width={480} height={420} loading="lazy" className="h-5 w-auto" />
                  </span>
                  {d.name}
                  {d.n === 1 && <span className="text-[10.5px] font-bold uppercase tracking-wider opacity-85">gratis</span>}
                </button>
              );
            })}
          </div>

          <div className="rounded-3xl p-3" style={{ background: deck.light }}>
            <div className="mb-3 flex items-start gap-3 px-1 pt-1">
              <img
                src={deck.illustration}
                alt=""
                width={480}
                height={420}
                loading="lazy"
                className="mt-0.5 h-11 w-auto shrink-0"
              />
              <div>
                <h3 className="font-heading text-[21px] font-bold leading-tight" style={{ color: deck.ink }}>
                  {deck.name}
                </h3>
                <p className="mt-0.5 text-[12px] font-bold uppercase tracking-[0.12em]" style={{ color: deck.ink }}>
                  Talia {deck.num} z 06 · {deck.cards} kart{deck.n === 1 ? " · gratis" : ""}
                </p>
              </div>
            </div>
            <p className="mb-1.5 px-1 text-[16px] font-semibold leading-snug" style={{ color: deck.ink }}>
              {deck.about}
            </p>
            <p className="mb-3.5 px-1 text-[15px] leading-[1.55] text-granat/85">{deck.desc}</p>
            <div className="grid grid-cols-2 gap-2">
              {areaIdsOf(deck).map((id) => (
                <AreaTile key={id} id={id} deck={deck} on={id === active} onPick={pick} />
              ))}
            </div>
            <div aria-live="polite" className="mt-3 rounded-2xl bg-white/70 px-3 py-6">
              <SamplePanel areaId={active} sample={sample} onNext={nextSample} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Mapa obszarów */}
          <ol className="hidden space-y-4 lg:col-span-8 lg:block">
            {familyDecks.map((deck) => (
              <li key={deck.num}>
                <div
                  className="rounded-3xl p-3 sm:p-4"
                  style={{ background: deck.light }}
                >
                  <div className="mb-3 flex items-center gap-3 px-1">
                    <img
                      src={deck.illustration}
                      alt=""
                      width={480}
                      height={420}
                      loading="lazy"
                      className="h-9 w-auto shrink-0"
                    />
                    <div>
                      <h3 className="font-heading text-[18px] font-bold leading-tight" style={{ color: deck.ink }}>
                        <span className="mr-1.5 font-mono text-[12px] font-semibold opacity-75">{deck.num}</span>
                        {deck.name}
                      </h3>
                      <p className="mt-0.5 text-[14px] leading-snug text-granat/80">{deck.about}</p>
                    </div>
                    {deck.n === 1 && (
                      <span className="ml-auto shrink-0 rounded-full bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#8E2E0F]">
                        Gratis
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {areaIdsOf(deck).map((id) => {
                      return <AreaTile key={id} id={id} deck={deck} on={id === active} onPick={pick} />;
                    })}
                  </div>

                </div>
              </li>
            ))}
          </ol>

          {/* Przykładowe pytanie (komputer) */}
          <div id="obszar-przyklad" aria-live="polite" className="hidden lg:col-span-4 lg:block">
            <div className="sticky top-24">
              <SamplePanel areaId={active} sample={sample} onNext={nextSample} />
            </div>
          </div>
        </div>
        <FamilyBuyCta source="talie" className="mt-8 lg:mt-12" />
      </div>
    </section>
  );
}
