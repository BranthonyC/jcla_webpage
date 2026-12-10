"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

/**
 * Punto único de entrada a GSAP: registra los plugins una vez y reexporta.
 * Desde la 3.13 todos los plugins de GSAP vienen gratis en el paquete `gsap`.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin);
}

/** Movimiento reducido pedido por el sistema: sin scroll suave ni scrubs. */
export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger, SplitText };
