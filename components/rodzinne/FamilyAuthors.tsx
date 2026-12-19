import FamilyBuyCta from "@/components/rodzinne/FamilyBuyCta";

export default function FamilyAuthors() {
  return (
    <section className="border-b border-granat/10 bg-krem py-14 text-granat sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-10 md:flex-row md:items-start md:gap-14">
          <div className="order-1 flex-1 text-center md:order-2 md:text-left">
            <span className="mb-2.5 block text-xs font-semibold uppercase tracking-wider text-burgund sm:text-sm">
              Autorzy Rodzinnych Stopklatek
            </span>
            <h2 className="mb-5 font-heading text-[28px] font-bold leading-tight tracking-tight sm:text-4xl">
              Skąd pomysł na te pytania?
            </h2>
            <div className="space-y-4 text-[18px] leading-[1.6] text-granat/85">
              <p>
                Tu Ula i Krzysiek Głowaccy. Jesteśmy małżeństwem i rodzicami trójki dzieci. Na co dzień pracujemy
                z parami.
              </p>
              <p>
                Wiemy, ile można się w domu nagadać o tym, kto kogo odbiera, gdzie jest drugi but i na kiedy trzeba
                przynieść do szkoły bibułę. Wieczorem czasem orientujemy się, że właściwie nie wiemy, czym dziś żyło
                nasze dziecko.
              </p>
              <p>
                Kiedy tworzyliśmy Stopklatki dla par, zależało nam na tym, żeby łatwiej było znaleźć chwilę na
                rozmowę o sobie nawzajem. W rodzinnej wersji chcieliśmy dać taką okazję również dzieciom.
              </p>
              <p>
                Przy układaniu pytań wracaliśmy do jednej myśli.{" "}
                <strong className="font-bold text-granat">
                  Dziecko uczy się mówić o sobie między innymi wtedy, kiedy ktoś naprawdę chce usłyszeć, co ma do
                  powiedzenia.
                </strong>
              </p>
              <p className="font-heading text-[20px] italic leading-snug text-burgund">
                Także wtedy, kiedy mówi „Tato, jak mi tak kibicujesz, to ja się jeszcze bardziej denerwuję”.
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
