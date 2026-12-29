"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { GuidePage } from "@/lib/rodzinne";

/**
 * „Zajrzyjcie do środka” — powiększalny podgląd kilku stron przewodnika.
 * Natywny <dialog> daje pułapkę fokusu i zamykanie klawiszem Esc.
 * Strony wczytują się dopiero po otwarciu podglądu.
 */
export default function GuidePreview({ name, pages }: { name: string; pages: GuidePage[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [opened, setOpened] = useState(false);
  const [page, setPage] = useState(0);
  const [zoom, setZoom] = useState(false);

  if (pages.length === 0) return null;

  const open = () => {
    setOpened(true);
    setPage(0);
    setZoom(false);
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();
  const go = (d: number) => {
    setZoom(false);
    setPage((p) => (p + d + pages.length) % pages.length);
  };
  const current = pages[page];

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={`Zajrzyjcie do przewodnika: ${name}`}
        className="inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-granat/25 bg-white px-5 py-2 text-[15px] font-semibold text-granat transition-colors hover:border-granat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-granat"
      >
        Zajrzyjcie do środka
      </button>

      <dialog
        ref={ref}
        aria-label={`Podgląd przewodnika do talii ${name}`}
        onClick={(e) => {
          if (e.target === ref.current) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") go(1);
          if (e.key === "ArrowLeft") go(-1);
        }}
        className="m-auto h-[92vh] w-[min(94vw,560px)] max-w-none overflow-hidden rounded-3xl bg-krem p-0 text-granat backdrop:bg-granat/80"
      >
        {opened && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-3 border-b border-granat/10 px-5 py-3">
              <p className="text-sm font-semibold">
                {name} · podgląd {page + 1} z {pages.length}
              </p>
              <button
                type="button"
                onClick={close}
                aria-label="Zamknij podgląd"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full hover:bg-granat/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className={`relative min-h-0 flex-1 ${zoom ? "overflow-auto" : "overflow-hidden"} bg-kremDim`}>
              <button
                type="button"
                onClick={() => setZoom((z) => !z)}
                aria-label={zoom ? "Pomniejsz stronę" : "Powiększ stronę"}
                className={`block w-full ${zoom ? "cursor-zoom-out" : "h-full cursor-zoom-in"}`}
              >
                <img
                  src={current.src}
                  alt={current.alt}
                  width={current.width}
                  height={current.height}
                  className={zoom ? "block h-auto w-full" : "mx-auto h-full w-auto object-contain p-3"}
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
              {pages.map((p, i) => (
                <button
                  key={p.src}
                  type="button"
                  onClick={() => {
                    setZoom(false);
                    setPage(i);
                  }}
                  aria-label={`Strona ${i + 1}: ${p.alt}`}
                  aria-current={i === page}
                  className={`h-16 w-9 cursor-pointer overflow-hidden rounded-md border-2 ${
                    i === page ? "border-burgund" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img src={p.src} alt="" className="h-full w-full object-cover object-top" />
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
        )}
      </dialog>
    </>
  );
}
