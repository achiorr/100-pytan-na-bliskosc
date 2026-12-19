"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import QuestionCard from "@/components/rodzinne/QuestionCard";
import FamilyBuyCta from "@/components/rodzinne/FamilyBuyCta";
import { carouselQuestions, familyDecks, OPEN_DECK_EVENT } from "@/lib/rodzinne";

const total = familyDecks.length;

export default function DeckCarousel() {
  const [active, setActive] = useState(0);
  const touchX = useRef<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  const go = useCallback((i: number) => setActive(((i % total) + total) % total), []);
  const prev = () => go(active - 1);
  const next = () => go(active + 1);

  // Otwieranie slajdu z sekcji „Dla kogo”.
  useEffect(() => {
    const onOpen = (e: Event) => {
      // Na telefonie karuzela jest schowana; talię otwiera wtedy sekcja obszarów.
      if (!window.matchMedia("(min-width: 1024px)").matches) return;
      const i = (e as CustomEvent<number>).detail;
      if (typeof i === "number") go(i);
      sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    window.addEventListener(OPEN_DECK_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_DECK_EVENT, onOpen);
  }, [go]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return;
    const d = touchX.current - e.changedTouches[0].clientX;
    if (d > 45) next();
    if (d < -45) prev();
    touchX.current = null;
  };

  const deck = familyDecks[active];
  const prevDeck = familyDecks[(active - 1 + total) % total];
  const nextDeck = familyDecks[(active + 1) % total];

  return (
    <section
      id="talie"
      ref={sectionRef}
      aria-roledescription="karuzela"
      aria-label="Talie Rodzinnych Stopklatek"
      className="hidden scroll-mt-16 overflow-hidden border-b border-granat/10 bg-krem py-14 sm:py-20 lg:block"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-burgund sm:text-sm">
            6 talii · 24 obszary · 860 pytań
          </span>
          <h2 className="font-heading text-[28px] font-bold leading-tight tracking-tight text-granat sm:text-4xl">
            Dokąd dziś ruszacie?
          </h2>
          <p className="mt-3 text-[17px] leading-[1.6] text-granat/80 sm:text-lg">
            Przesuwajcie karty i zajrzyjcie do każdej talii. Zobaczcie, przy którym pytaniu od razu macie ochotę coś
            sobie opowiedzieć.
          </p>
        </div>

        {/* Numerowane nazwy talii */}
        <div
          role="tablist"
          aria-label="Wybierz talię"
          className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0"
        >
          {familyDecks.map((d, i) => {
            const on = i === active;
            return (
              <button
                key={d.num}
                type="button"
                role="tab"
                aria-selected={on}
                aria-controls="talia-panel"
                onClick={() => go(i)}
                className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-2 text-sm font-semibold transition-all duration-200 ${
                  on ? "border-transparent shadow-md" : "border-granat/15 bg-krem text-granat/75 hover:text-granat"
                }`}
                style={on ? { background: d.dark, color: d.onDark } : undefined}
              >
                <span className="mr-1.5 font-mono text-[11px] opacity-80">{d.num}</span>
                {d.name}
              </button>
            );
          })}
        </div>

        {/* Scena: duża karta i fragmenty sąsiednich okładek */}
        <div
          tabIndex={0}
          onKeyDown={onKeyDown}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          aria-label="Karty talii. Strzałki w lewo i w prawo zmieniają talię."
          className="relative mx-auto flex max-w-3xl items-center justify-center rounded-3xl py-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-granat/40"
        >
          <button
            type="button"
            onClick={prev}
            aria-label={`Poprzednia talia: ${prevDeck.name}`}
            className="absolute left-0 top-1/2 z-10 w-[22%] max-w-[180px] -translate-x-[45%] -translate-y-1/2 cursor-pointer overflow-hidden rounded-2xl opacity-55 shadow-md transition-opacity hover:opacity-90 sm:-translate-x-[10%] md:translate-x-0"
          >
            <img src={prevDeck.cover} alt="" width={540} height={960} className="block h-auto w-full" />
          </button>

          <div
            id="talia-panel"
            role="tabpanel"
            aria-live="polite"
            className="relative z-20 w-[72%] max-w-[330px] overflow-hidden rounded-[28px] shadow-2xl shadow-granat/25 ring-1 ring-granat/10"
          >
            <div
              className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{ transform: `translateX(-${active * 100}%)` }}
            >
              {carouselQuestions.map((q, i) => (
                <div key={q.id} className="w-full shrink-0" aria-hidden={i !== active}>
                  <QuestionCard question={q} hidden={i !== active} showHint={false} eager={i < 2} />
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label={`Następna talia: ${nextDeck.name}`}
            className="absolute right-0 top-1/2 z-10 w-[22%] max-w-[180px] translate-x-[45%] -translate-y-1/2 cursor-pointer overflow-hidden rounded-2xl opacity-55 shadow-md transition-opacity hover:opacity-90 sm:translate-x-[10%] md:translate-x-0"
          >
            <img src={nextDeck.cover} alt="" width={540} height={960} className="block h-auto w-full" />
          </button>
        </div>

        {/* Opis aktywnej talii */}
        <div className="mx-auto mt-8 flex max-w-xl flex-col items-center px-2 text-center">
          <span
            className="mb-2 inline-block rounded-full px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider"
            style={{ background: deck.chapter, color: deck.ink }}
          >
            Talia {deck.num} z 06
          </span>
          <h3 className="font-heading text-2xl font-bold tracking-tight text-granat sm:text-3xl">{deck.name}</h3>
          <p className="mt-1 text-[15px] font-bold" style={{ color: deck.ink }}>
            {deck.cards} kart
          </p>
          <p className="mt-2.5 min-h-[5.5em] text-[17px] leading-relaxed text-granat/85 sm:text-lg">{deck.desc}</p>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              aria-label="Poprzednia talia"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-granat/15 text-granat/70 transition-colors hover:border-burgund hover:text-burgund"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-1.5">
              {familyDecks.map((d, i) => (
                <button
                  key={d.num}
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Talia ${d.num}: ${d.name}`}
                  aria-current={i === active}
                  className="flex h-6 cursor-pointer items-center"
                >
                  <span
                    className={`block h-2.5 rounded-full transition-all duration-300 ${
                      i === active ? "w-8" : "w-2.5 bg-granat/25"
                    }`}
                    style={i === active ? { background: d.dark } : undefined}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={next}
              aria-label="Następna talia"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-granat/15 text-granat/70 transition-colors hover:border-burgund hover:text-burgund"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <FamilyBuyCta source="talie" className="mt-12 sm:mt-14" />
      </div>
    </section>
  );
}
