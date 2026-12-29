"use client";

import { trackCtaClick } from "@/lib/pixel";
import {
  FAMILY_ACCESS_NOTE,
  FAMILY_CHECKOUT_URL,
  FAMILY_PRICE,
  FAMILY_PRODUCT,
  FAMILY_SALES_READY,
} from "@/lib/rodzinne";

interface FamilyBuyCtaProps {
  source: string;
  variant?: "light" | "dark";
  /** Tylko na telefonie (jak powtarzające się przyciski na stronie dla par). */
  mobileOnly?: boolean;
  /** W sekcji 07 i na końcu: przed podpięciem sprzedaży nic nie pokazujemy. */
  hideUntilReady?: boolean;
  align?: "center" | "start";
  className?: string;
}

/**
 * Komponent ceny i przycisku. Przed podpięciem sprzedaży zamienia się
 * w odsyłacz „Zobacz, co jest w zestawie” do sekcji 07.
 */
export default function FamilyBuyCta({
  source,
  variant = "light",
  mobileOnly = false,
  hideUntilReady = false,
  align = "center",
  className = "",
}: FamilyBuyCtaProps) {
  const dark = variant === "dark";
  const visibility = mobileOnly ? "flex md:hidden" : "flex";
  const justify = align === "start" ? "items-center md:items-start" : "items-center";

  if (!FAMILY_SALES_READY) {
    if (hideUntilReady) return null;
    return (
      <div className={`${visibility} flex-col ${justify} ${className}`}>
        <a
          href="#zestaw"
          className={`inline-flex min-h-12 items-center justify-center rounded-2xl border-2 px-7 py-3 text-base font-semibold transition-colors duration-200 group ${
            dark
              ? "border-krem/70 text-krem hover:bg-krem hover:text-granat"
              : "border-burgund text-burgund hover:bg-burgund hover:text-krem"
          }`}
        >
          Zobacz, co jest w zestawie
          <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-y-0.5">
            ↓
          </span>
        </a>
      </div>
    );
  }

  const label = FAMILY_PRICE ? `Kupuję Rodzinne Stopklatki za ${FAMILY_PRICE}\u00a0zł` : "Kupuję Rodzinne Stopklatki";

  return (
    <div className={`${visibility} flex-col ${justify} text-center ${className}`}>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        {FAMILY_PRICE && (
          <span className={`font-heading text-3xl font-bold ${dark ? "text-krem" : "text-granat"}`}>
            {FAMILY_PRICE} zł
          </span>
        )}
        <a
          href={FAMILY_CHECKOUT_URL}
          onClick={() => trackCtaClick(`rodzinne_${source}`, FAMILY_PRODUCT)}
          className="inline-flex min-h-12 w-full sm:w-auto items-center justify-center rounded-2xl border border-krem/10 bg-burgund px-7 sm:px-9 py-4 text-base sm:text-lg font-semibold text-krem shadow-lg transition-all duration-200 hover:brightness-110 hover:shadow-xl group"
        >
          {label}
          <span aria-hidden="true" className="ml-2 transition-transform group-hover:translate-x-1">
            →
          </span>
        </a>
      </div>
      {FAMILY_ACCESS_NOTE && (
        <p className={`mt-2 text-balance text-[13px] font-medium ${dark ? "text-krem/75" : "text-granat/70"}`}>
          {FAMILY_ACCESS_NOTE}
        </p>
      )}
    </div>
  );
}
