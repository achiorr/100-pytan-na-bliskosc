"use client";

import { Fragment, type ReactNode } from "react";
import FamilyBuyCta from "@/components/rodzinne/FamilyBuyCta";
import { familyDecks, OPEN_DECK_EVENT } from "@/lib/rodzinne";

/** Nazwa talii, która otwiera odpowiedni slajd karuzeli. */
function DeckLink({ deck, children }: { deck: number; children: ReactNode }) {
  const d = familyDecks[deck - 1];
  return (
    <a
      href="#obszary"
      onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new CustomEvent(OPEN_DECK_EVENT, { detail: deck - 1 }));
      }}
      className="font-bold underline decoration-2 underline-offset-4 transition-colors hover:text-burgund"
      style={{ textDecorationColor: d.dark }}
    >
      {children}
    </a>
  );
}

function Illustration({ decks }: { decks: number[] }) {
  const [main, small] = decks.map((n) => familyDecks[n - 1]);
  return (
    <div className="relative mb-5 h-24 w-24 shrink-0">
      <span
        className="flex h-24 w-24 items-center justify-center rounded-full"
        style={{ background: main.chapter }}
      >
        <img src={main.illustration} alt="" width={480} height={420} loading="lazy" className="h-auto w-[76%]" />
      </span>
      {small && (
        <span
          className="absolute -bottom-1 -right-3 flex h-12 w-12 items-center justify-center rounded-full ring-4 ring-krem"
          style={{ background: small.chapter }}
        >
          <img src={small.illustration} alt="" width={480} height={420} loading="lazy" className="h-auto w-[76%]" />
        </span>
      )}
    </div>
  );
}

const items: { title: string; text: string; decks: number[]; pick: ReactNode }[] = [
  {
    title: "Gdy po „Jak było w szkole?” rozmowa kończy się na „dobrze”",
    text: "Spróbujcie zacząć od czegoś, co Was oboje bawi. A jeśli zamiast o szkole pogadacie o tym, kto najgłośniej chrapie, to też fajnie spędzony czas.",
    decks: [1],
    pick: (
      <>
        Na początek polecamy <DeckLink deck={1}>Naszą wioskę</DeckLink>.
      </>
    ),
  },
  {
    title: "Gdy trudno się domyślić, czego dziecko od Was potrzebuje",
    text: "Próbujecie pocieszyć, doradzić, rozśmieszyć. A może następnym razem przyda się coś zupełnie innego? W spokojnej chwili można o to zapytać.",
    decks: [2, 3],
    pick: (
      <>
        Zajrzyjcie do <DeckLink deck={2}>Lasu odkrywców</DeckLink> i <DeckLink deck={3}>Oceanu emocji</DeckLink>.
      </>
    ),
  },
  {
    title: "Gdy po jednej nieudanej próbie słyszycie „już nigdy więcej”",
    text: "Kiedy emocje opadną, opowiedzcie o czymś, co Wam też nie wyszło za pierwszym razem. Posłuchajcie, co dla dziecka było w tej próbie najtrudniejsze.",
    decks: [4],
    pick: (
      <>
        Wybierzcie <DeckLink deck={4}>Góry odwagi</DeckLink>.
      </>
    ),
  },
  {
    title: "Gdy w przyjaźni zrobiło się trudno",
    text: "Czasem łatwiej zacząć od tego, co mógłby zrobić bohater karty. Dziecko może wypróbować kilka pomysłów, nawet jeśli o swojej sprawie jeszcze nie chce opowiadać.",
    decks: [5],
    pick: (
      <>
        Sięgnijcie po <DeckLink deck={5}>Mosty przyjaźni</DeckLink>.
      </>
    ),
  },
];

export default function WhenUseful() {
  return (
    <section className="border-b border-krem/10 bg-granat py-14 text-krem sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-9 max-w-2xl text-center sm:mb-14">
          <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-koral sm:text-sm">
            Dla kogo
          </span>
          <h2 className="font-heading text-[28px] font-bold leading-tight tracking-tight sm:text-4xl">
            Kiedy przydadzą się Wam Rodzinne Stopklatki?
          </h2>
        </div>

        <p aria-hidden="true" className="-mt-5 mb-4 text-center text-[13px] font-medium text-krem/60 md:hidden">
          Przesuńcie w bok →
        </p>
        <div className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0">
          {items.map((it) => (
            <article key={it.title} className="flex w-[84%] shrink-0 snap-start flex-col rounded-3xl bg-krem p-5 text-granat sm:p-8 md:w-auto">
              <Illustration decks={it.decks} />
              <h3 className="font-heading text-[22px] font-bold leading-snug sm:text-2xl">{it.title}</h3>
              <p className="mt-2.5 text-[16px] leading-[1.55] text-granat/85 sm:text-[17px] sm:leading-[1.6]">{it.text}</p>
              <p className="mt-auto pt-4 text-[16px] leading-[1.55] sm:text-[17px] sm:leading-[1.6]">
                <Fragment>{it.pick}</Fragment>
              </p>
            </article>
          ))}
        </div>

        <FamilyBuyCta source="dla_kogo" variant="dark" mobileOnly className="mt-10" />
      </div>
    </section>
  );
}
