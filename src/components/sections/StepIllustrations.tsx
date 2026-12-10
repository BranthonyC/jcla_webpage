import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n";

/**
 * Ilustraciones de los cuatro pasos, dibujadas como fichas técnicas de
 * patronaje: dibujo de línea con rellenos de papel, cotas con flechas,
 * llamadas numeradas, rayado de tela y el cajetín de la ficha.
 *
 * Al entrar se trazan (`data-draw`); los rellenos (`data-fill`) y los textos
 * aparecen después. Lo punteado lleva `data-nodraw` porque el trazado usa el
 * mismo `stroke-dasharray`. Cada una tiene un movimiento continuo pequeño
 * (`.illo-anim`) que solo corre con la tarjeta en pantalla.
 *
 * Si más adelante hay animaciones en Rive (.riv), se cambian aquí sin
 * tocar la sección.
 */

type Labels = Dictionary["how"]["illo"];

interface IlloProps {
  labels: Labels;
  /** Etiqueta del paso para el cajetín («Precio el mismo día»). */
  tag: string;
}

const INK = "var(--color-ink)";
const WINE = "var(--color-wine)";
const PAPER = "var(--color-cream-50)";
const SAND = "var(--color-cream-200)";

const mono = (size = 7.5, fill = INK) =>
  ({ fontFamily: "var(--font-mono)", fontSize: size, letterSpacing: "0.06em", fill, stroke: "none" }) as const;

