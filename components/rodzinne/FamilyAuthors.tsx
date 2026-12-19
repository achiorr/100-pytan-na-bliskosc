import FamilyBuyCta from "@/components/rodzinne/FamilyBuyCta";

export default function FamilyAuthors() {
  return (
    <section className="border-b border-granat/10 bg-krem py-14 text-granat sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-14">
          <div className="order-1 flex-1 text-center md:order-2 md:text-left">
            <h2 className="mb-5 font-heading text-[28px] font-bold leading-tight tracking-tight sm:text-4xl">
              Kto stworzył Rodzinne Stopklatki?
            </h2>
            <div className="space-y-4 text-[18px] leading-[1.6] text-granat/85">
              <p>
                Tu Ula i Krzysiek Głowaccy. Jesteśmy małżeństwem i rodzicami trójki dzieci. Jesteśmy też psychologami
                i psychoterapeutami. Jakiś czas temu stworzyliśmy Stopklatki – grę dla par, która pomaga w budowaniu
                dobrej relacji. Gdy zobaczyliśmy, jak działa i pomaga parom, stwierdziliśmy, że ta sama mechanika może
                się bardzo sprawdzić w kontakcie z dziećmi.
              </p>
              <p>
                Wiemy, że w rozmowach z nimi łatwo pozostać na poziomie tego, co się dzieje na zewnątrz – jak było
                w szkole, co trzeba przynieść następnego dnia do przedszkola.{" "}
                <strong className="font-bold text-granat">
                  Te najważniejsze rozmowy są jednak pod powierzchnią.
                </strong>{" "}
                To one budują relację, marzenia, poczucie sprawczości czy własnej wartości dziecka. Chcieliśmy, by
                Rodzinne Stopklatki były taką właśnie pomocą.
              </p>
            </div>
            <FamilyBuyCta source="autorzy" mobileOnly className="mt-8" />
          </div>

          <div className="order-2 shrink-0 md:order-1">
            <picture>
              <source srcSet="/images/about-ula-krzysiek.webp" type="image/webp" />
              <img
                src="/images/about-ula-krzysiek.jpg"
                alt="Ula i Krzysiek Głowaccy"
                width={320}
                height={320}
                loading="lazy"
                className="h-64 w-64 rounded-3xl border-2 border-granat/10 object-cover shadow-xl sm:h-72 sm:w-72 md:h-80 md:w-80"
              />
            </picture>
          </div>
        </div>
      </div>
    </section>
  );
}
