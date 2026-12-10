"use client";

import { useEffect, useRef } from "react";
import { image } from "@/data/gallery";
import { site } from "@/data/site";
import { getDictionary, type Locale } from "@/i18n";
import { gsap, ScrollTrigger } from "@/components/motion/gsap";
import { Photo } from "@/components/ui/Photo";
import { Ruler } from "@/components/ui/Ruler";

/**
 * Portada del taller sobre el vino de la marca (pedida por el cliente el
 * 2026-12-09: es la excepción al vino «solo en el CTA»).
 *
 * Al llegar, el panel se queda fijo (`sticky`) y crece desde un recuadro
 * hasta llenar la pantalla. Es sticky
 * y no un pin de GSAP: el pin cambia a `position: fixed` y Chrome lo cuenta
 * como salto de diseño (CLS ≈ 1 medido en el lab).
 *
 * El texto entra una sola vez al llegar la sección y vive dentro del área
 * del recuadro, así nunca queda oculto ni recortado si uno se detiene con
 * el panel a medio abrir. Sin JS o con movimiento reducido se ve abierta.
 */
/** `index`: número de la sección en la página («02»); sin él, solo la etiqueta. */
export function WorkshopCover({ locale, index }: { locale: Locale; index?: string }) {
  const dict = getDictionary(locale);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section || !document.documentElement.classList.contains("motion-ok")) return;

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(section);
      const text = q("[data-cover-text] > *");
      gsap.set(text, { opacity: 0, y: 24 });
      const reveal = gsap.timeline({ paused: true }).to(text, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "expo.out",
        stagger: 0.08,
      });

      ScrollTrigger.create({ trigger: section, start: "top 70%", once: true, onEnter: () => reveal.play() });

      const mobile = window.innerWidth < 768;
      gsap
        .timeline({
          scrollTrigger: { trigger: section, start: "top top", end: "bottom bottom", scrub: true },
        })
        .fromTo(
          q("[data-cover-panel]"),
          /* Menos recorte arriba que abajo: la cara del sastre está arriba de la foto. */
          { clipPath: mobile ? "inset(9% 5% 20% 5% round 14px)" : "inset(10% 12% 18% 12% round 18px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "power2.inOut" },
        )
        /* El zoom se ancla en la cara (53 % 16 % de la foto) para no sacarla de cuadro. */
        .fromTo(
          q("[data-cover-photo]"),
          { scale: 1.2, transformOrigin: "53% 16%" },
          { scale: 1, ease: "power2.inOut" },
          0,
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} data-cover className="relative bg-cream-200 text-cream-50">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
      <div data-cover-panel className="fabric absolute inset-0 overflow-hidden">
        <div data-cover-photo className="absolute inset-0 will-change-transform">
          <Photo
            asset={image("taller")}
            alt={dict.cover.imageAlt}
            sizes="100vw"
            className="h-full w-full object-cover object-[53%_12%]"
          />
        </div>
        <div aria-hidden="true" className="absolute inset-0 bg-wine/55 mix-blend-multiply" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-wine-dark/80 via-transparent to-transparent" />

        {/* Márgenes iguales o mayores que el recuadro inicial: el texto se ve completo desde el principio. */}
        <div className="relative flex h-full flex-col justify-end px-[9%] pb-[23svh] lg:px-[15%] lg:pb-[21svh]">
          <div data-cover-text>
            <p className="mono-label text-cream-50/75">{index && `${index} — `}{dict.cover.eyebrow}</p>
            <h2 className="mt-4 text-[clamp(4rem,13vw,11.5rem)] leading-[0.95] tracking-tight">
              {site.name}
            </h2>
            <div className="mt-8 flex flex-col gap-5 border-t border-cream-50/25 pt-6 sm:flex-row sm:items-end sm:justify-between">
              <p className="max-w-xl text-lg text-cream-50/90 sm:text-xl">{dict.cover.subtitle}</p>
              <div className="flex flex-col gap-3 sm:items-end">
                <Ruler className="w-56 text-cream-50/75" />
                <p className="mono-label text-cream-50/80">
                  {dict.cover.experience} · WhatsApp {site.whatsapp.display}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
