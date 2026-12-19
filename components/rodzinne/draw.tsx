"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import QuestionCard from "@/components/rodzinne/QuestionCard";
import { deckOf, type Question } from "@/lib/rodzinne";

/** Czy odbiorca prosi o ograniczenie ruchu. */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** Czy element jest (prawie) na ekranie. */
export function useInView<T extends Element>(ref: RefObject<T | null>, rootMargin = "0px") {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver((entries) => setInView(entries.some((e) => e.isIntersecting)), {
      rootMargin,
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
  return inView;
}

const TICK_MS = 150;

/**
 * Losowanie kart: przewijanie po kolei, zatrzymanie na jednej z nich.
 * Przewijanie wstrzymuje się, gdy telefon jest poza ekranem.
 */
export function useDraw(count: number, active: boolean) {
  const [index, setIndex] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running || !active) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), TICK_MS);
    return () => window.clearInterval(id);
  }, [running, active, count]);

  const start = useCallback(() => setRunning(true), []);
  const stop = useCallback(() => setRunning(false), []);
  const next = useCallback(() => setIndex((i) => (i + 1) % count), [count]);

  return { index, setIndex, running, start, stop, next };
}

/** Ramka telefonu w stylu strony dla par. */
export function PhoneFrame({
  children,
  className = "",
  onScreenClick,
  screenLabel,
}: {
  children: ReactNode;
  className?: string;
  onScreenClick?: () => void;
  screenLabel?: string;
}) {
  return (
    <div
      className={`relative rounded-[38px] sm:rounded-[44px] bg-granat p-2 sm:p-2.5 shadow-2xl shadow-granat/30 ring-1 ring-white/10 ${className}`}
    >
      <div className="pointer-events-none absolute left-1/2 top-[7px] z-30 h-1 w-12 -translate-x-1/2 rounded-full bg-white/20" />
      <div
        onClick={onScreenClick}
        aria-label={screenLabel}
        {...(onScreenClick && screenLabel
          ? {
              role: "button",
              tabIndex: 0,
              onKeyDown: (e: KeyboardEvent) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onScreenClick();
                }
              },
            }
          : {})}
        className={`relative aspect-[9/16] w-full overflow-hidden rounded-[30px] sm:rounded-[34px] bg-krem ${
          onScreenClick ? "cursor-pointer" : ""
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/** Wszystkie karty ułożone jedna na drugiej; widoczna tylko aktywna. */
export function CardStack({ questions, index, running }: { questions: Question[]; index: number; running: boolean }) {
  return (
    <>
      {questions.map((q, i) => (
        <div
          key={q.id}
          className={`absolute inset-0 ${i === index ? "opacity-100" : "opacity-0"}`}
          aria-hidden={i !== index || running}
        >
          <QuestionCard question={q} hidden={i !== index || running} eager={i < 2} />
        </div>
      ))}
    </>
  );
}

/** Komunikat dla czytników ekranu o wylosowanym pytaniu. */
export function DrawAnnouncer({ question, running }: { question: Question; running: boolean }) {
  return (
    <p className="sr-only" aria-live="polite">
      {running ? "" : `Wylosowane pytanie z talii ${deckOf(question).name}: ${question.text}`}
    </p>
  );
}

/** Przycisk Zatrzymaj / Losuj dalej, a przy ograniczonym ruchu — Pokaż inne. */
export function DrawButton({
  running,
  reduced,
  onToggle,
  onNext,
  variant = "light",
}: {
  running: boolean;
  reduced: boolean;
  onToggle: () => void;
  onNext: () => void;
  variant?: "light" | "dark";
}) {
  const base =
    "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[15px] font-semibold transition-all duration-150 active:scale-[0.97] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2";
  const look =
    variant === "dark"
      ? "bg-krem text-granat hover:bg-white focus-visible:outline-krem"
      : "bg-granat text-krem hover:bg-burgund focus-visible:outline-granat";

  if (reduced) {
    return (
      <button type="button" onClick={onNext} className={`${base} ${look}`}>
        Pokaż inne
      </button>
    );
  }
  return (
    <button type="button" onClick={onToggle} className={`${base} ${look}`}>
      <span
        aria-hidden="true"
        className={`h-2 w-2 rounded-full ${running ? "bg-emerald-400 animate-pulse" : "bg-burgund"}`}
      />
      {running ? "Zatrzymaj" : "Losuj dalej"}
    </button>
  );
}
