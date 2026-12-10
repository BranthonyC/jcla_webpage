"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { image } from "@/data/gallery";
import { getDictionary, type Locale } from "@/i18n";
import { gsap, ScrollTrigger } from "@/components/motion/gsap";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Roll } from "@/components/ui/Roll";

/**
 * Trayectoria: el respaldo, no el mensaje principal (va después de los
 * servicios). Las fotos de artistas son referencia del trabajo y el
 * asterisco remite a la nota del footer; se retiran si alguien reclama.
 *
 * En escritorio el carril se queda fijo (`sticky`, no pin de GSAP: el pin
 * se mide como salto de diseño) y las tarjetas avanzan de lado con el
 * scroll vertical. En celular y con
 * movimiento reducido es un carrusel nativo con scroll-snap.
 */
const FEATURED = [
  { key: "postMalone", slug: "ig-post-malone", position: "object-[center_30%]" },
  { key: "fuerzaRegida", slug: "ig-fuerza-regida", position: "object-[center_40%]" },
] as const;

const MORE = [
  { key: "jeans", slug: "ig-jeans-grafiteados", position: "object-[center_20%]" },
  { key: "indigo", slug: "ig-chaqueta-indigo", position: "object-center" },
  { key: "highSociety", slug: "ig-high-society", position: "object-center" },
] as const;

