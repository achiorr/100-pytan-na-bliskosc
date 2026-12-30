import { longOpinions, shortOpinions } from "@/lib/opinie";

export default function Opinions() {
  return (
    <section id="opinie" className="bg-granat text-krem py-14 sm:py-20 border-b border-krem/10">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">

        {/* Nagłówek sekcji */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="text-koral uppercase tracking-wider text-xs sm:text-sm font-semibold mb-2.5 block">
            OPINIE
          </span>
          <h2 className="font-heading text-[28px] sm:text-3xl lg:text-4xl font-bold tracking-tight text-krem leading-tight">
            Co piszecie nam o Stopklatkach
          </h2>
        </div>

        {/* Dłuższe opinie na kartach w kolorach talii */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {longOpinions.map((op, idx) => (
            <figure
              key={op.lead}
              className={`rounded-3xl p-6 sm:p-8 text-granat flex flex-col ${
                idx === 0 ? "md:row-span-2" : ""
              }`}
              style={{ backgroundColor: op.bg }}
            >
              <blockquote className="flex-1">
                <p
                  className={`font-heading font-bold leading-snug text-balance ${
                    idx === 0 ? "text-[26px] sm:text-4xl" : "text-[22px] sm:text-2xl"
                  }`}
                >
                  „{op.lead}”
                </p>
                <div
                  className={`mt-4 space-y-3 leading-[1.6] text-granat/90 ${
                    idx === 0 ? "text-[17px] sm:text-lg lg:text-xl lg:leading-[1.6]" : "text-[17px] sm:text-base"
                  }`}
                >
                  {op.body.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </blockquote>
              <figcaption className="mt-5 text-[15px] sm:text-sm text-granat/75">
                {op.author && <strong className="text-granat">{op.author}, </strong>}
                {op.source}
              </figcaption>
            </figure>
          ))}
        </div>

        {/* Krótkie komentarze */}
        <ul className="mt-4 sm:mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {shortOpinions.map((op, idx) => (
            <li key={op.author} className={`flex ${idx < 2 ? "col-span-2 sm:col-span-1" : ""}`}>
              <figure className="w-full rounded-2xl border border-krem/20 px-4 sm:px-5 py-4 flex flex-col">
                <blockquote className="flex-1 text-[17px] sm:text-base leading-[1.5] text-krem">
                  „{op.text}”
                </blockquote>
                <figcaption className="mt-2 text-[14px] sm:text-[13px] text-krem/75">
                  <strong className="text-krem">{op.author}</strong>, {op.source}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

        {/* Informacja o pochodzeniu opinii (wymóg wobec stron, które pokazują opinie) */}
        <p className="mt-8 text-center text-[14px] sm:text-[13px] leading-[1.6] text-krem/70 max-w-2xl mx-auto">
          To wybrane fragmenty komentarzy, maili i wiadomości, które od was dostaliśmy. Nie sprawdzaliśmy, czy ich autorzy kupili Stopklatki.
        </p>

      </div>
    </section>
  );
}