/** Lienzo común: marcas de registro, defs (flecha y rayado) y el cajetín. */
function Sheet({ id, n, tag, label, children }: { id: string; n: number; tag: string; label: string; children: ReactNode }) {
  const corners: Array<[number, number]> = [
    [14, 14],
    [466, 14],
    [14, 346],
    [466, 346],
  ];
  return (
    <svg
      data-draw
      viewBox="0 0 480 360"
      role="img"
      aria-label={label}
      className="h-auto w-full max-w-[34rem]"
      fill="none"
      stroke={INK}
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <defs>
        <marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0 0.8L7 4L0 7.2" fill="none" stroke={INK} strokeWidth="1.1" />
        </marker>
        <pattern id={`${id}-hatch`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="5" stroke={INK} strokeWidth="0.55" opacity="0.32" />
        </pattern>
        <pattern id={`${id}-twill`} width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
          <line x1="0" y1="0" x2="0" y2="4" stroke={WINE} strokeWidth="0.7" opacity="0.35" />
        </pattern>
      </defs>

      {corners.map(([x, y]) => (
        <path key={`${x}-${y}`} d={`M${x - 5} ${y}h10M${x} ${y - 5}v10`} strokeWidth={0.8} opacity={0.5} />
      ))}

      {children}

      {/* Cajetín de la ficha */}
      <g data-fill>
        <rect x="286" y="304" width="180" height="42" fill={PAPER} strokeWidth={0.9} />
        <path d="M286 324h180M364 324v22" strokeWidth={0.9} />
        <text x="293" y="318" style={mono(6.4)}>
          {`FIG. 0${n} — ${tag.toUpperCase()}`}
        </text>
        <text x="293" y="338" style={mono(7.2)}>
          ESC 1:5
        </text>
        <text x="371" y="338" style={mono(7.2, WINE)}>
          JC ATELIER
        </text>
      </g>
    </svg>
  );
}

/** Llamada numerada: círculo con número, guía y texto. */
function Callout({ n, x, y, tx, ty, label, anchor = "start" }: { n: number; x: number; y: number; tx: number; ty: number; label: string; anchor?: "start" | "end" }) {
  const labelX = anchor === "start" ? tx + 13 : tx - 13;
  /* Ancho aproximado del texto mono (0.66 em por carácter) para el fondo de papel. */
  const width = label.length * 4.75 + 8;
  const boxX = anchor === "start" ? labelX - 4 : labelX - width + 4;
  return (
    <g>
      <path d={`M${x} ${y}L${tx} ${ty}`} strokeWidth={0.8} />
      <rect x={boxX} y={ty - 6} width={width} height={12} fill={PAPER} stroke="none" data-fill />
      <circle cx={x} cy={y} r="2" fill={INK} stroke="none" data-fill />
      <circle cx={tx} cy={ty} r="8" fill={PAPER} strokeWidth={0.9} data-fill />
      <text x={tx} y={ty + 2.6} textAnchor="middle" style={mono(7.5)}>
        {n}
      </text>
      <text x={labelX} y={ty + 2.6} textAnchor={anchor} style={mono(7.2)}>
        {label.toUpperCase()}
      </text>
    </g>
  );
}

/** Cota con flechas en los dos extremos. */
function Dim({ id, d, label, lx, ly, anchor = "middle" }: { id: string; d: string; label: string; lx: number; ly: number; anchor?: "start" | "middle" | "end" }) {
  return (
    <g>
      <path d={d} stroke={WINE} strokeWidth={0.9} markerStart={`url(#${id}-arrow)`} markerEnd={`url(#${id}-arrow)`} />
      <text x={lx} y={ly} textAnchor={anchor} style={mono(7.5, WINE)}>
        {label}
      </text>
    </g>
  );
}

/* ———————————————————————————————————————————————————————————————— */

/** Paso 1: la foto de la prenda y la pregunta, en un chat. */
export function IlloQuote({ labels, tag }: IlloProps) {
  const id = "q";
  const c = labels.callouts.quote;
  return (
    <Sheet id={id} n={1} tag={tag} label={labels.chat}>
      {/* Teléfono */}
      <rect x="150" y="26" width="150" height="270" rx="24" fill={PAPER} data-fill />
      <rect x="150" y="26" width="150" height="270" rx="24" />
      <rect x="157" y="33" width="136" height="256" rx="18" strokeWidth={0.8} opacity={0.6} />
      <rect x="205" y="38" width="40" height="9" rx="4.5" fill={INK} stroke="none" data-fill />
      {/* Cabecera del chat */}
      <path d="M157 64h136" strokeWidth={0.8} />
      <circle cx="173" cy="56" r="6" fill={WINE} stroke="none" data-fill />
      <text x="184" y="58.5" style={mono(6.5)}>
        JC ATELIER
      </text>
      <circle cx="285" cy="56" r="1.6" fill={WINE} stroke="none" data-fill />

      {/* Burbuja con la foto: un jean con el ruedo marcado */}
      <rect x="208" y="72" width="78" height="104" rx="8" fill={SAND} data-fill />
      <rect x="208" y="72" width="78" height="104" rx="8" />
      <g strokeWidth={1.1}>
        <path d="M226 84h42l4 76h-17l-4-52-4 52h-17z" fill={`url(#${id}-hatch)`} />
        <path d="M226 90h42M247 90v18" />
        <path d="M230 90c0 7 5 11 11 11M264 90c0 7-5 11-11 11" strokeWidth={0.8} />
        <circle cx="231" cy="94" r="1.2" fill={INK} stroke="none" data-fill />
        <circle cx="263" cy="94" r="1.2" fill={INK} stroke="none" data-fill />
      </g>
      <path d="M220 150h56" data-nodraw stroke={WINE} strokeDasharray="3 3" strokeWidth={1.1} />
      <Dim id={id} d="M281 150v10" label="−3 CM" lx={281} ly={170} anchor="end" />
      <text x="214" y="171" style={mono(5.8)}>
        {labels.photo.toUpperCase()}
      </text>

      {/* Pregunta (propia) con doble check */}
      <rect x="170" y="184" width="116" height="22" rx="7" fill={WINE} stroke="none" data-fill />
      <text x="176" y="198" style={mono(5.4, PAPER)}>
        {labels.chat.toUpperCase().slice(0, 30)}
      </text>
      <path d="M270 211l2.5 2.5 4.5-5M274 211l2.5 2.5 4.5-5" stroke={WINE} strokeWidth={1} />

      {/* Respuesta del taller */}
      <rect x="164" y="220" width="104" height="22" rx="7" fill={PAPER} data-fill />
      <rect x="164" y="220" width="104" height="22" rx="7" />
      <text x="170" y="234" style={mono(5.4)}>
        {labels.reply.toUpperCase().slice(0, 28)}
      </text>

      {/* Escribiendo… */}
      <rect x="164" y="250" width="34" height="16" rx="8" fill={SAND} data-fill />
      <g className="illo-anim illo-typing" fill={INK} stroke="none">
        <circle cx="174" cy="258" r="2" />
        <circle cx="181" cy="258" r="2" />
        <circle cx="188" cy="258" r="2" />
      </g>

      {/* Barra de escritura */}
      <rect x="164" y="272" width="98" height="14" rx="7" strokeWidth={0.8} />
      <circle cx="277" cy="279" r="8" fill={WINE} stroke="none" data-fill />
      <path d="M273.5 279h6M277 275.5l3.5 3.5-3.5 3.5" stroke={PAPER} strokeWidth={1.1} />

      <Callout n={1} x={210} y={110} tx={96} ty={96} label={c[0]} anchor="end" />
      <Callout n={2} x={170} y={195} tx={96} ty={196} label={c[1]} anchor="end" />
      <Callout n={3} x={268} y={231} tx={340} ty={240} label={c[2]} />
    </Sheet>
  );
}

/** Paso 2: la recolección. Plano de calles, de tu casa al taller. */
export function IlloRoute({ labels, tag }: IlloProps) {
  const id = "r";
  const c = labels.callouts.route;
  const route = "M104 252H104V200H236V128H330V84";
  /* Manzanas del plano: [x, y, ancho, alto] */
  const blocks: Array<[number, number, number, number]> = [
    [40, 40, 56, 76],
    [112, 40, 108, 76],
    [244, 40, 76, 76],
    [40, 136, 56, 56],
    [112, 136, 108, 56],
    [244, 136, 76, 56],
    [338, 96, 100, 96],
    [40, 208, 48, 84],
    [120, 208, 100, 84],
    [244, 208, 76, 84],
    [338, 208, 100, 84],
  ];
  return (
    <Sheet id={id} n={2} tag={tag} label={labels.route}>
      {/* Manzanas */}
      {blocks.map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} rx="4" fill={`url(#${id}-hatch)`} strokeWidth={0.9} />
      ))}
      {/* Taller: manzana propia con toldo */}
      <rect x="338" y="40" width="100" height="40" rx="4" fill={PAPER} data-fill />
      <rect x="338" y="40" width="100" height="40" rx="4" />
      <path d="M346 56h84l-6 10h-72z" fill={`url(#${id}-twill)`} />
      <path d="M346 56h84l-6 10h-72z" />
      <path d="M356 66v14M420 66v14M374 80v-9h28v9" strokeWidth={1} />
      {/* Tijeras en el letrero */}
      <circle cx="381" cy="48" r="3" strokeWidth={0.9} />
      <circle cx="395" cy="48" r="3" strokeWidth={0.9} />
      <path d="M384 47l12-6M392 47l-12-6" strokeWidth={0.9} />

      {/* Casa */}
      <path d="M86 292v-26l18-14 18 14v26z" fill={PAPER} data-fill />
      <path d="M86 292v-26l18-14 18 14v26z" />
      <path d="M98 292v-12h12v12M82 268l22-18 22 18" strokeWidth={1} />

      {/* Ruta */}
      <path d={route} data-nodraw stroke={WINE} strokeWidth={2} strokeDasharray="5 5" />
      <g className="illo-anim">
        <circle r="7" fill={PAPER} stroke={WINE} strokeWidth={1.4}>
          <animateMotion dur="4.5s" begin="indefinite" fill="freeze" path={route} rotate="0" />
        </circle>
        <circle r="3" fill={WINE} stroke="none">
          <animateMotion dur="4.5s" begin="indefinite" fill="freeze" path={route} rotate="0" />
        </circle>
      </g>

      {/* Pin del destino */}
      <circle cx="330" cy="84" r="10" className="illo-anim illo-pulse" stroke={WINE} strokeWidth={1} />
      <circle cx="330" cy="84" r="4" fill={WINE} stroke="none" data-fill />

      {/* Norte y escala */}
      <g strokeWidth={0.9}>
        <path d="M452 210l6 16-6-4-6 4z" fill={INK} data-fill />
        <text x="452" y="240" textAnchor="middle" style={mono(7)}>
          N
        </text>
        <path d="M40 318h80M40 314v8M80 316v4M120 314v8" />
        <text x="40" y="334" style={mono(6.5)}>
          0
        </text>
        <text x="120" y="334" textAnchor="middle" style={mono(6.5)}>
          500 M
        </text>
      </g>

      <Callout n={1} x={104} y={262} tx={170} ty={322} label={c[0]} />
      <Callout n={2} x={388} y={48} tx={316} ty={24} label={c[1]} anchor="end" />
      <Callout n={3} x={236} y={176} tx={278} ty={200} label={c[2]} />
    </Sheet>
  );
}

