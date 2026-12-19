"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "@/components/rodzinne/draw";
import { VILLAGE_FIRST_FRAME, VILLAGE_FPS, villageDeck } from "@/lib/rodzinne-wioska";

/** Ile czasu karta z restauracją dla smoków stoi nieruchomo, zanim ruszy losowanie. */
const FIRST_CARD_MS = 2600;

const LAST_FRAME = villageDeck.length;
const timeOf = (frame: number) => (frame + 0.5) / VILLAGE_FPS;

/**
 * Cała talia „Nasza wioska” jako film: 131 klatek, jedna karta na klatkę.
 * Zatrzymanie filmu to wylosowanie pytania. Numer klatki mówi, które pytanie
 * jest na ekranie, więc ogłaszamy je czytnikom i pokazujemy obszar.
 */
export function useVillageVideo(reduced: boolean) {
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

  // Chwilę po pojawieniu się telefonu na ekranie losowanie rusza samo (bez tego przy ograniczonym ruchu).
  const autoStarted = useRef(false);
  useEffect(() => {
    if (reduced || !inView || autoStarted.current) return;
    const t = window.setTimeout(() => {
      autoStarted.current = true;
      if (!touched.current) setRunning(true);
    }, FIRST_CARD_MS);
    return () => window.clearTimeout(t);
  }, [reduced, inView]);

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
