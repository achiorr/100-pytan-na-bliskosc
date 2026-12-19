"use client";

import FamilyBuyCta from "@/components/rodzinne/FamilyBuyCta";
import { PhoneFrame, useReducedMotion } from "@/components/rodzinne/draw";
import { useVillageVideo } from "@/components/rodzinne/village";
import { areaOf } from "@/lib/rodzinne";
import { VILLAGE_INTRO, VILLAGE_POSTER, VILLAGE_VIDEO, villageDeck } from "@/lib/rodzinne-wioska";

const steps: { title: string; text: string[] }[] = [
  {
    title: "Wybierzcie talię",
    text: [
      "Macie ochotę się powygłupiać? Zacznijcie od „Naszej wioski”. Chcecie porozmawiać o trudnościach w relacjach? Pójdźcie do „Mostów przyjaźni”. Macie ochotę posnuć plany na przyszłość? Zobaczcie „Latarnię marzeń”.",
    ],
  },
  {
    title: "Wylosujcie pytanie",
    text: [
      "Zatrzymajcie karty i przeczytajcie pytanie na głos. Możecie opowiedzieć, co Wam się przydarzyło, puścić wodze wyobraźni albo zastanowić się, co zrobilibyście w takiej sytuacji. Potem możecie pogłębić rozmowę lub pójść dalej z kolejną kartą. Jest ich na tyle dużo, że nie zabraknie ich przez długie tygodnie.",
    ],
  },
  {
    title: "Odpowiedzcie też Wy",
    text: [
      "Opowiedzcie dzieciom, czego się baliście w ich wieku, z kim siedzieliście w ławce albo co ostatnio zupełnie Wam nie wyszło. Dajcie się poznać – i jednocześnie przez to modelujcie zachowania dzieci.",
      "Nie wiesz, jak to konkretnie zrobić? Pomoże Ci w tym panel rodzica.",
    ],
  },
];

/** 04 • Jak grać: trzy kroki i telefon z całą talią „Nasza wioska”. */
export default function HowToPlay() {
  const reduced = useReducedMotion();
  const { videoRef, phoneRef, running, frame, toggle, next } = useVillageVideo(reduced);
  const question = frame > 0 ? villageDeck[frame - 1] : null;
  const area = question ? areaOf(question) : null;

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
            {steps.map((s, i) => (
              <li key={s.title} className="flex items-start gap-4 sm:gap-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-burgund font-heading text-xl font-bold text-krem shadow-md sm:h-14 sm:w-14 sm:text-2xl">
                  {i + 1}
                </span>
                <div className="pt-1">
                  <h3 className="font-heading text-[22px] font-bold leading-snug text-granat sm:text-2xl">{s.title}</h3>
                  {s.text.map((t) => (
                    <p key={t} className="mt-1.5 text-[17px] leading-[1.6] text-granat/85">
                      {t}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>

          <div className="flex flex-col items-center lg:col-span-5">
            <div ref={phoneRef} className="relative w-full max-w-[224px] sm:max-w-[270px]">
              <PhoneFrame
                onScreenClick={reduced ? next : toggle}
                screenLabel={
                  reduced
                    ? "Następne pytanie z talii Nasza wioska"
                    : running
                      ? "Zatrzymaj karty"
                      : "Losuj dalej"
                }
              >
                <video
                  ref={videoRef}
                  src={VILLAGE_VIDEO}
                  poster={VILLAGE_POSTER}
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  disablePictureInPicture
                  aria-hidden="true"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </PhoneFrame>
            </div>

            <p
              aria-hidden="true"
              className="mt-5 -rotate-2 text-center font-handwriting text-[26px] font-bold leading-tight text-burgund sm:text-[28px]"
            >
              Wypróbuj Rodzinne Stopklatki teraz!
            </p>

            <p className="sr-only" aria-live="polite">
              {running
                ? ""
                : question
                  ? `Wylosowane pytanie z talii Nasza wioska, obszar ${area?.name}: ${question.text}`
                  : `Karta tytułowa talii Nasza wioska. ${VILLAGE_INTRO}`}
            </p>
          </div>
        </div>

        <FamilyBuyCta source="jak_grac" mobileOnly className="mt-10" />
      </div>
    </section>
  );
}
