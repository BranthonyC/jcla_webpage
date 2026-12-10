"use client";

import { useEffect, useRef } from "react";
import { getDictionary, type Locale } from "@/i18n";
import { gsap } from "@/components/motion/gsap";
import { STEP_ILLUSTRATIONS } from "./StepIllustrations";

/**
 * El viaje de la prenda en cuatro tarjetas que se apilan al bajar: cada
 * paso se queda pegado arriba y el siguiente lo cubre mientras el anterior
 * se encoge un poco.
 *
 * El apilado es `position: sticky` (funciona aun sin JS y con movimiento
 * reducido); GSAP solo añade el encogimiento con scrub, que es transform.
 *
 * Es la sección que más fricción quita en este rubro: la objeción
 * frecuente no es el precio, es no saber cómo empieza el trámite.
 */
/** `index`: número de la sección en la página («02»); sin él, solo la etiqueta. */
export function HowItWorks({ locale, index }: { locale: Locale; index?: string }) {
  const dict = getDictionary(locale);
  const t = dict.how;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stack = ref.current;
    if (!stack) return;

    /* Los movimientos continuos de las ilustraciones solo corren en pantalla. */
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        entry.target.setAttribute("data-live", String(entry.isIntersecting));
        /* El recorrido de la moto (SMIL) arranca una sola vez, al verse la tarjeta. */
        if (entry.isIntersecting && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
          entry.target.querySelectorAll<SVGAnimationElement>("animateMotion:not([data-done])").forEach((anim) => {
            anim.setAttribute("data-done", "");
            anim.beginElement();
          });
        }
      });
    });
    stack.querySelectorAll("[data-stack-card]").forEach((card) => io.observe(card));
    if (!document.documentElement.classList.contains("motion-ok")) return () => io.disconnect();

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-stack-card]", stack);
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const inner = card.querySelector("[data-stack-inner]");
        const shade = card.querySelector("[data-stack-shade]");
        const trigger = { trigger: next, start: "top bottom", end: "top 15%", scrub: true };
        gsap.to(inner, { scale: 0.93, ease: "none", scrollTrigger: trigger });
        gsap.to(shade, { opacity: 0.18, ease: "none", scrollTrigger: trigger });
      });
    }, stack);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section id="como-funciona" className="relative bg-cream-200">
      <div className="container-page pt-24 sm:pt-32 lg:pt-40">
        <div className="grid gap-8 lg:grid-cols-12">
          <p data-reveal="up" className="mono-label text-ink-faint lg:col-span-12">
            {index && `${index} — `}{t.eyebrow}
          </p>
          <h2 data-reveal="lines" className="text-[clamp(2.6rem,5.6vw,5.5rem)] leading-[0.95] text-ink lg:col-span-8">
            {t.title}
          </h2>
          <p data-reveal="up" className="max-w-sm self-end text-lg leading-relaxed text-ink-soft lg:col-span-4 lg:justify-self-end">
            {t.subtitle}
          </p>
        </div>
      </div>

      <div ref={ref} className="container-page mt-14 pb-24 sm:pb-32 lg:mt-20">
        <ol>
          {t.steps.map((step, index) => {
            const Illo = STEP_ILLUSTRATIONS[index];
            return (
              <li
                key={step.title}
                data-stack-card
                data-live="false"
                className="sticky top-[calc(var(--header-height)+0.5rem)] pb-5"
              >
                <div
                  data-stack-inner
                  className={
                    "relative grid origin-top overflow-hidden rounded-[18px] bg-cream-50 ring-1 ring-line will-change-transform " +
                    "shadow-[0_-12px_40px_-24px_rgb(43_29_20/0.35)] lg:min-h-[min(36rem,calc(100svh-var(--header-height)-3rem))] lg:grid-cols-2"
                  }
                >
                  <div aria-hidden="true" className="paper-grid absolute inset-0 opacity-60" />

                  <div className="relative flex flex-col justify-between gap-10 p-6 sm:p-10 lg:p-14">
                    <p className="mono-label flex items-center gap-3 text-ink-faint">
                      <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-md bg-ink px-1.5 text-cream-50">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {t.stepLabel} {index + 1} {t.of} {t.steps.length}
                    </p>

                    <div>
                      <h3 className="font-serif text-[clamp(2.4rem,4.6vw,4.25rem)] font-normal leading-[0.95] tracking-tight text-ink">
                        {step.title}
                      </h3>
                      <p className="mt-5 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">{step.body}</p>
                    </div>

                    <span className="mono-label inline-flex items-center gap-2 self-start rounded-md border border-ink/15 bg-cream-100 px-3 py-2 text-ink">
                      <span className="h-1.5 w-1.5 rounded-full bg-wine" aria-hidden="true" />
                      {step.tag}
                    </span>
                  </div>

                  <div className="relative flex items-center justify-center border-t border-line p-6 sm:p-10 lg:border-l lg:border-t-0">
                    <Illo labels={t.illo} tag={step.tag} />
                  </div>

                  <div
                    data-stack-shade
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-ink opacity-0"
                  />
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
