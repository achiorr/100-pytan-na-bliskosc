import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import FamilyHero from "@/components/rodzinne/FamilyHero";
import GrowInRelation from "@/components/rodzinne/GrowInRelation";
import DeckCarousel from "@/components/rodzinne/DeckCarousel";
import AreasMap from "@/components/rodzinne/AreasMap";
import HowToPlay from "@/components/rodzinne/HowToPlay";
import WhenUseful from "@/components/rodzinne/WhenUseful";
import FamilyAuthors from "@/components/rodzinne/FamilyAuthors";
import FamilyOffer from "@/components/rodzinne/FamilyOffer";
import FamilyFAQ from "@/components/rodzinne/FamilyFAQ";
import FamilyStickyBar from "@/components/rodzinne/FamilyStickyBar";
import FamilyClosing, { FamilyNavbar } from "@/components/rodzinne/FamilyClosing";

// Krój kart z aplikacji (zaokrąglony bezszeryfowy).
const cardFont = Nunito({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "800"],
  variable: "--font-card",
  display: "swap",
});

const title = "Rodzinne Stopklatki | Gra dla rodzin z dziećmi 6–12 lat";
const description =
  "860 pytań, 6 talii i przewodnik dla rodziców. Poznajcie się lepiej i ćwiczcie z dziećmi mówienie o emocjach, stawianie granic i budowanie przyjaźni.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/rodzinne" },
  openGraph: {
    title: "Rodzinne Stopklatki — Małe rozmowy, wielkie rzeczy.",
    description,
    url: "https://www.stopklatki.pl/rodzinne",
    siteName: "Stopklatki — Szczęśliwi Razem",
    locale: "pl_PL",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rodzinne Stopklatki — Małe rozmowy, wielkie rzeczy.",
    description,
  },
};

export default function RodzinnePage() {
  return (
    <main className={`${cardFont.variable} flex min-h-screen w-full flex-col overflow-x-clip`}>
      <FamilyNavbar />
      {/* 01 • Otwarcie */}
      <FamilyHero />
      {/* 02 • Dziecko rośnie w relacji */}
      <GrowInRelation />
      {/* 03 • 24 obszary */}
      <AreasMap />
      {/* 03b • Karuzela talii */}
      <DeckCarousel />
      {/* 04 • Gra w trzech krokach */}
      <HowToPlay />
      {/* 05 • Dla kogo */}
      <WhenUseful />
      {/* 06 • Autorzy */}
      <FamilyAuthors />
      {/* 07 • Oferta i przewodnik */}
      <FamilyOffer />
      {/* 08 • FAQ */}
      <FamilyFAQ />
      {/* 09 • Zakończenie i stopka */}
      <FamilyClosing />
      <FamilyStickyBar />
    </main>
  );
}
