"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { trackFaqOpen } from "@/lib/pixel";
import FamilyBuyCta from "@/components/rodzinne/FamilyBuyCta";

/*
 * Po potwierdzeniu warunków sprzedaży dopisz tu odpowiedzi na:
 * „Jak otrzymam dostęp?” i „Na jakich urządzeniach zagramy?”.
 * Do tego momentu tych wpisów nie publikujemy.
 */
const faqs = [
  {
    q: "Dla dzieci w jakim wieku są Rodzinne Stopklatki?",
    a: "Tworzyliśmy je z myślą o dzieciach w wieku 6–12 lat. Młodsze mogą pokazać odpowiedź gestem albo coś narysować. Starsze często mają własne pomysły i chętnie sprawdzą, co na ten sam temat myślą dorośli.",
  },
  {
    q: "Czy dziecko musi umieć czytać?",
    a: "Wystarczy, że ktoś przeczyta pytanie na głos. Jeśli na karcie są dwa pytania, możecie zacząć od pierwszego i zobaczyć, dokąd Was zaprowadzi.",
  },
  {
    q: "Czy można grać tylko z jednym dzieckiem?",
    a: "Tak. Taka chwila sam na sam bywa szczególnie cenna, kiedy na co dzień o Waszą uwagę zabiega kilkoro dzieci.",
  },
  {
    q: "A jeśli rodzeństwo jest w różnym wieku?",
    a: "Pozwólcie każdemu odpowiedzieć po swojemu. Przy pytaniu o orkiestrę jedno dziecko może zagrać na garnku, drugie przydzielić role, a Wy możecie dołączyć do zespołu.",
  },
  {
    q: "Czy trzeba odpowiedzieć na każde pytanie?",
    a: "Każdy ma prawo powiedzieć „pas” bez podawania powodu. Dotyczy to również rodziców. Możecie wylosować kolejną kartę albo na dziś skończyć.",
  },
  {
    q: "Czy mogę wybrać pytanie o konkretną trudność?",
    a: "W aplikacji wybieracie talię i losujecie pytanie. Jeśli zależy Wam na konkretnym temacie, otwórzcie przewodnik do tej talii. Na początku podpowiadamy, na którą stronę zajrzeć, na przykład kiedy dziecko w złości uderza albo boi się odmówić koleżance.",
  },
  {
    q: "Czy dostanę pudełko z kartami?",
    a: "Rodzinne Stopklatki są grą cyfrową. Karty otwieracie w aplikacji. Jest w niej też Panel Rodzica, a w nim sześć przewodników w formacie PDF.",
  },
  {
    q: "Czy musimy przeczytać przewodniki, zanim zagramy?",
    a: "Możecie zagrać od razu. Do przewodnika zajrzyjcie, kiedy będziecie chcieli lepiej zrozumieć to, co dziecko powiedziało, albo kiedy w domu zrobi się trudniej. Jeden przeczytacie w kilkanaście minut.",
  },
  {
    q: "Czy płacę tylko raz?",
    a: "Tak. Płacicie raz, bez abonamentu, a dostęp do talii i przewodników macie bezterminowo.",
  },
];

export default function FamilyFAQ() {
  const [open, setOpen] = useState<number | null>(null);

  const toggle = (i: number) => {
    if (open !== i) trackFaqOpen(`rodzinne: ${faqs[i].q}`);
    setOpen(open === i ? null : i);
  };

  return (
    <section className="border-b border-granat/10 bg-krem py-14 sm:py-20">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-burgund sm:text-sm">
            Pytania rodziców
          </span>
          <h2 className="font-heading text-[28px] font-bold leading-tight tracking-tight text-granat sm:text-4xl">
            O co możecie chcieć nas zapytać?
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className="overflow-hidden rounded-2xl border border-granat/10 bg-kremDim transition-colors hover:border-burgund/30"
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                    aria-controls={`rs-faq-${i}`}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-heading text-[18px] font-bold text-granat transition-colors hover:text-burgund sm:py-5"
                  >
                    <span>{f.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-burgund transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>
                <div
                  id={`rs-faq-${i}`}
                  hidden={!isOpen}
                  className="border-t border-granat/5 px-6 pt-1 pb-5 text-[17px] leading-[1.6] text-granat/85"
                >
                  {f.a}
                </div>
              </div>
            );
          })}
        </div>

        <FamilyBuyCta source="faq" mobileOnly className="mt-10" />
      </div>
    </section>
  );
}
