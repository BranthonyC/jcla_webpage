import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Ruler } from "./Ruler";

interface PageHeroProps {
  /** Etiqueta mono arriba a la izquierda. */
  eyebrow: string;
  /** Dato mono arriba a la derecha, entre corchetes («05 — Servicios»). */
  meta?: string;
  title: string;
  subtitle?: string;
  /** `lg` para títulos de una o dos palabras; `md` para frases. */
  size?: "lg" | "md";
  children?: ReactNode;
}

/**
 * Cabecera de las páginas internas, con el mismo lenguaje que el home:
 * papel de patronaje, título serif grande y la cinta métrica de lado a lado
 * que se traza al entrar. Lleva el único h1 de la página.
 */
export function PageHero({ eyebrow, meta, title, subtitle, size = "lg", children }: PageHeroProps) {
  return (
    <section className="relative overflow-x-clip bg-cream-100">
      <div aria-hidden="true" className="paper-grid absolute inset-0" />

      <div className="container-page relative pb-14 pt-16 sm:pb-20 sm:pt-24 lg:pt-28">
        <div className="flex items-baseline justify-between gap-6">
          <p data-reveal="up" className="mono-label text-ink-faint">
            {eyebrow}
          </p>
          {meta && (
            <p data-reveal="up" className="mono-label text-ink-faint">
              [ {meta} ]
            </p>
          )}
        </div>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1
            data-reveal="lines"
            className={cn(
              "leading-[0.95] text-ink",
              size === "lg"
                ? "text-[clamp(3.75rem,12vw,12rem)] lg:col-span-8"
                : "text-[clamp(2.75rem,6.5vw,6.75rem)] lg:col-span-9",
            )}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              data-reveal="up"
              className={cn(
                "max-w-sm text-lg leading-relaxed text-ink-soft lg:justify-self-end lg:pb-4",
                size === "lg" ? "lg:col-span-4" : "lg:col-span-3",
              )}
            >
              {subtitle}
            </p>
          )}
        </div>

        <div className="mt-10 text-ink/60">
          <Ruler cm={12} draw className="w-full sm:hidden" />
          <Ruler cm={36} draw className="hidden w-full sm:block" />
        </div>

        {children}
      </div>
    </section>
  );
}
