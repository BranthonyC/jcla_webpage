"use client";

import { useEffect, useRef, useState } from "react";
import type { ImageAsset } from "@/data/gallery";
import { ScrollTrigger } from "@/components/motion/gsap";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Roll } from "@/components/ui/Roll";

export interface ShowcaseItem {
  id: string;
  title: string;
  description: string;
  bullets: string[];
  href: string;
  image: ImageAsset;
  alt: string;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Recorrido de servicios: una foto enmarcada como ficha técnica se queda
 * fija a la izquierda (sticky) y cambia, con un barrido de abajo hacia
 * arriba, según el servicio que se lee a la derecha. Un índice lateral
 * marca en cuál va la persona.
 *
 * Sin JS se ve la primera foto y la lista completa; en celular cada
 * servicio trae su propia foto y no hay columna fija.
 */
export function ServicesShowcase({
  items,
  cta,
  headingLevel: Heading = "h3",
}: {
  items: ShowcaseItem[];
  cta: string;
  headingLevel?: "h2" | "h3";
}) {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const triggers = Array.from(root.querySelectorAll<HTMLElement>("[data-service]")).map((el, i) =>
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        onToggle: (self) => self.isActive && setActive(i),
      }),
    );
    return () => triggers.forEach((t) => t.kill());
  }, []);

  const current = items[active];

  return (
    <div ref={ref} className="grid gap-16 lg:grid-cols-12 lg:gap-10">
      {/* Columna fija: la ficha con la foto */}
      <div className="hidden lg:col-span-6 lg:block">
        <div className="sticky top-[calc(var(--header-height)+1.5rem)] flex h-[calc(100svh-var(--header-height)-3rem)] max-h-[46rem] gap-5">
          {/* Índice lateral */}
          <ol className="flex flex-col justify-center gap-3" aria-hidden="true">
            {items.map((item, i) => (
              <li key={item.id} className="flex items-center gap-2">
                <span
                  className={
                    "h-px transition-all duration-500 ease-[var(--ease-out-expo)] " +
                    (i === active ? "w-8 bg-wine" : "w-4 bg-ink/30")
                  }
                />
                <span className={"mono-label transition-colors " + (i === active ? "text-wine" : "text-ink-faint")}>
                  {pad(i + 1)}
                </span>
              </li>
            ))}
          </ol>

          <figure className="relative flex-1 overflow-hidden rounded-xl bg-ink ring-1 ring-line">
            {items.map((item, i) => (
              <div
                key={item.id}
                className={
                  "absolute inset-0 transition-[clip-path] duration-[900ms] ease-[var(--ease-in-out-expo)] " +
                  (i <= active ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(100%_0_0_0)]")
                }
                style={{ zIndex: i }}
              >
                <Photo
                  asset={item.image}
                  alt={i === active ? item.alt : ""}
                  sizes="(min-width: 1024px) 44vw, 0px"
                  eager={i < 2}
                  className={
                    "h-full w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] " +
                    (i === active ? "scale-100" : "scale-110")
                  }
                />
              </div>
            ))}
            <div aria-hidden="true" className="absolute inset-0 z-10 bg-gradient-to-t from-ink/70 via-transparent to-ink/30" />

            {/* Marcas de ficha técnica sobre la foto */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20 text-cream-50">
              {["left-4 top-4", "right-4 top-4", "left-4 bottom-4", "right-4 bottom-4"].map((pos) => (
                <span key={pos} className={`crosshair absolute ${pos} opacity-70`} />
              ))}
              <p className="mono-label absolute left-10 top-[0.85rem] text-cream-50/85">
                FIG. {pad(active + 1)} / {pad(items.length)}
              </p>
              {/* Cota vertical */}
              <span className="absolute bottom-16 right-6 top-14 w-px bg-cream-50/40" />
              <span className="absolute right-[1.15rem] top-14 h-px w-3 bg-cream-50/60" />
              <span className="absolute bottom-16 right-[1.15rem] h-px w-3 bg-cream-50/60" />
              <p className="mono-label absolute right-8 top-1/2 -translate-y-1/2 rotate-90 origin-right text-cream-50/70">
                {current.title}
              </p>
              <p className="absolute bottom-5 left-6 right-16 font-serif text-3xl leading-none">
                {current.title}
              </p>
            </div>
          </figure>
        </div>
      </div>

      {/* Los servicios */}
      <ol className="lg:col-span-6">
        {items.map((item, i) => (
          <li
            key={item.id}
            data-service
            className="flex flex-col justify-center border-t border-line py-12 first:border-t-0 first:pt-0 lg:min-h-[78svh] lg:py-16"
          >
            <div className="overflow-hidden rounded-lg lg:hidden">
              <Photo asset={item.image} alt={item.alt} sizes="100vw" className="aspect-[4/3] w-full object-cover" />
            </div>

            <p className="mono-label mt-6 flex items-center gap-3 text-ink-faint lg:mt-0">
              <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-md bg-ink px-1.5 text-cream-50">
                {pad(i + 1)}
              </span>
              FIG. {pad(i + 1)} / {pad(items.length)}
            </p>

            <Heading className="mt-6 font-serif text-[clamp(2.75rem,5vw,5rem)] font-normal leading-[0.95] tracking-tight text-ink">
              {item.title}
            </Heading>

            <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-soft">{item.description}</p>

            <ul className="mt-8 max-w-lg border-t border-line">
              {item.bullets.map((bullet, b) => (
                <li key={bullet} className="mono-label flex items-center gap-4 border-b border-line py-3 text-ink">
                  <span className="text-ink-faint">
                    {pad(i + 1)}.{b + 1}
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 self-start py-2 font-display text-base font-medium text-wine"
            >
              <Icon name="whatsapp" size={18} />
              <Roll>{cta}</Roll>
              <Icon name="arrowRight" size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
