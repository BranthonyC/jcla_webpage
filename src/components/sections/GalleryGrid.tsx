"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { GalleryItem } from "@/data/gallery";
import { getDictionary, type Locale } from "@/i18n";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Catálogo del portafolio: cada prenda en un marco de ficha (N.º, nombre en
 * serif) sobre papel. Las fotos están tomadas sobre fondo blanco con
 * proporciones distintas, así que van completas (`object-contain`) dentro
 * de un marco blanco de proporción fija: se alinean sin recortar ninguna.
 *
 * Al tocar una prenda se abre un visor a pantalla completa con `<dialog>`
 * nativo: atrapa el foco, cierra con Esc y devuelve el foco a la prenda.
 * Flechas del teclado y botones para pasar de una a otra.
 */
export function GalleryGrid({ items, locale }: { items: GalleryItem[]; locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.gallery;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = useCallback((index: number) => {
    setOpen(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
      window.jcLenis?.stop();
    }
  }, []);

  const close = useCallback(() => dialogRef.current?.close(), []);
  const step = useCallback(
    (delta: number) => setOpen((current) => (current === null ? null : (current + delta + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      setOpen(null);
      window.jcLenis?.start();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    dialog.addEventListener("close", onClose);
    dialog.addEventListener("keydown", onKey);
    return () => {
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const current = open === null ? null : items[open];

  return (
    <>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
        {items.map((item, index) => (
          <li
            key={item.slug}
            data-reveal="up"
            data-reveal-delay={(index % 3) * 0.06}
            /* La columna del centro va desfasada: ritmo de catálogo, no de cuadrícula. */
            className="lg:[&:nth-child(3n+2)]:translate-y-16"
          >
            <button
              type="button"
              onClick={() => show(index)}
              aria-label={t.zoom(item.title[locale])}
              className="group block w-full text-left"
            >
              <span className="relative block overflow-hidden rounded-lg bg-white ring-1 ring-line">
                <Photo
                  asset={item}
                  alt={item.alt[locale]}
                  sizes="(min-width: 1024px) 28vw, 46vw"
                  className="aspect-[4/5] w-full object-contain p-4 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04] sm:p-6"
                />
                <span
                  aria-hidden="true"
                  className="mono-label absolute right-3 top-3 rounded-md bg-ink/85 px-2 py-1 text-cream-50 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
                >
                  +
                </span>
              </span>
              <span className="mt-4 flex items-baseline gap-3">
                <span className="mono-label text-ink-faint">N.º {pad(index + 1)}</span>
                <span className="h-px flex-1 translate-y-[-0.25em] bg-line" aria-hidden="true" />
              </span>
              <span className="mt-2 block font-serif text-2xl leading-[1.05] text-ink sm:text-3xl">{item.title[locale]}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        aria-label={current ? current.title[locale] : t.title}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-ink p-0 text-cream-50 backdrop:bg-ink/90"
        onClick={(event) => event.target === event.currentTarget && close()}
      >
        {current && open !== null && (
          <div className="flex h-full flex-col">
            <div className="container-page flex items-center justify-between gap-4 py-4">
              <p className="mono-label text-cream-50/70" aria-live="polite">
                {t.counter(open + 1, items.length)}
              </p>
              <button
                type="button"
                onClick={close}
                className="inline-flex h-11 items-center gap-2 rounded-lg px-3 text-cream-50/85 transition-colors hover:bg-cream-50/10 hover:text-cream-50"
              >
                <span className="mono-label">{t.close}</span>
                <Icon name="close" size={20} />
              </button>
            </div>

            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={current.slug}
                src={current.src}
                alt={current.alt[locale]}
                width={current.width}
                height={current.height}
                className="max-h-full w-auto max-w-full rounded-md bg-white object-contain p-4"
              />
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={t.prev}
                className="absolute left-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-lg bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50/20 sm:left-6"
              >
                <Icon name="arrowLeft" size={22} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={t.next}
                className="absolute right-2 top-1/2 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-lg bg-cream-50/10 text-cream-50 transition-colors hover:bg-cream-50/20 sm:right-6"
              >
                <Icon name="arrowRight" size={22} />
              </button>
            </div>

            <div className="container-page flex items-baseline gap-4 py-6">
              <span className="mono-label text-cream-50/60">N.º {pad(open + 1)}</span>
              <p className="font-serif text-3xl leading-tight">{current.title[locale]}</p>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