/** Paso 3: en el taller. Máquina recta industrial cosiendo la prenda. */
export function IlloStitch({ labels, tag }: IlloProps) {
  const id = "s";
  const c = labels.callouts.stitch;
  return (
    <Sheet id={id} n={3} tag={tag} label={labels.stitch}>
      {/* Mesa */}
      <path d="M30 262h420" strokeWidth={1.4} />
      <path d="M60 262v34M420 262v34" strokeWidth={1} />

      {/* Base y columna */}
      <path d="M112 236h288v26H112z" fill={PAPER} data-fill />
      <path d="M112 236h288v26H112z" />
      <path d="M330 236V118c0-14 10-24 24-24h18c14 0 24 10 24 24v118" fill={PAPER} data-fill />
      <path d="M330 236V118c0-14 10-24 24-24h18c14 0 24 10 24 24v118" />
      {/* Brazo y cabezal */}
      <path d="M128 92h222v38H178v66h-50z" fill={PAPER} data-fill />
      <path d="M128 92h222v38H178v66h-50z" />
      <path d="M140 104h40M140 112h28" strokeWidth={0.8} opacity={0.7} />
      <rect x="248" y="100" width="62" height="14" rx="3" strokeWidth={0.8} />
      <text x="254" y="110" style={mono(6.5, WINE)}>
        JC-01
      </text>

      {/* Volante */}
      <g className="illo-anim illo-spin" style={{ transformOrigin: "418px 140px" }}>
        <circle cx="418" cy="140" r="26" fill={PAPER} />
        <circle cx="418" cy="140" r="5" />
        <path d="M418 114v52M392 140h52M400 122l36 36M436 122l-36 36" strokeWidth={0.8} />
      </g>

      {/* Carrete y recorrido del hilo */}
      <rect x="238" y="58" width="20" height="30" rx="2" fill={SAND} data-fill />
      <rect x="238" y="58" width="20" height="30" rx="2" />
      <path d="M234 58h28M234 88h28M248 88v4" />
      <path d="M248 58c0-18-50-18-84 0l-10 40" data-nodraw stroke={WINE} strokeDasharray="2 3" strokeWidth={0.9} />
      <circle cx="152" cy="140" r="5" />

      {/* Tela sobre la base, bajo la aguja: la costura llega hasta la aguja */}
      <path d="M58 248l22-16h196l-22 16z" fill={PAPER} data-fill />
      <path d="M58 248l22-16h196l-22 16z" fill={`url(#${id}-twill)`} />
      <path d="M58 248l22-16h196l-22 16z" />
      <path d="M84 240h60" data-nodraw stroke={WINE} strokeWidth={1.5} strokeDasharray="6 4" className="illo-anim illo-stitch" />
      <path d="M150 240h96" data-nodraw stroke={WINE} strokeWidth={0.8} strokeDasharray="1 5" opacity={0.6} />

      {/* Barra de aguja, aguja y prensatelas */}
      <g className="illo-anim illo-needle">
        <path d="M146 196v30" strokeWidth={2.2} />
        <path d="M146 226v12" strokeWidth={1} stroke={WINE} />
      </g>
      <path d="M156 196v28h-22l-4 10h30" strokeWidth={1.1} />

      <Dim id={id} d="M104 274h20" label="3 MM" lx={114} ly={288} />
      <path d="M104 244v28M124 244v28" strokeWidth={0.6} opacity={0.5} />

      <Callout n={1} x={146} y={232} tx={104} ty={176} label={c[0]} anchor="end" />
      <Callout n={2} x={134} y={232} tx={104} ty={204} label={c[1]} anchor="end" />
      <Callout n={3} x={96} y={240} tx={60} ty={300} label={c[2]} anchor="end" />
    </Sheet>
  );
}

