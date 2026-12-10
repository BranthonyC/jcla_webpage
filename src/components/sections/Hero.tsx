"use client";

import { useEffect, useRef } from "react";
import { image } from "@/data/gallery";
import { getDictionary, path, type Locale } from "@/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { gsap, SplitText } from "@/components/motion/gsap";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Ruler } from "@/components/ui/Ruler";
import { INTRO_DONE } from "./IntroCurtain";

/** Formato de medida: signo menos tipográfico y unidad en mono. */
function formatMeasure(value: number) {
  return value < 0 ? `−${Math.abs(value)}` : String(value);
}

/*
 * Dónde cae cada lectura sobre la foto. Lo vertical va en `svh` y no en %
 * del hero: en Safari el hero puede medir más que la pantalla y con % el
 * mosaico bajaba hasta encimarse con el texto (visto en el simulador de
 * iPhone). La tercera solo se ve en escritorio, donde hay aire para ella.
 */
const MEASURE_POS = [
  "left-[6%] top-[19svh] lg:left-[40%] lg:top-[20svh]",
  "hidden sm:flex sm:right-[6%] sm:top-[46svh] lg:right-[5%] lg:top-[22svh]",
  "hidden lg:flex lg:left-[82%] lg:top-[62svh]",
];

/**
 * Hero a pantalla completa, bajo el header flotante.
 *
 * La retícula de líneas finas es papel de patronaje; el mosaico vino es
 * donde aterriza la cortina de la intro, y las lecturas en mono («Cintura
 * 82 cm») son medidas de sastre sobre la foto.
 *
 * La foto es de stock (Unsplash) mientras llegan las del taller.
 */