export function TrajectorySection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.trajectory;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;

    /* En el carrusel nativo la barra sigue al scroll horizontal. */
    const nativeWrap = section.querySelector<HTMLElement>("[data-track-wrap]");
    const nativeBar = section.querySelector<HTMLElement>("[data-track-bar]");
    const onNativeScroll = () => {
      if (!nativeWrap || !nativeBar || nativeWrap.classList.contains("is-pinned")) return;
      const max = nativeWrap.scrollWidth - nativeWrap.clientWidth;
      nativeBar.style.transform = `scaleX(${max > 0 ? nativeWrap.scrollLeft / max : 0})`;
    };
    nativeWrap?.addEventListener("scroll", onNativeScroll, { passive: true });
    const removeNative = () => nativeWrap?.removeEventListener("scroll", onNativeScroll);

    if (!document.documentElement.classList.contains("motion-ok")) return removeNative;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const pin = section.querySelector<HTMLElement>("[data-track-pin]");
      const wrap = section.querySelector<HTMLElement>("[data-track-wrap]");
      const track = section.querySelector<HTMLElement>("[data-track]");
      const bar = section.querySelector<HTMLElement>("[data-track-bar]");
      if (!pin || !wrap || !track) return;

      wrap.classList.add("is-pinned");
      const distance = () => track.scrollWidth - wrap.clientWidth;
      /* El alto del contenedor es el recorrido: una pantalla más lo que avanza el carril. */
      const size = () => (pin.style.height = `${window.innerHeight + distance()}px`);
      size();
      ScrollTrigger.addEventListener("refreshInit", size);

      gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => bar && gsap.set(bar, { scaleX: self.progress }),
        },
      });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", size);
        pin.style.height = "";
        wrap.classList.remove("is-pinned");
      };
    });

    return () => {
      removeNative();
      mm.revert();
    };
  }, []);

  const cards = [
    ...FEATURED.map(({ key, slug, position }, i) => ({
      key,
      index: i + 1,
      wide: true,
      title: t.featured[key].title,
      body: t.featured[key].body as string | undefined,
      alt: t.featured[key].alt,
      href: locale === "es" ? (t.featured[key].href as string | undefined) : undefined,
      slug,
      position,
    })),
    ...MORE.map(({ key, slug, position }, i) => ({
      key,
      index: FEATURED.length + i + 1,
      wide: false,
      title: t.more[key].title,
      body: undefined,
      alt: t.more[key].alt,
      href: undefined,
      slug,
      position,
    })),
  ];

  return (
    <section ref={ref} id="trayectoria" className="overflow-x-clip bg-ink text-cream-50">
      {/* Créditos en movimiento */}
      <div className="group border-b border-cream-50/12 py-6">
        <p className="container-page mono-label text-cream-50/55">{t.creditsLabel}</p>
        <div className="mt-4 flex overflow-hidden">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 animate-[marquee_38s_linear_infinite] items-center gap-8 pr-8 group-hover:[animation-play-state:paused] motion-reduce:animate-none"
            >
              {[...t.credits, ...t.credits].map((name, i) => (
                <li key={`${name}-${i}`} className="flex items-center gap-8 whitespace-nowrap font-serif text-4xl italic sm:text-5xl">
                  {name}
                  <span aria-hidden="true" className="mono-label not-italic text-wine-light">✳</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <div className="container-page pt-24 sm:pt-32">
        <div className="grid gap-8 lg:grid-cols-12">
          <p data-reveal="up" className="mono-label text-cream-50/55 lg:col-span-12">
            04 — {t.eyebrow}
          </p>
          <h2 data-reveal="lines" className="text-[clamp(2.8rem,6.5vw,6.5rem)] leading-[0.92] lg:col-span-7">
            {t.title}
          </h2>
          <p data-reveal="up" className="max-w-md self-end text-lg leading-relaxed text-cream-50/75 lg:col-span-5 lg:justify-self-end">
            {t.subtitle}
          </p>
        </div>
      </div>

      <div data-track-pin className="relative">
      <div className="pb-24 pt-14 sm:pb-32 lg:sticky lg:top-0 lg:flex lg:h-[100svh] lg:flex-col lg:justify-center lg:py-0">
        <div
          data-track-wrap
          className="snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&.is-pinned]:snap-none [&.is-pinned]:overflow-visible"
        >
          <ul data-track className="flex w-max gap-5 px-5 sm:gap-6 sm:px-8 lg:px-12">
            {cards.map((card) => (
              <li
                key={card.key}
                className={
                  "flex shrink-0 snap-start flex-col " +
                  (card.wide ? "w-[82vw] sm:w-[30rem] lg:w-[min(30rem,52svh)]" : "w-[70vw] sm:w-[22rem] lg:w-[min(22rem,40svh)]")
                }
              >
                <div className="overflow-hidden rounded-lg">
                  <Photo
                    asset={image(card.slug)}
                    alt={card.alt}
                    sizes="(min-width: 1024px) 34rem, 82vw"
                    className={`aspect-[4/5] w-full object-cover ${card.position} ${card.wide ? "" : "lg:aspect-square"}`}
                  />
                </div>
                <p className="mono-label mt-4 text-cream-50/50">
                  {String(card.index).padStart(2, "0")} / {String(cards.length).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-normal leading-tight">{card.title}</h3>
                {card.body && <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-cream-50/70">{card.body}</p>}
                {card.href && (
                  <Link href={card.href} className="mono-label mt-4 inline-flex items-center gap-2 self-start py-2 text-cream-50">
                    <Roll>{t.readMore}</Roll>
                    <Icon name="arrowRight" size={14} />
                  </Link>
                )}
              </li>
            ))}

            <li className="flex w-[70vw] shrink-0 snap-start sm:w-[22rem] lg:w-[24rem]">
              <Link
                href="/blog/"
                className="fabric group flex w-full flex-col justify-between rounded-lg p-7 text-cream-50"
              >
                <span className="mono-label text-cream-50/70">Blog</span>
                <span className="font-serif text-4xl leading-tight">{t.blogLink}</span>
                <Icon name="arrowRight" size={28} className="transition-transform duration-500 group-hover:translate-x-2" />
              </Link>
            </li>
          </ul>
        </div>

        <div className="container-page mt-10 flex items-center gap-4">
          <div className="relative h-px flex-1 bg-cream-50/15">
            <div data-track-bar className="absolute inset-0 origin-left scale-x-0 bg-cream-50/70" />
          </div>
          <p className="mono-label hidden text-cream-50/55 lg:block">{t.scrollHint} ↓</p>
        </div>
      </div>
      </div>
    </section>
  );
}
