"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import FamilyBuyCta from "@/components/rodzinne/FamilyBuyCta";
import { DrawButton, PhoneFrame, useInView, useReducedMotion } from "@/components/rodzinne/draw";
import { areaOf, familyDecks } from "@/lib/rodzinne";
import {
  VILLAGE_FIRST_FRAME,
  VILLAGE_FPS,
  VILLAGE_INTRO,
  VILLAGE_POSTER,
  VILLAGE_VIDEO,
  villageDeck,
} from "@/lib/rodzinne-wioska";

/** Ile czasu karta z restauracją dla smoków stoi nieruchomo, zanim ruszy losowanie. */
const FIRST_CARD_MS = 2600;

// Wachlarz okładek za telefonem: trzy po lewej, trzy po prawej.
const fan = [
  { deck: 3, cls: "-translate-x-[118%] -rotate-[12deg] scale-[0.82] z-10" },
  { deck: 2, cls: "-translate-x-[92%] -rotate-[7deg] scale-[0.88] z-[15]" },
  { deck: 1, cls: "-translate-x-[64%] -rotate-[3deg] scale-[0.94] z-20" },
  { deck: 4, cls: "-translate-x-[36%] rotate-[3deg] scale-[0.94] z-20" },
  { deck: 5, cls: "-translate-x-[8%] rotate-[7deg] scale-[0.88] z-[15]" },
  { deck: 6, cls: "translate-x-[18%] rotate-[12deg] scale-[0.82] z-10" },
];

const LAST_FRAME = villageDeck.length;
const timeOf = (frame: number) => (frame + 0.5) / VILLAGE_FPS;

/**
 * Cała talia „Nasza wioska” jako film: 131 klatek, jedna karta na klatkę.
 * Zatrzymanie filmu to wylosowanie pytania. Numer klatki mówi, które pytanie
 * jest na ekranie, więc ogłaszamy je czytnikom i pokazujemy obszar.
 */
function useVillageVideo(reduced: boolean) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const inView = useInView(phoneRef);
  const [running, setRunning] = useState(false);
  const [frame, setFrame] = useState(VILLAGE_FIRST_FRAME);
  const touched = useRef(false);

  // Start od restauracji dla smoków.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const seek = () => {
      if (!touched.current) v.currentTime = timeOf(VILLAGE_FIRST_FRAME);
    };
    if (v.readyState >= 1) seek();
    else v.addEventListener("loadedmetadata", seek, { once: true });
  }, []);

  // Po chwili losowanie rusza samo (bez tego przy ograniczonym ruchu).
  useEffect(() => {
    if (reduced) return;
    const t = window.setTimeout(() => {
      if (!touched.current) setRunning(true);
    }, FIRST_CARD_MS);
    return () => window.clearTimeout(t);
  }, [reduced]);

  // Odtwarzanie tylko wtedy, gdy telefon jest na ekranie.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (running && inView) {
      v.play().catch(() => setRunning(false));
    } else if (!v.paused) {
      v.pause();
    }
  }, [running, inView]);

  const stop = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    const f = Math.min(LAST_FRAME, Math.max(0, Math.floor(v.currentTime * VILLAGE_FPS)));
    // Wyrównanie do środka klatki, żeby obraz i ogłoszony tekst na pewno się zgadzały.
    v.currentTime = timeOf(f);
    setFrame(f);
    setRunning(false);
  }, []);

  const toggle = useCallback(() => {
    touched.current = true;
    if (running) stop();
    else setRunning(true);
  }, [running, stop]);

  const next = useCallback(() => {
    touched.current = true;
    const v = videoRef.current;
    let f = frame;
    while (f === frame) f = 1 + Math.floor(Math.random() * LAST_FRAME);
    if (v) v.currentTime = timeOf(f);
    setFrame(f);
  }, [frame]);

  return { videoRef, phoneRef, running, frame, toggle, next };
}

