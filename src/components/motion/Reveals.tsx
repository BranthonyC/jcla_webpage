"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger, SplitText } from "./gsap";

declare global {
  interface Window {
    __jcMotion?: boolean;
  }
}

/**
 * Entradas al hacer scroll, declaradas con atributos en el HTML:
 *
 * - `data-reveal="lines"`: el texto sube línea por línea desde una máscara.
 * - `data-reveal="up"`: el bloque sube y aparece.
 * - `data-reveal-delay="0.1"`: retraso en segundos.
 * - `data-parallax="-0.12"`: se desplaza con el scroll (fracción de su alto).
 *   Solo transform: nunca deja texto a media opacidad.
 * - `data-draw`: líneas SVG que se trazan al entrar.
 *
 * Las entradas se disparan una sola vez y terminan siempre, sin importar
 * dónde se detenga el scroll: ningún texto queda a media opacidad si uno
 * se detiene a medias.
 */
export function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    window.__jcMotion = true;
    const root = document.documentElement;
    if (prefersReducedMotion()) {
      root.classList.remove("motion-ok");
      return;
    }

    const splits: SplitText[] = [];
    const ctx = gsap.context(() => {
      const delayOf = (el: Element) => Number(el.getAttribute("data-reveal-delay") ?? 0);

      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "reveal-line" });
        splits.push(split);
        gsap.set(el, { opacity: 1 });
        gsap.from(split.lines, {
          yPercent: 105,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.08,
          delay: delayOf(el),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="up"]').forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "expo.out",
            delay: delayOf(el),
            scrollTrigger: { trigger: el, start: "top 90%", once: true },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.getAttribute("data-parallax"));
        gsap.fromTo(
          el,
          { yPercent: -amount * 50 },
          {
            yPercent: amount * 50,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });

      gsap.utils.toArray<SVGElement>("[data-draw]").forEach((svg) => {
        const paths = svg.querySelectorAll(
          ":is(path, line, polyline, circle, rect):not([data-nodraw]):not([data-fill]):not(defs *):not(.illo-anim *):not(.smil-dot)",
        );
        /* Primero se trazan las líneas; después entran los rellenos y los textos. */
        const tl = gsap.timeline({ scrollTrigger: { trigger: svg, start: "top 80%", once: true } });
        tl.from(paths, { drawSVG: 0, duration: 1.4, ease: "power2.inOut", stagger: 0.025 });
        tl.from(svg.querySelectorAll("[data-fill], text"), { opacity: 0, duration: 0.6, stagger: 0.015 }, 0.5);
      });
    });

    /* Las fuentes cambian el alto de las líneas: recalcular cuando carguen. */
    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      ctx.revert();
      splits.forEach((split) => split.revert());
    };
  }, [pathname]);

  return null;
}
