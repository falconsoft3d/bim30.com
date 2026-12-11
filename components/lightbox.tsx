"use client";

import { ChevronLeft, ChevronRight, Download, X, ZoomIn, ZoomOut } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/content";

type Shot = { src: string; name: string };

const UI: Record<Lang, { close: string; prev: string; next: string; zoomIn: string; zoomOut: string; download: string; of: string }> = {
  es: { close: "Cerrar", prev: "Anterior", next: "Siguiente", zoomIn: "Ver a tamaño real", zoomOut: "Ajustar a la pantalla", download: "Descargar", of: "de" },
  en: { close: "Close", prev: "Previous", next: "Next", zoomIn: "Actual size", zoomOut: "Fit to screen", download: "Download", of: "of" },
};

/**
 * Las imágenes de la página en grande, en una ventana modal: un clic en un enlace con
 * data-lb="grupo" la abre, y se pasa entre las del mismo grupo (flechas, teclado o
 * deslizando el dedo). Sin JavaScript, el enlace abre la imagen como siempre.
 */
export function Lightbox({ lang }: { lang: Lang }) {
  const t = UI[lang];
  const [shots, setShots] = useState<Shot[]>([]);
  const [at, setAt] = useState(-1);
  const [zoom, setZoom] = useState(false);
  const touch = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const open = at >= 0 && at < shots.length;

  const go = useCallback(
    (d: number) => {
      setZoom(false);
      setAt((i) => (shots.length ? (i + d + shots.length) % shots.length : -1));
    },
    [shots.length],
  );
  const close = useCallback(() => {
    setAt(-1);
    setZoom(false);
    opener.current?.focus();
  }, []);

  // Un clic en cualquier enlace marcado: su grupo, en el orden de la página.
  useEffect(() => {
    const onClick = (ev: MouseEvent) => {
      if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
      const a = (ev.target as HTMLElement | null)?.closest<HTMLAnchorElement>("a[data-lb]");
      if (!a) return;
      const group = a.dataset.lb;
      const all = Array.from(document.querySelectorAll<HTMLAnchorElement>(`a[data-lb="${group}"]`));
      const list: Shot[] = [];
      for (const x of all)   // la misma imagen dos veces en la página (arriba y en su sección): una
        if (!list.some((q) => q.src === x.href)) list.push({ src: x.href, name: x.dataset.lbName || x.querySelector("img")?.alt || "" });
      ev.preventDefault();
      opener.current = a;
      setShots(list);
      setZoom(false);
      setAt(Math.max(0, list.findIndex((q) => q.src === a.href)));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === "Escape") close();
      else if (ev.key === "ArrowRight") go(1);
      else if (ev.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, go, close]);

  // Las de al lado, ya cargadas: pasar de una a otra no espera.
  useEffect(() => {
    if (!open || shots.length < 2) return;
    for (const d of [1, -1]) new window.Image().src = shots[(at + d + shots.length) % shots.length].src;
  }, [open, at, shots]);

  if (!open) return null;
  const s = shots[at];
  const many = shots.length > 1;
  const btn = "flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-white";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={s.name}
      className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-sm"
      onClick={(ev) => {
        if (ev.target === ev.currentTarget) close();
      }}
      onTouchStart={(ev) => {
        touch.current = zoom ? null : ev.touches[0].clientX;
      }}
      onTouchEnd={(ev) => {
        if (touch.current === null) return;
        const dx = ev.changedTouches[0].clientX - touch.current;
        touch.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
    >
      <div className="flex items-center gap-3 px-4 py-3 text-sm text-white">
        <span className="min-w-0 flex-1 truncate">
          {many && (
            <span className="mr-3 text-white/60">
              {at + 1} {t.of} {shots.length}
            </span>
          )}
          {s.name}
        </span>
        <button type="button" className={btn} onClick={() => setZoom((z) => !z)} aria-label={zoom ? t.zoomOut : t.zoomIn} title={zoom ? t.zoomOut : t.zoomIn}>
          {zoom ? <ZoomOut className="size-5" aria-hidden /> : <ZoomIn className="size-5" aria-hidden />}
        </button>
        <a href={s.src} download className={btn} aria-label={t.download} title={t.download}>
          <Download className="size-5" aria-hidden />
        </a>
        <button ref={closeBtn} type="button" className={btn} onClick={close} aria-label={t.close} title={t.close}>
          <X className="size-5" aria-hidden />
        </button>
      </div>

      <div
        className={`relative min-h-0 flex-1 ${zoom ? "overflow-auto" : "flex items-center justify-center overflow-hidden px-4 pb-4 sm:px-16"}`}
        onClick={(ev) => {
          if (ev.target === ev.currentTarget) close();
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={s.src}
          src={s.src}
          alt={s.name}
          onClick={() => setZoom((z) => !z)}
          className={zoom ? "max-w-none cursor-zoom-out" : "max-h-full max-w-full cursor-zoom-in rounded bg-white object-contain shadow-2xl"}
        />
      </div>

      {many && (
        <>
          <button type="button" className={`${btn} absolute top-1/2 left-3 -translate-y-1/2 sm:size-12`} onClick={() => go(-1)} aria-label={t.prev} title={t.prev}>
            <ChevronLeft className="size-6" aria-hidden />
          </button>
          <button type="button" className={`${btn} absolute top-1/2 right-3 -translate-y-1/2 sm:size-12`} onClick={() => go(1)} aria-label={t.next} title={t.next}>
            <ChevronRight className="size-6" aria-hidden />
          </button>
        </>
      )}
    </div>
  );
}
