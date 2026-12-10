"use client";

import { useEffect, useRef, useState } from "react";
import type { ImageAsset } from "@/data/gallery";
import { gsap } from "@/components/motion/gsap";
import { Icon } from "@/components/ui/Icon";
import { Roll } from "@/components/ui/Roll";

export interface ServiceRow {
  id: string;
  title: string;
  short: string;
  href: string;
  image: ImageAsset;
}

/**
 * Lista editorial de servicios. Con mouse, una foto pequeña sigue al cursor
 * sobre la fila activa (patrón clásico de índice editorial). En táctil la
 * foto no aparece: las filas son enlaces directos a WhatsApp.
 */
export function ServiceRows({ rows, cta }: { rows: ServiceRow[]; cta: string }) {
  const listRef = useRef<HTMLUListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const placed = useRef(false);

  useEffect(() => {
    const list = listRef.current;
    const preview = previewRef.current;
    if (!list || !preview || !matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    const x = gsap.quickTo(preview, "x", { duration: 0.6, ease: "expo.out" });
    const y = gsap.quickTo(preview, "y", { duration: 0.6, ease: "expo.out" });
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = list.getBoundingClientRect();
      const px = event.clientX - box.left;
      const py = event.clientY - box.top;
      /* La primera vez la foto aparece donde está el cursor, sin viajar desde la esquina. */
      if (placed.current) {
        x(px);
        y(py);
      } else {
        x(px, px);
        y(py, py);
        placed.current = true;
      }
      const row = (event.target as Element).closest<HTMLElement>("[data-row]");
      setActive(row ? Number(row.dataset.row) : null);
    };
    const onLeave = () => {
      placed.current = false;
      setActive(null);
    };
    list.addEventListener("pointermove", onMove);
    list.addEventListener("pointerleave", onLeave);
    return () => {
      list.removeEventListener("pointermove", onMove);
      list.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <ul ref={listRef} className="relative">
      {rows.map((row, index) => (
        <li key={row.id} data-reveal="up" data-reveal-delay={index * 0.05}>
          <a
            href={row.href}
            target="_blank"
            rel="noopener noreferrer"
            data-row={index}
            className={
              "group relative grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 gap-y-2 py-7 " +
              "transition-colors duration-300 hover:bg-cream-100 sm:py-9 " +
              (index > 0 ? "border-t border-line " : "") +
              "lg:grid-cols-12 lg:gap-x-6 lg:px-2"
            }
          >
            <span className="mono-label text-ink-faint lg:col-span-1">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="font-serif text-[2.1rem] leading-none tracking-tight text-ink transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-2 sm:text-5xl lg:col-span-5">
              {row.title}
            </h3>
            <p className="col-start-2 text-base leading-relaxed text-ink-soft lg:col-span-4 lg:col-start-auto">
              {row.short}
            </p>
            <span className="mono-label col-start-2 inline-flex items-center gap-2 text-wine lg:col-span-2 lg:col-start-auto lg:justify-self-end">
              <Roll>{cta}</Roll>
              <Icon name="arrowRight" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </a>
        </li>
      ))}

      {/* Vista previa que sigue al cursor (solo con mouse). */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block"
      >
        <div
          className={
            "relative -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg shadow-[0_24px_60px_-20px_rgb(43_29_20/0.5)] " +
            "h-48 w-64 transition-[opacity,transform] duration-500 ease-[var(--ease-out-expo)] " +
            (active === null ? "scale-90 opacity-0" : "scale-100 opacity-100")
          }
        >
          {rows.map((row, index) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={row.id}
              src={row.image.srcSmall}
              alt=""
              loading="lazy"
              className={
                "absolute inset-0 h-full w-full object-cover transition-opacity duration-300 " +
                (active === index ? "opacity-100" : "opacity-0")
              }
            />
          ))}
        </div>
      </div>
    </ul>
  );
}
