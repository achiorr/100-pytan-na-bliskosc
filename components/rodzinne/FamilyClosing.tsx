import Link from "next/link";
import FamilyBuyCta from "@/components/rodzinne/FamilyBuyCta";
import QuestionCard from "@/components/rodzinne/QuestionCard";
import { closingQuestion } from "@/lib/rodzinne";

export function FamilyNavbar() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-granat/10 bg-krem/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/rodzinne" className="flex items-center">
          <img
            src="/images/logo.jpg"
            alt="Szczęśliwi Razem"
            width={180}
            height={48}
            className="h-8 w-auto object-contain mix-blend-multiply sm:h-9"
          />
        </Link>
      </div>
    </header>
  );
}

export default function FamilyClosing() {
  return (
    <>
      <section id="final-cta" className="border-b border-krem/10 bg-granat py-16 text-krem sm:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-heading text-[28px] font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            A gdyby dziś to dziecko zapytało Was pierwsze?
          </h2>

          <div className="mt-8 w-[190px] -rotate-2 overflow-hidden rounded-[22px] shadow-2xl shadow-black/30 ring-1 ring-white/10 sm:w-[210px]">
            <QuestionCard question={closingQuestion} showHint={false} />
          </div>

          <p className="mt-8 font-heading text-[22px] italic text-koral sm:text-2xl">Ciekawe, co odpowiecie.</p>

          <div className="mt-10">
            <p className="font-heading text-2xl font-bold">Rodzinne Stopklatki</p>
            <p className="mt-1 text-[16px] text-krem/80">Małe rozmowy, wielkie rzeczy.</p>
          </div>

          <FamilyBuyCta source="final_cta" variant="dark" hideUntilReady className="mt-8" />
        </div>
      </section>

      <footer className="bg-granat py-12 text-krem sm:py-14">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="flex items-center gap-4">
            <picture>
              <source srcSet="/images/stopka-avatar.webp" type="image/webp" />
              <img
                src="/images/stopka-avatar.jpg"
                alt="Ula i Krzysiek Głowaccy"
                width={56}
                height={56}
                loading="lazy"
                className="h-14 w-14 rounded-xl object-cover"
              />
            </picture>
            <p className="font-heading text-base font-bold sm:text-lg">Ula i Krzysiek Głowaccy · Szczęśliwi Razem</p>
          </div>

          <nav aria-label="Informacje" className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[15px] text-krem/80">
            <a
              href="https://szczesliwi-razem.pl/polityka-prywatnosci"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-krem hover:underline"
            >
              Polityka prywatności
            </a>
            <span aria-hidden="true" className="text-krem/40">·</span>
            <a
              href="https://szczesliwi-razem.pl/regulamin"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-krem hover:underline"
            >
              Regulamin
            </a>
            <span aria-hidden="true" className="text-krem/40">·</span>
            <a
              href="https://szczesliwi-razem.pl/kontakt"
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:text-krem hover:underline"
            >
              Kontakt
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
