import { areaOf, deckOf, type Question } from "@/lib/rodzinne";

interface QuestionCardProps {
  question: Question;
  /** Ukrywa kartę przed czytnikami ekranu (np. gdy treść jest ogłaszana gdzie indziej). */
  hidden?: boolean;
  /** Pokazuje krótką instrukcję nad pytaniem, jak w aplikacji. */
  showHint?: boolean;
  className?: string;
  eager?: boolean;
}

/**
 * Karta pytania narysowana w HTML według wzoru kart z aplikacji.
 * Rozmiary liczone w jednostkach cqw, więc karta skaluje się razem z kontenerem.
 */
export default function QuestionCard({
  question,
  hidden = false,
  showHint = true,
  className = "",
  eager = false,
}: QuestionCardProps) {
  const deck = deckOf(question);
  const area = areaOf(question);
  const len = question.text.length;
  const qSize = len > 105 ? "5.6cqw" : len > 80 ? "6.1cqw" : len > 50 ? "6.7cqw" : "7.4cqw";

  return (
    <figure
      aria-hidden={hidden || undefined}
      className={`@container relative aspect-[9/16] w-full overflow-hidden select-none ${className}`}
      style={{ background: deck.light, fontFamily: "var(--font-card), var(--font-montserrat)" }}
    >
      {/* Nagłówek karty */}
      <div className="absolute inset-x-0 top-0 px-[7cqw] pt-[6.5cqw] text-center">
        <p
          className="text-left font-extrabold uppercase"
          style={{ color: deck.ink, fontSize: "2.5cqw", letterSpacing: "0.28em" }}
        >
          Rodzinne Stopklatki
        </p>
        <p className="mt-[3.5cqw] font-extrabold leading-none" style={{ color: deck.ink, fontSize: "5.4cqw" }}>
          {deck.name}
        </p>
        <span
          className="mx-auto mt-[2.6cqw] block h-[0.5cqw] w-[7cqw] rounded-full"
          style={{ background: deck.dark }}
        />
        {showHint && (
          <p className="mx-auto mt-[3.2cqw] max-w-[80cqw] text-[#2A3152]/75" style={{ fontSize: "2.5cqw", lineHeight: 1.45 }}>
            Zatrzymaj w dowolnym momencie i odpowiedzcie sobie wzajemnie na wylosowane pytanie.
          </p>
        )}
        <span
          className="mx-auto mt-[3.4cqw] block h-[1.1cqw] w-[1.1cqw] rounded-full"
          style={{ background: deck.dark }}
        />
        <figcaption
          className="mx-auto mt-[3.6cqw] max-w-[82cqw] font-extrabold text-[#2A3152] text-balance"
          style={{ fontSize: qSize, lineHeight: 1.22 }}
        >
          <span className="sr-only">{deck.name}: </span>
          {question.text}
        </figcaption>
      </div>

      {/* Fala i dolna część karty */}
      <div className="absolute inset-x-0 bottom-0 h-[37%]" style={{ background: deck.dark }}>
        <svg
          aria-hidden="true"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
          className="absolute -top-[4.6cqw] left-0 h-[5cqw] w-full"
        >
          <path d="M0 2.2 C 18 -0.6, 34 -0.4, 52 3.2 S 84 6.6, 100 2.6 V10 H0 Z" fill={deck.dark} />
        </svg>

        <div
          className="absolute left-1/2 top-[3cqw] flex aspect-square w-[44cqw] -translate-x-1/2 items-center justify-center rounded-full bg-[#FBF8F3]"
          style={{ boxShadow: `0 1.2cqw 0 rgba(0,0,0,0.12)` }}
        >
          <img
            src={deck.illustration}
            alt=""
            width={480}
            height={420}
            loading={eager ? "eager" : "lazy"}
            className="w-[76%] h-auto"
            draggable={false}
          />
        </div>

        <div className="absolute bottom-[4.5cqw] left-[6.5cqw] flex aspect-square w-[8.5cqw] items-center justify-center overflow-hidden rounded-full bg-[#FBF8F3]">
          <img
            src={area.icon}
            alt={`Obszar: ${area.name}`}
            width={160}
            height={160}
            loading={eager ? "eager" : "lazy"}
            className="w-[68%] h-auto"
            draggable={false}
          />
        </div>

        <p
          className="absolute bottom-[6.4cqw] right-[7cqw] font-extrabold uppercase text-white"
          style={{ fontSize: "2.3cqw", letterSpacing: "0.22em" }}
        >
          Szczęśliwi Razem
        </p>
      </div>
    </figure>
  );
}
