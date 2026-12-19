"use client";

import { useEffect, useRef, useState } from "react";
import FamilyBuyCta from "@/components/rodzinne/FamilyBuyCta";
import {
  CardStack,
  DrawAnnouncer,
  DrawButton,
  PhoneFrame,
  useDraw,
  useInView,
  useReducedMotion,
} from "@/components/rodzinne/draw";
import { familyDecks, parentQuestions } from "@/lib/rodzinne";

const steps = [
  {
    title: "Wybierzcie talię",
    text: "Macie ochotę się powygłupiać? Zacznijcie od Naszej wioski. A może dziś to dzieci wybiorą, dokąd ruszacie?",
  },
  {
    title: "Wylosujcie pytanie",
    text: "Zatrzymajcie karty i przeczytajcie pytanie na głos. Możecie opowiedzieć, co Wam się przydarzyło, puścić wodze wyobraźni albo zastanowić się, co zrobilibyście w takiej sytuacji.",
  },
  {
    title: "Odpowiedzcie też Wy",
    text: "Opowiedzcie dzieciom, czego się baliście w ich wieku, z kim siedzieliście w ławce albo co ostatnio zupełnie Wam nie wyszło. Dajcie się poznać.",
  },
];

/**
 * Fazy pokazu w telefonie:
 * pick → tap (wybór Naszej wioski) → spin (losowanie) → read (zatrzymana karta) → draw (Wasza kolej).
 */
type Phase = "pick" | "tap" | "spin" | "read" | "draw";
const timeline: [Phase, number][] = [
  ["pick", 1600],
  ["tap", 700],
  ["spin", 2200],
  ["read", 3200],
];

