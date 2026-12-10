import type { ReactNode } from "react";

/**
 * Ilustraciones de línea de los cuatro pasos. Se trazan al entrar
 * (`data-draw`); lo punteado lleva `data-nodraw` porque el trazado usa el
 * mismo `stroke-dasharray` que lo punteado.
 *
 * Si más adelante hay animaciones en Rive (.riv), se cambian aquí sin
 * tocar la sección.
 */

interface Labels {
  chat: string;
  photo: string;
  route: string;
  stitch: string;
  ready: string;
}

const INK = "var(--color-ink)";
const WINE = "var(--color-wine)";

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg
      data-draw
      viewBox="0 0 400 320"
      role="img"
      aria-label={label}
      className="h-auto w-full max-w-[26rem]"
      fill="none"
      stroke={INK}
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

const monoText = {
  fontFamily: "var(--font-mono)",
  fontSize: 10,
  letterSpacing: "0.08em",
  fill: INK,
  stroke: "none",
} as const;

/** Paso 1: la foto de la prenda por WhatsApp. */
export function IlloQuote({ labels }: { labels: Labels }) {
  return (
    <Frame label={labels.chat}>
      <rect x="130" y="24" width="140" height="272" rx="20" />
      <path d="M182 38h36" />
      {/* Encuadre de cámara */}
      <path d="M150 82v-14h14M250 82v-14h-14M150 186v14h14M250 186v14h-14" stroke={WINE} />
      {/* Camisa */}
      <path d="M178 92l-18 12 8 18 10-5v58h44v-58l10 5 8-18-18-12c-4 8-10 12-22 12s-18-4-22-12z" />
      <path d="M200 104v70" data-nodraw strokeDasharray="2 4" />
      <text x="156" y="218" style={monoText}>
        {labels.photo.toUpperCase()}
      </text>
      {/* Burbuja: rellena de papel para tapar el borde del teléfono. */}
      <path
        d="M206 232h170a8 8 0 0 1 8 8v26a8 8 0 0 1-8 8H222l-16 14v-14a8 8 0 0 1-8-8v-26a8 8 0 0 1 8-8z"
        stroke={WINE}
        fill="var(--color-cream-50)"
      />
      <text x="212" y="257" style={{ ...monoText, fontSize: 8 }}>
        {labels.chat.toUpperCase()}
      </text>
    </Frame>
  );
}

/** Paso 2: la recolección. Casa → taller por una ruta punteada. */
export function IlloRoute({ labels }: { labels: Labels }) {
  const route = "M86 226C140 226 150 120 210 132s70 92 124 42";
  return (
    <Frame label={labels.route}>
      {/* Casa */}
      <path d="M50 236v-44l36-28 36 28v44z" />
      <path d="M74 236v-24h24v24" />
      {/* Taller: tijeras abiertas */}
      <circle cx="320" cy="96" r="12" />
      <circle cx="350" cy="110" r="12" />
      <path d="M330 104l40-40M340 100l-40-40" />
      {/* Ruta */}
      <path d={route} data-nodraw strokeDasharray="4 6" stroke={WINE} strokeWidth={1.6} />
      <circle r="4.5" fill={WINE} stroke="none" className="smil-dot">
        <animateMotion dur="4.5s" repeatCount="indefinite" path={route} />
      </circle>
      {/* Pin */}
      <path d="M210 120c-12 0-20-9-20-20 0-14 20-34 20-34s20 20 20 34c0 11-8 20-20 20z" />
      <circle cx="210" cy="98" r="6" />
      <text x="150" y="292" style={monoText}>
        {labels.route.toUpperCase()}
      </text>
    </Frame>
  );
}

/** Paso 3: en el taller. Pieza de patrón con su margen y el pespunte. */
export function IlloStitch({ labels }: { labels: Labels }) {
  return (
    <Frame label={labels.stitch}>
      {/* Pieza de pantalón */}
      <path d="M120 40h130l14 236H196l-16-150-16 150H96z" />
      {/* Margen de costura */}
      <path d="M130 52h110l12 212h-46l-26-180-26 180h-46z" data-nodraw strokeDasharray="5 5" stroke={WINE} />
      {/* Hilo al hilo */}
      <path d="M156 150v80M150 160l6-10 6 10M150 220l6 10 6-10" />
      {/* Piquetes */}
      <path d="M250 120l8-2M262 200l8-2" />
      {/* Aguja */}
      <path d="M300 92l40-56" strokeWidth={2} />
      <circle cx="337" cy="40" r="3" />
      <path d="M300 92c-10 8-24 12-38 6" stroke={WINE} />
      <text x="272" y="120" style={monoText}>
        {labels.stitch.toUpperCase()}
      </text>
    </Frame>
  );
}

/** Paso 4: lista y de vuelta. Camisa en gancho con su etiqueta. */
export function IlloReady({ labels }: { labels: Labels }) {
  return (
    <Frame label={labels.ready}>
      {/* Gancho */}
      <path d="M200 40a12 12 0 1 1 12 12c-6 0-12 4-12 10v8M200 70l-96 52h192z" />
      {/* Camisa */}
      <path d="M150 112l-30 20 14 30 16-8v124h100V154l16 8 14-30-30-20c-8 12-22 18-50 18s-42-6-50-18z" />
      <path d="M200 130v150" data-nodraw strokeDasharray="2 5" />
      <circle cx="210" cy="160" r="2.5" />
      <circle cx="210" cy="196" r="2.5" />
      <circle cx="210" cy="232" r="2.5" />
      {/* Etiqueta */}
      <path d="M276 150l20 70" stroke={WINE} />
      <rect x="282" y="218" width="76" height="40" rx="5" stroke={WINE} />
      <path d="M294 238l7 7 13-14" stroke={WINE} strokeWidth={1.8} />
      <text x="320" y="243" style={{ ...monoText, fill: WINE }}>
        {labels.ready.toUpperCase()}
      </text>
    </Frame>
  );
}

export const STEP_ILLUSTRATIONS = [IlloQuote, IlloRoute, IlloStitch, IlloReady];
