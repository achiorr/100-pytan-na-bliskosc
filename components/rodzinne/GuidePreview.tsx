"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { guidePages } from "@/lib/rodzinne";

/**
 * „Zajrzyjcie do przewodnika” — powiększalny podgląd kilku stron PDF.
 * Natywny <dialog> daje pułapkę fokusu i zamykanie klawiszem Esc.
 */
export default function GuidePreview() {
  const ref = useRef<HTMLDialogElement>(null);
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(false);

  if (guidePages.length === 0) return null;

  const open = () => {
    setPage(0);
    setZoom(false);
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();
  const go = (d: number) => {
    setZoom(false);
    setPage((p) => (p + d + guidePages.length) % guidePages.length);
  };
  const current = guidePages[page];

  return (
    <>
      <button
        type="button"
        onClick={open}
        className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-2xl border-2 border-granat px-6 py-3 text-base font-semibold text-granat transition-colors hover:bg-granat hover:text-krem"
      >
        Zajrzyjcie do przewodnika
      </button>

      <dialog
        ref={ref}
        aria-label="Podgląd przewodnika dla rodziców"
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="m-auto h-[92vh] w-[min(96vw,900px)] max-w-none rounded-3xl bg-krem p-0 text-granat backdrop:bg-granat/80"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-granat/10 px-5 py-3">
            <p className="text-sm font-semibold">
              Przewodnik dla rodziców · strona {page + 1} z {guidePages.length} podglądu
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Zamknij podgląd"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full hover:bg-granat/10"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className={`relative flex-1 ${zoom ? "overflow-auto" : "overflow-hidden"} bg-kremDim`}>
            <button
              type="button"
              onClick={() => setZoom((z) => !z)}
              aria-label={zoom ? "Pomniejsz stronę" : "Powiększ stronę"}
              className={`block h-full w-full ${zoom ? "cursor-zoom-out" : "cursor-zoom-in"}`}
            >
              <img
                src={current.src}
                alt={current.alt}
                width={current.width}
                height={current.height}
                className={zoom ? "mx-auto w-[160%] max-w-none" : "mx-auto h-full w-auto object-contain p-4"}
              />
            </button>
          </div>

          <div className="flex items-center justify-center gap-3 border-t border-granat/10 px-5 py-3">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Poprzednia strona"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-granat/15 hover:border-burgund hover:text-burgund"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            {guidePages.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => {
                  setZoom(false);
                  setPage(i);
                }}
                aria-label={`Strona ${i + 1}: ${p.alt}`}
                aria-current={i === page}
                className={`h-14 w-10 cursor-pointer overflow-hidden rounded-md border-2 ${
                  i === page ? "border-burgund" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <img src={p.src} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Następna strona"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-granat/15 hover:border-burgund hover:text-burgund"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