export function Hero({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || !document.documentElement.classList.contains("motion-ok")) return;

    let split: SplitText | null = null;
    const q = gsap.utils.selector(section);
    const ctx = gsap.context(() => {}, section);

    const play = () =>
      ctx.add(() => {
        const title = q("[data-hero-title]")[0] as HTMLElement | undefined;
        if (title) split = SplitText.create(title, { type: "lines", mask: "lines", linesClass: "reveal-line" });
        gsap.set(q("[data-hero-reveal]"), { opacity: 1 });

        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from(q("[data-hero-media]"), { scale: 1.14, duration: 2.2 }, 0)
          .from(q("[data-hero-line='x']"), { scaleX: 0, duration: 1.4, stagger: 0.1 }, 0)
          .from(q("[data-hero-line='y']"), { scaleY: 0, duration: 1.4, stagger: 0.1 }, 0.1)
          .from(q("[data-hero-tile] > *"), { opacity: 0, y: 12, duration: 0.9, stagger: 0.08 }, 0.3);
        if (split) tl.from(split.lines, { yPercent: 105, duration: 1.2, stagger: 0.09 }, 0.15);
        tl.from(q("[data-hero-fade]"), { opacity: 0, y: 18, duration: 1, stagger: 0.08 }, 0.45);

        q("[data-measure]").forEach((el, i) => {
          const at = 0.7 + i * 0.18;
          tl.from(el.querySelector(".crosshair"), { scale: 0, rotate: 90, duration: 0.8 }, at);
          tl.from(el.querySelector("[data-leader]"), { scaleX: 0, duration: 0.9 }, at + 0.1);
          tl.from(el.querySelector("[data-measure-label]"), { opacity: 0, x: -8, duration: 0.6 }, at + 0.25);
          const num = el.querySelector<HTMLElement>("[data-count]");
          if (num) {
            const end = Number(num.dataset.count);
            const counter = { v: 0 };
            tl.to(
              counter,
              {
                v: end,
                duration: 1.1,
                ease: "power2.out",
                onUpdate: () => (num.textContent = formatMeasure(Math.round(counter.v))),
              },
              at + 0.25,
            );
          }
        });

        /* Al bajar, la foto se queda un poco atrás: profundidad sin mover el texto. */
        gsap.to(q("[data-hero-media]"), {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: section, start: "top top", end: "bottom top", scrub: true },
        });
      });

    const waiting = document.documentElement.classList.contains("intro");
    let fallback: number | undefined;
    if (waiting) {
      window.addEventListener(INTRO_DONE, play, { once: true });
      /* Por si la intro no termina: el hero entra igual. */
      fallback = window.setTimeout(play, 4200);
    } else {
      play();
    }
    const once = () => window.clearTimeout(fallback);
    window.addEventListener(INTRO_DONE, once, { once: true });

    return () => {
      window.removeEventListener(INTRO_DONE, play);
      window.removeEventListener(INTRO_DONE, once);
      window.clearTimeout(fallback);
      ctx.revert();
      split?.revert();
    };
  }, []);

  return (
    <section
      ref={ref}
      className="relative isolate -mt-[var(--header-height)] flex min-h-[100svh] flex-col overflow-hidden bg-ink text-cream-50"
    >
      {/* Foto y tintes */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 overflow-hidden">
        <div data-hero-media className="absolute inset-0 will-change-transform">
          <Photo
            asset={image("stock-corte-tela")}
            alt=""
            sizes="100vw"
            priority
            className="h-full w-full object-cover object-[55%_center]"
          />
        </div>
        <div className="absolute inset-0 bg-[#3a2416]/35 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/35 to-ink/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />
      </div>
      <span className="sr-only">{dict.hero.imageAlt}</span>

      {/* Retícula de patronaje */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[5]">
        <span data-hero-line="y" data-hero-reveal className="absolute inset-y-0 left-[58%] w-px origin-top bg-cream-50/22 lg:left-[58%]" />
        <span data-hero-line="y" data-hero-reveal className="absolute inset-y-0 left-[92%] w-px origin-top bg-cream-50/22 lg:left-[80%]" />
        <span data-hero-line="x" data-hero-reveal className="absolute inset-x-0 top-[13svh] h-px origin-left bg-cream-50/22 lg:top-[28svh]" />
        <span data-hero-line="x" data-hero-reveal className="absolute inset-x-0 top-[38svh] h-px origin-left bg-cream-50/22 lg:top-[68svh]" />
      </div>

      {/* Mosaico de tela: aquí aterriza la intro */}
      <div
        data-intro-target
        data-hero-tile
        className="fabric absolute left-[58%] right-[8%] top-[13svh] h-[25svh] flex flex-col justify-between rounded-[10px] p-3 sm:p-5 lg:right-[20%] lg:top-[28svh] lg:h-[40svh]"
      >
        <span className="mono-label text-cream-50/75">{dict.hero.tileLabel}</span>
        <span className="font-serif text-[1.35rem] leading-[1.05] sm:text-3xl lg:text-[2.6rem]">{dict.hero.tileTitle}</span>
        <span className="flex items-end justify-between gap-2">
          <span className="mono-label text-cream-50/75">{dict.hero.tileNote}</span>
          <Ruler className="hidden w-36 text-cream-50/75 sm:block" />
        </span>
      </div>

      {/* Lecturas de sastre */}
      {dict.hero.measures.map((m, i) => (
        <div
          key={m.label}
          data-measure
          data-hero-reveal
          aria-hidden="true"
          className={`absolute z-10 flex items-center gap-2 text-cream-50 ${MEASURE_POS[i]}`}
        >
          <span className="crosshair text-cream-50" />
          <span data-leader className="h-px w-8 origin-left bg-cream-50/50 sm:w-12" />
          <span data-measure-label className="mono-label flex flex-col leading-tight">
            <span className="text-cream-50/65">{m.label}</span>
            <span className="text-cream-50">
              <span data-count={m.value}>{formatMeasure(m.value)}</span> {m.unit}
            </span>
          </span>
        </div>
      ))}

      {/* Texto */}
      <div className="container-page relative mt-auto pb-28 pt-[52svh] sm:pb-16 lg:pt-40">
        <p data-hero-reveal data-hero-fade className="mono-label text-cream-50/75">
          {dict.hero.eyebrow}
        </p>

        <h1
          data-hero-title
          data-hero-reveal
          className="mt-4 max-w-[13ch] text-[clamp(2.9rem,8.2vw,8.25rem)] leading-[0.95] lg:max-w-[calc(58vw-max(3rem,(100vw-84rem)/2+3rem)-2.5rem)] lg:text-[clamp(4rem,6.4vw,8.25rem)]"
        >
          {dict.hero.title}
        </h1>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <p data-hero-reveal data-hero-fade className="max-w-md text-base leading-relaxed text-cream-50/85 sm:text-lg lg:col-span-5">
            {dict.hero.subtitle}
          </p>

          <div data-hero-reveal data-hero-fade className="flex flex-col gap-3 sm:flex-row lg:col-span-7 lg:justify-start">
            <ButtonLink href={whatsappUrl(dict.whatsapp.fittingIntro)} size="lg" icon="whatsapp" className="w-full sm:w-auto">
              {dict.hero.ctaPrimary}
            </ButtonLink>
            <ButtonLink
              href={path("services", locale)}
              variant="light"
              size="lg"
              icon="arrowRight"
              iconAfter
              className="w-full sm:w-auto"
            >
              {dict.hero.ctaSecondary}
            </ButtonLink>
          </div>
        </div>

        <div data-hero-reveal data-hero-fade className="mt-10 flex items-end justify-between gap-6 border-t border-cream-50/20 pt-5">
          <p className="mono-label max-w-xl text-cream-50/65">{dict.hero.credentials}</p>
          <p className="mono-label shrink-0 text-cream-50/65">
            {dict.hero.scrollHint} ↓
          </p>
        </div>
      </div>
    </section>
  );
}
