import { cn } from "@/lib/utils";

const UNIT = 25; // unidades de viewBox por centímetro

/**
 * Cinta métrica de sastre: el motivo de regla del flyer, ahora con lo que
 * la hace leer como medida (marcas de centímetro, medio y cuarto, y los
 * números). Es decorativa: el color sale de `currentColor` y el ancho lo
 * da la clase; el alto se ajusta solo.
 */
export function Ruler({
  className = "",
  cm: CM = 8,
  draw = false,
}: {
  className?: string;
  /** Centímetros que mide la cinta. */
  cm?: number;
  /** Se traza al entrar en pantalla (ver `data-draw` en Reveals). */
  draw?: boolean;
}) {
  /* Sin tailwind-merge, dos clases `text-*` o `w-*` compiten por orden de CSS:
     los valores por defecto solo van si no llegó uno propio. */
  const color = /(^|\s)text-/.test(className) ? "" : "text-ink/45";
  const width = /(^|\s)w-/.test(className) ? "" : "w-48";
  const ticks = Array.from({ length: CM * 4 + 1 }, (_, i) => i);

  return (
    <svg
      {...(draw ? { "data-draw": "" } : {})}
      viewBox={`0 0 ${CM * UNIT + 2} 30`}
      className={cn("h-auto", width, color, className)}
      aria-hidden="true"
      focusable="false"
      fill="none"
      stroke="currentColor"
      strokeLinecap="square"
    >
      {/* Cuerpo de la cinta */}
      <rect x="0.5" y="0.5" width={CM * UNIT + 1} height="29" rx="2" strokeWidth="1" opacity="0.55" />
      {ticks.map((i) => {
        const x = 1 + (i * UNIT) / 4;
        const length = i % 4 === 0 ? 11 : i % 2 === 0 ? 7.5 : 4.5;
        return <path key={i} d={`M${x} 1v${length}`} strokeWidth={i % 4 === 0 ? 1.3 : 0.9} />;
      })}
      {Array.from({ length: CM - 1 }, (_, i) => i + 1).map((n) => (
        <text
          key={n}
          x={1 + n * UNIT}
          y="24.5"
          textAnchor="middle"
          fill="currentColor"
          stroke="none"
          style={{ fontFamily: "var(--font-mono)", fontSize: 9, letterSpacing: 0 }}
        >
          {n}
        </text>
      ))}
      <text
        x="5"
        y="24.5"
        fill="currentColor"
        stroke="none"
        style={{ fontFamily: "var(--font-mono)", fontSize: 7, letterSpacing: "0.04em" }}
      >
        CM
      </text>
    </svg>
  );
}