/** Paso 4: lista y de vuelta. Camisa en gancho con su etiqueta y las cotas. */
export function IlloReady({ labels, tag }: IlloProps) {
  const id = "d";
  const c = labels.callouts.ready;
  return (
    <Sheet id={id} n={4} tag={tag} label={labels.ready}>
      {/* Riel */}
      <path d="M150 30h170" strokeWidth={1.4} />
      {/* Gancho */}
      <path d="M232 30v10c0 6 5 9 10 9s9-4 9-9" strokeWidth={1.2} />
      <path d="M232 52l-84 40h168z" strokeWidth={1.2} />

      {/* Camisa */}
      <path
        d="M196 80l-46 22-20 62 24 8 14-38v152h120V134l14 38 24-8-20-62-46-22c-6 10-18 16-30 16s-24-6-30-16z"
        fill={PAPER}
        data-fill
      />
      <path d="M196 80l-46 22-20 62 24 8 14-38v152h120V134l14 38 24-8-20-62-46-22c-6 10-18 16-30 16s-24-6-30-16z" />
      {/* Cuello y tapeta */}
      <path d="M196 80l14 24 16-8M256 80l-14 24-16-8" />
      <path d="M220 104v180M232 104v180" strokeWidth={0.9} />
      {[124, 152, 180, 208, 236, 264].map((y) => (
        <circle key={y} cx="226" cy={y} r="2.6" fill={SAND} strokeWidth={0.9} data-fill />
      ))}
      {/* Bolsillo y canesú */}
      <path d="M176 140h28v30l-14 6-14-6z" strokeWidth={1} />
      <path d="M168 112c20 6 96 6 116 0" data-nodraw strokeDasharray="2 3" strokeWidth={0.8} />
      {/* Puños */}
      <path d="M134 152l22 8M318 152l-22 8" strokeWidth={1} />
      {/* Pespuntes del ruedo */}
      <path d="M170 276h112" data-nodraw stroke={WINE} strokeDasharray="3 3" strokeWidth={1} />

      {/* Cotas */}
      <Dim id={id} d="M352 96v190" label="74 CM" lx={360} ly={194} anchor="start" />
      <path d="M318 96h40M290 286h68" strokeWidth={0.6} opacity={0.5} />

      {/* Etiqueta que se mece */}
      <g className="illo-anim illo-swing" style={{ transformOrigin: "286px 120px" }}>
        <path d="M286 120l-6 54" stroke={WINE} strokeWidth={0.9} />
        <path d="M258 174h44l8 12v28h-60v-28z" fill={PAPER} data-fill />
        <path d="M258 174h44l8 12v28h-60v-28z" stroke={WINE} />
        <circle cx="280" cy="182" r="2.4" stroke={WINE} />
        <path d="M262 200l5 5 9-10" stroke={WINE} strokeWidth={1.6} />
        <text x="280" y="206" style={mono(7.5, WINE)}>
          {labels.ready.toUpperCase()}
        </text>
      </g>

      <Callout n={1} x={168} y={220} tx={122} ty={220} label={c[0]} anchor="end" />
      <Callout n={2} x={258} y={206} tx={122} ty={262} label={c[1]} anchor="end" />
    </Sheet>
  );
}

export const STEP_ILLUSTRATIONS = [IlloQuote, IlloRoute, IlloStitch, IlloReady];
