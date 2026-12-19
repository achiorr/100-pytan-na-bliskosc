import { ArrowDown, MessageCircle, Repeat2, ShieldCheck } from "lucide-react";

const ways = [
  {
    Icon: MessageCircle,
    title: "Podsuwa słowa",
    text: "Na to, co trudno nazwać: złość, wstyd, dumę albo „nie wiem, co czuję”.",
  },
  {
    Icon: ShieldCheck,
    title: "Daje bezpieczną próbę",
    text: "W zabawie łatwiej przećwiczyć odmowę, przeprosiny czy pierwszy krok do nowego kolegi.",
  },
  {
    Icon: Repeat2,
    title: "Działa w obie strony",
    text: "Odpowiadacie wszyscy. Dziecko słyszy, że dorośli też się boją, mylą i marzą.",
  },
];

/** 02 • Dziecko rośnie w relacji. */
export default function GrowInRelation() {
  return (
    <section
      aria-labelledby="relacja-title"
      className="border-b border-granat/10 bg-granat py-14 text-krem sm:py-20"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-6">
          <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-koral sm:text-sm">
            Po co rozmawiać
          </span>
          <h2
            id="relacja-title"
            className="font-heading text-[30px] font-bold leading-[1.12] tracking-tight sm:text-[42px]"
          >
            Dziecko rośnie w relacji
          </h2>
          <p className="mt-4 text-[17px] leading-[1.6] text-krem/85 sm:text-lg">
            Tego, jak mówić o emocjach, prosić o pomoc czy pogodzić się po kłótni, nie uczy się z pogadanki. Uczy się,
            kiedy ktoś bliski pyta, słucha i sam też odpowiada.
          </p>

          <figure className="mt-7 border-l-2 border-koral pl-5">
            <blockquote className="font-heading text-[20px] italic leading-[1.45] text-krem sm:text-[22px]">
              Trochę jak z jazdą na rowerze. Nikt nie nauczył się jej z instrukcji. Potrzebna jest ręka, która
              przytrzyma siodełko i w dobrym momencie puści.
            </blockquote>
            <figcaption className="mt-2 font-handwriting text-[22px] text-koral">
              Rozmowa z Wami jest taką ręką.
            </figcaption>
          </figure>
        </div>

        <div className="lg:col-span-6 lg:pt-10">
          <p className="mb-4 text-[15px] font-semibold text-krem/70">Jak pomaga w tym jedno pytanie?</p>
          <ul className="space-y-3">
            {ways.map(({ Icon, title, text }) => (
              <li key={title} className="flex gap-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-koral/15 text-koral">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[16px] font-bold leading-snug">{title}</p>
                  <p className="mt-1 text-[15px] leading-[1.55] text-krem/80">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-6 text-[16px] leading-[1.6] text-krem/85">
            I jednocześnie to nie lekcja. Niczego nie trzeba wyciągać ani podsumowywać. Czasem z pytania wyjdzie
            śmiech, czasem chwila ciszy. Jedno i drugie też coś buduje.
          </p>

          <a
            href="#obszary"
            className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-krem px-5 py-2.5 text-[15px] font-semibold text-granat transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-krem"
          >
            Zobaczcie, co rozwijają pytania
            <ArrowDown aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
