/** 02 • Dziecko rozwija się w relacji. */
export default function GrowInRelation() {
  return (
    <section
      aria-labelledby="relacja-title"
      className="border-b border-granat/10 bg-granat py-14 text-krem sm:py-20"
    >
      <div className="mx-auto max-w-2xl px-5 sm:px-6 lg:px-8">
        <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-koral sm:text-sm">
          Po co rozmawiać
        </span>
        <h2
          id="relacja-title"
          className="font-heading text-[30px] font-bold leading-[1.12] tracking-tight sm:text-[42px]"
        >
          Dziecko rozwija się w relacji
        </h2>
        <p className="mt-5 text-[17px] leading-[1.65] text-krem/85 sm:text-lg">
          O tym, jak mówić o emocjach, prosić o pomoc czy pogodzić się po kłótni, może przeczytać w książce, ale
          naprawdę nauczy się tego, kiedy przećwiczy to w relacji – gdy ktoś bliski o to zapyta, wysłucha i sam też
          odpowie.
        </p>
        <p className="mt-5 text-[17px] leading-[1.65] text-krem sm:text-lg">
          <strong className="font-semibold">Rodzinne Stopklatki to coś więcej niż proste pytania.</strong> To pytania,
          które pomagają rozwijać konkretne umiejętności i ważne obszary w życiu dziecka, w relacji i w zabawie.
        </p>
      </div>
    </section>
  );
}