export default function FamilyHero() {
  const reduced = useReducedMotion();
  const { videoRef, phoneRef, running, frame, toggle, next } = useVillageVideo(reduced);
  const question = frame > 0 ? villageDeck[frame - 1] : null;
  const area = question ? areaOf(question) : null;

  return (
    <section className="relative overflow-hidden border-b border-granat/10 bg-krem pt-5 pb-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-y-3 sm:gap-y-6 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_auto_auto_1fr] lg:gap-x-12">
          {/* Nazwa, podtytuł, korzyść */}
          <div className="text-center lg:col-span-6 lg:col-start-7 lg:row-start-2 lg:text-left">
            <h1 className="font-heading text-[34px] leading-[1.05] font-bold tracking-tight text-granat min-[400px]:text-[38px] sm:text-6xl">
              Rodzinne Stopklatki
            </h1>
            <p className="mt-1.5 font-heading text-[19px] italic text-burgund sm:mt-3 sm:text-[26px]">
              Małe rozmowy, wielkie rzeczy.
            </p>
            <p className="mx-auto mt-2.5 max-w-[22rem] text-[16px] font-semibold leading-[1.45] text-granat sm:mt-4 sm:max-w-md sm:text-xl lg:mx-0">
              Gra, która zbliża i rozwija ważne umiejętności społeczne i emocjonalne dzieci.
            </p>
          </div>

          {/* Wiek */}
          <p className="text-center text-[12px] font-semibold uppercase tracking-wider text-granat/60 sm:text-[15px] lg:col-span-6 lg:col-start-7 lg:row-start-4 lg:text-left">
            Dla rodzin z dziećmi w wieku 6–12 lat
          </p>

          {/* Telefon na tle wachlarza talii */}
          <div className="flex flex-col items-center lg:col-span-6 lg:col-start-1 lg:row-span-6 lg:row-start-1">
            <p className="mb-1 inline-flex items-center gap-2 rounded-full bg-[#D9572B] px-3.5 py-1.5 text-[12.5px] font-bold uppercase tracking-[0.12em] text-white shadow-sm sm:mb-3">
              Pierwsza talia gratis
            </p>
            <div className="relative flex h-[420px] w-full max-w-[460px] items-center justify-center sm:h-[560px]">
              {fan.map(({ deck, cls }) => {
                const d = familyDecks[deck - 1];
                return (
                  <div
                    key={d.num}
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-1/2 top-1/2 w-[160px] sm:w-[230px] -translate-y-1/2 overflow-hidden rounded-2xl border-2 border-granat/10 shadow-xl ${cls}`}
                  >
                    <img src={d.cover} alt="" width={540} height={960} className="block h-auto w-full" />
                  </div>
                );
              })}

              {/* Odręczny dopisek ze strzałką */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 right-0 z-40 sm:-top-1 flex flex-col items-center sm:right-2"
              >
                <span className="rotate-3 whitespace-nowrap font-handwriting text-[20px] font-bold text-burgund sm:text-2xl">
                  Wylosujcie pierwsze pytanie
                </span>
                <svg viewBox="0 0 70 50" className="-mt-1 mr-10 h-10 w-12 fill-none stroke-burgund">
                  <path d="M 52 6 Q 26 10 16 38" strokeWidth="2.8" strokeLinecap="round" />
                  <path d="M 14 24 L 16 38 L 30 33" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <div ref={phoneRef} className="relative z-30 w-[212px] sm:w-[268px]">
                <PhoneFrame
                  onScreenClick={reduced ? next : toggle}
                  className="ring-8 ring-krem/80"
                >
                  <video
                    ref={videoRef}
                    src={VILLAGE_VIDEO}
                    poster={VILLAGE_POSTER}
                    muted
                    loop
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </PhoneFrame>
              </div>
            </div>

            <div className="mt-1 flex flex-col items-center gap-2.5">
              <DrawButton running={running} reduced={reduced} onToggle={toggle} onNext={next} />
              <p className="max-w-[19rem] text-center text-[14px] font-medium leading-[1.5] text-granat/70">
                W telefonie jest cała talia „Nasza wioska”, 130 pytań.{" "}
                {reduced
                  ? "Przełączajcie pytania przyciskiem. Kto zaczyna?"
                  : "Dotknijcie ekranu, żeby zatrzymać karty. Kto zaczyna?"}
              </p>
            </div>

            {/* Obszar wylosowanego pytania */}
            <div className="mt-2.5 flex min-h-9 items-center justify-center" aria-hidden="true">
              {!running && area && (
                <span className="inline-flex items-center gap-2 rounded-full border border-granat/10 bg-white py-1 pl-1 pr-3.5 text-[13px] font-semibold text-granat shadow-sm">
                  <img src={area.icon} alt="" width={28} height={28} className="h-7 w-7 rounded-full bg-[#FBF8F3] p-1" />
                  Obszar: {area.name}
                </span>
              )}
            </div>

            <p className="sr-only" aria-live="polite">
              {running
                ? ""
                : question
                  ? `Wylosowane pytanie z talii Nasza wioska, obszar ${area?.name}: ${question.text}`
                  : `Karta tytułowa talii Nasza wioska. ${VILLAGE_INTRO}`}
            </p>
          </div>

          {/* Instrukcja */}
          <p className="mx-auto max-w-md text-center text-[17px] leading-[1.6] text-granat/85 sm:text-lg lg:col-span-6 lg:col-start-7 lg:row-start-3 lg:mx-0 lg:text-left">
            Wybierzcie talię, wylosujcie pytanie i odpowiedzcie na nie po kolei. Dziś to dziecko może zapytać
            pierwsze.
          </p>

          {/* Zakup */}
          <div id="hero-cta" className="lg:col-span-6 lg:col-start-7 lg:row-start-5 lg:mt-2">
            <FamilyBuyCta source="hero" align="start" />
          </div>
        </div>
      </div>
    </section>
  );
}
