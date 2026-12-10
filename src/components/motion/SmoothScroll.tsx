"use client";

import Lenis from "lenis";
import { useEffect } from "react";
import { gsap, prefersReducedMotion, ScrollTrigger } from "./gsap";

declare global {
  interface Window {
    jcLenis?: Lenis;
  }
}

/**
 * Scroll suave con Lenis, sincronizado con ScrollTrigger.
 *
 * `lerp: 0.22`: con 0.12, medido aquí, tardaba 640 ms
 * en llegar a destino contra 155 ms del scroll nativo, y con el trackpad de
 * Mac (que ya trae su inercia) se sentía lento. 0.22 llega en ~400 ms y
 * conserva el deslizamiento. En táctil Lenis no interviene (`syncTouch`
 * apagado): el teléfono conserva su inercia nativa, que es la que la gente
 * espera. Con movimiento reducido no se monta.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({ lerp: 0.22, wheelMultiplier: 1, anchors: { offset: -88 } });
    window.jcLenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.jcLenis;
    };
  }, []);

  return null;
}
