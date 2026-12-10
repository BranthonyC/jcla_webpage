"use client";

import { useEffect, useRef } from "react";
import { gsap, SplitText } from "@/components/motion/gsap";

export const INTRO_DONE = "jc:intro-done";

/**
 * Cortina de entrada del home: tela vino a pantalla completa con el nombre,
 * que se encoge hasta convertirse en el mosaico de tela del hero
 * (`[data-intro-target]`).
 *
 * Solo aparece si el script de arranque puso `html.intro` (una vez por
 * sesión, sin movimiento reducido). Es decorativa: `aria-hidden` y sin foco.
 */
export function IntroCurtain({ tagline }: { tagline: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const curtain = ref.current;
    if (!curtain || !root.classList.contains("intro")) return;

    const finish = () => {
      root.classList.remove("intro");
      window.jcLenis?.start();
      window.dispatchEvent(new Event(INTRO_DONE));
    };

    window.jcLenis?.stop();
    const word = curtain.querySelector<HTMLElement>("[data-intro-word]");
    const meta = curtain.querySelectorAll<HTMLElement>("[data-intro-meta]");
    const split = word ? SplitText.create(word, { type: "chars", mask: "chars", charsClass: "reveal-char" }) : null;

    const tl = gsap.timeline({ onComplete: finish });
    if (split) tl.from(split.chars, { yPercent: 110, duration: 0.9, ease: "expo.out", stagger: 0.035 });
    tl.from(meta, { opacity: 0, duration: 0.5 }, "<0.3");
    tl.to(meta, { opacity: 0, duration: 0.3 }, "+=0.35");
    if (split) tl.to(split.chars, { yPercent: -110, duration: 0.5, ease: "expo.in", stagger: 0.015 }, "<");

    /* Si la página no arrancó arriba (recarga a media página), no hay
       mosaico que alcanzar: la cortina solo se desvanece. */
    const target = document.querySelector<HTMLElement>("[data-intro-target]");
    if (target && window.scrollY < 10) {
      const r = target.getBoundingClientRect();
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      tl.to(curtain, {
        clipPath: `inset(${r.top}px ${vw - r.right}px ${vh - r.bottom}px ${r.left}px round 10px)`,
        duration: 1.15,
        ease: "expo.inOut",
      });
      tl.set(curtain, { opacity: 0 });
    } else {
      tl.to(curtain, { opacity: 0, duration: 0.6 });
    }

    /* «Deja que la gente cancele el movimiento» (HIG, Motion): cualquier
       clic, tecla, rueda o toque acelera la cortina hasta terminar. */
    const skip = () => tl.timeScale(6);
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    events.forEach((type) => window.addEventListener(type, skip, { once: true, passive: true }));

    return () => {
      events.forEach((type) => window.removeEventListener(type, skip));
      tl.kill();
      split?.revert();
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="intro-curtain fabric fixed inset-0 z-[70] flex-col items-center justify-center text-cream-50 [clip-path:inset(0px_0px_0px_0px_round_0px)]"
    >
      <span data-intro-word className="font-serif text-[clamp(3.5rem,12vw,10rem)] leading-none tracking-tight">
        JC Atelier
      </span>
      <span data-intro-meta className="mono-label mt-5 text-cream-50/70">
        {tagline}
      </span>
      <span data-intro-meta className="mono-label absolute bottom-6 left-6 text-cream-50/50">
        [ 00 — 30 ]
      </span>
    </div>
  );
}
