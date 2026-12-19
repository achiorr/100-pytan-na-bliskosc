"use client";

import { useEffect, useState } from "react";
import { trackCtaClick } from "@/lib/pixel";
import { FAMILY_CHECKOUT_URL, FAMILY_PRICE, FAMILY_PRODUCT, FAMILY_SALES_READY } from "@/lib/rodzinne";

/**
 * Pasek zakupu na telefonie (jak na stronie dla par). Pojawia się po minięciu
 * przycisku w hero i chowa nad ofertą i zakończeniem. Przed podpięciem
 * sprzedaży nie wyświetla się wcale.
 */
export default function FamilyStickyBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!FAMILY_SALES_READY) return;
    const onScreen = (id: string) => {
      const r = document.getElementById(id)?.getBoundingClientRect();
      return !!r && r.top < window.innerHeight && r.bottom > 0;
    };
    const check = () => {
      const hero = document.getElementById("hero-cta")?.getBoundingClientRect();
      if (!hero) return;
      setVisible(hero.bottom < 0 && !onScreen("zestaw") && !onScreen("final-cta"));
    };
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check, { passive: true });
    check();
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  if (!FAMILY_SALES_READY) return null;

  return (
    <aside
      aria-label="Pasek szybkiego zakupu"
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-granat/15 bg-krem/95 px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.12)] backdrop-blur-md transition-all duration-300 md:hidden ${
        visible ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex max-w-md items-center justify-between gap-3">
        <div className="flex items-baseline gap-2">
          <span className="font-heading text-[16px] font-bold leading-tight text-granat">Rodzinne Stopklatki</span>
          {FAMILY_PRICE && <span className="text-[17px] font-extrabold text-granat">{FAMILY_PRICE} zł</span>}
        </div>
        <a
          href={FAMILY_CHECKOUT_URL}
          tabIndex={visible ? undefined : -1}
          onClick={() => trackCtaClick("rodzinne_sticky", FAMILY_PRODUCT)}
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-burgund px-5 py-2.5 text-[15px] font-semibold text-krem shadow-md transition-all duration-150 active:scale-95"
        >
          Kupuję <span aria-hidden="true" className="ml-1.5">→</span>
        </a>
      </div>
    </aside>
  );
}