function DeckPicker({ tapped }: { tapped: boolean }) {
  return (
    <div className="absolute inset-0 flex flex-col bg-krem px-[6%] pt-[12%] pb-[6%]" aria-hidden="true">
      <p className="text-center font-heading text-[19px] font-bold text-granat">Wybierzcie talię</p>
      <div className="mt-[8%] grid flex-1 grid-cols-2 gap-2.5">
        {familyDecks.map((d, i) => (
          <div
            key={d.num}
            className={`flex flex-col items-center justify-center rounded-2xl px-1 transition-all duration-300 ${
              tapped && i === 0 ? "scale-[0.94] ring-4" : ""
            }`}
            style={{ background: d.light, ["--tw-ring-color" as string]: d.dark }}
          >
            <span className="flex aspect-square w-[58%] items-center justify-center rounded-full bg-[#FBF8F3]">
              <img src={d.illustration} alt="" className="h-auto w-[78%]" loading="lazy" />
            </span>
            <span className="mt-1.5 text-center text-[11px] font-extrabold leading-tight" style={{ color: d.ink }}>
              {d.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HowToPlay() {
  const reduced = useReducedMotion();
  const phoneRef = useRef<HTMLDivElement>(null);
  const inView = useInView(phoneRef, "-15% 0px");
  const [phase, setPhase] = useState<Phase>("pick");
  const [demoKey, setDemoKey] = useState(0);
  const { index, setIndex, running, start, stop, next } = useDraw(parentQuestions.length, inView);
  const startedFor = useRef(-1);
  const timersRef = useRef<number[]>([]);
  const clearTimers = () => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  };
  // Raz zobaczony telefon zostaje „widziany”, żeby przewinięcie w trakcie pokazu go nie przerwało.
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (inView) setSeen(true);
  }, [inView]);

  // Pokaz rusza, gdy telefon pojawi się na ekranie. Przy ograniczonym ruchu od razu tryb losowania.
  useEffect(() => {
    if (reduced) {
      setPhase("draw");
      stop();
      return;
    }
    if (!seen || startedFor.current === demoKey) return;
    startedFor.current = demoKey;

    const timers = timersRef.current;
    let at = 0;
    setPhase("pick");
    setIndex(1);
    stop();
    for (const [p, ms] of timeline) {
      const begin = at;
      timers.push(
        window.setTimeout(() => {
          setPhase(p);
          if (p === "spin") start();
          if (p === "read") {
            stop();
            setIndex(0);
          }
        }, begin)
      );
      at += ms;
    }
    timers.push(
      window.setTimeout(() => {
        setPhase("draw");
        start();
      }, at)
    );
    return () => {
      clearTimers();
      startedFor.current = -1;
    };
  }, [seen, reduced, demoKey, start, stop, setIndex]);

  const activeStep = phase === "pick" || phase === "tap" ? 0 : phase === "spin" ? 1 : phase === "read" ? 2 : -1;
  const isDraw = phase === "draw";
  const toggle = () => (running ? stop() : start());
  const skip = () => {
    clearTimers();
    setPhase("draw");
    start();
  };

  return (
    <section className="border-b border-granat/10 bg-sageLight py-14 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center sm:mb-14">
          <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-burgund sm:text-sm">
            Zasady gry w 3 krokach
          </span>
          <h2 className="font-heading text-[28px] font-bold leading-tight tracking-tight text-granat sm:text-4xl">
            Jak grać w Rodzinne Stopklatki?
          </h2>
        </div>

        <div className="mx-auto grid max-w-4xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <ol className="space-y-8 lg:col-span-7">
            {steps.map((s, i) => {
              const on = activeStep === i;
              return (
                <li key={s.title} className="flex items-start gap-4 sm:gap-5" aria-current={on ? "step" : undefined}>
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-heading text-xl font-bold shadow-md transition-all duration-300 sm:h-14 sm:w-14 sm:text-2xl ${
                      on ? "scale-110 bg-burgund text-krem" : "bg-burgund/90 text-krem"
                    }`}
                  >
                    {i + 1}
                  </span>
                  <div className="pt-1">
                    <h3
                      className={`font-heading text-[22px] font-bold leading-snug transition-colors sm:text-2xl ${
                        on ? "text-burgund" : "text-granat"
                      }`}
                    >
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-[17px] leading-[1.6] text-granat/85">{s.text}</p>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="flex flex-col items-center lg:col-span-5">
            <div ref={phoneRef} className="relative w-full max-w-[224px] sm:max-w-[270px]">
              <PhoneFrame onScreenClick={isDraw ? (reduced ? next : toggle) : undefined}>
                {phase === "pick" || phase === "tap" ? (
                  <DeckPicker tapped={phase === "tap"} />
                ) : (
                  <CardStack questions={parentQuestions} index={index} running={running} />
                )}
                {phase === "read" && (
                  <span className="absolute left-1/2 top-[54%] -translate-x-1/2 whitespace-nowrap rounded-full bg-granat/85 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-krem">
                    Czytamy na głos
                  </span>
                )}
              </PhoneFrame>
            </div>

            <div className="mt-5 flex min-h-[190px] w-full max-w-sm flex-col items-center text-center">
              {isDraw ? (
                <>
                  <p className="font-heading text-2xl font-bold text-granat">Teraz Wasza kolej</p>
                  <p className="mt-1.5 text-[16px] leading-[1.55] text-granat/85">
                    Zatrzymajcie karty. Tym razem niech zacznie ktoś dorosły.
                  </p>
                  <div className="mt-3">
                    <DrawButton running={running} reduced={reduced} onToggle={toggle} onNext={next} />
                  </div>
                  <p className="mt-3 text-[14px] leading-[1.5] text-granat/70">
                    Każdy może powiedzieć „pas”. Jeśli przy pierwszym pytaniu się zagadacie, reszta poczeka.
                  </p>
                  {!running && (
                    <p className="mt-1.5 text-[13px] text-granat/60">
                      Dziecko może przeczytać to pytanie dorosłemu.
                    </p>
                  )}
                  {!reduced && (
                    <button
                      type="button"
                      onClick={() => setDemoKey((k) => k + 1)}
                      className="mt-2 cursor-pointer text-[13px] font-medium text-granat/60 underline underline-offset-4 hover:text-burgund"
                    >
                      Pokaż instrukcję jeszcze raz
                    </button>
                  )}
                </>
              ) : (
                <>
                  <p className="text-[13px] font-bold uppercase tracking-wider text-granat/60">
                    Tak to wygląda w aplikacji · krok {activeStep + 1} z 3
                  </p>
                  <button
                    type="button"
                    onClick={skip}
                    className="mt-3 cursor-pointer text-[14px] font-semibold text-burgund underline underline-offset-4"
                  >
                    Przejdź do losowania
                  </button>
                </>
              )}
            </div>
            {isDraw && <DrawAnnouncer question={parentQuestions[index]} running={running} />}
          </div>
        </div>

        <FamilyBuyCta source="jak_grac" mobileOnly className="mt-10" />
      </div>
    </section>
  );
}
