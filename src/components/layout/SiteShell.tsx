import { Instrument_Serif, Inter, Inter_Tight, JetBrains_Mono } from "next/font/google";
import type { ReactNode } from "react";
import { getDictionary, type Locale } from "@/i18n";
import { Analytics } from "@/components/Analytics";
import { Reveals } from "@/components/motion/Reveals";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { WhatsAppFab } from "./WhatsAppFab";

/* `next/font` descarga y auto-hospeda las fuentes en build, así que
   funcionan en el export estático sin pedirle nada a Google en runtime. */
const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-inter-tight",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

/**
 * Corre en <head> antes de pintar:
 * - `motion-ok`: hay JS y no se pidió movimiento reducido, así que las
 *   entradas pueden empezar ocultas. Si en 4 s nada de GSAP arrancó, se quita
 *   para que el contenido nunca quede escondido.
 * - `intro`: la cortina de tela del home, una vez por sesión.
 */
const BOOT = `(function(){var d=document.documentElement;try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('motion-ok');var p=location.pathname;if((p==='/'||p==='/en'||p==='/en/')&&!sessionStorage.getItem('jc-intro')){d.classList.add('intro');sessionStorage.setItem('jc-intro','1')}setTimeout(function(){if(!window.__jcMotion){d.classList.remove('motion-ok','intro')}},4000)}catch(e){}})();`;

/**
 * Estructura común a los dos idiomas. Existe porque el sitio tiene dos
 * layouts raíz —uno por idioma, cada uno con su `<html lang>`— y todo lo
 * demás es idéntico entre ellos.
 */
export function SiteShell({ locale, children }: { locale: Locale; children: ReactNode }) {
  const dict = getDictionary(locale);
  const fonts = [instrumentSerif, interTight, inter, jetbrainsMono].map((f) => f.variable).join(" ");

  return (
    /* El script de arranque cambia las clases de <html> antes de hidratar. */
    <html lang={locale} className={fonts} suppressHydrationWarning>
      {/* En el App Router un <head> en el layout raíz es válido; esa regla del lint
          es del Pages Router. `next/script` no sirve aquí: no emite el script en
          línea y correría después de pintar, con un parpadeo del contenido. */}
      {/* eslint-disable-next-line @next/next/no-head-element */}
      <head>
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body id="top" className="min-h-dvh antialiased">
        <a
          href="#contenido"
          className={
            "sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] " +
            "focus:rounded-lg focus:bg-ink focus:px-5 focus:py-3 focus:text-cream-50"
          }
        >
          {dict.nav.skipToContent}
        </a>

        <Navbar locale={locale} />
        <main id="contenido" className="pt-[var(--header-height)]">
          {children}
        </main>
        <Footer locale={locale} />
        <WhatsAppFab locale={locale} />
        <SmoothScroll />
        <Reveals />
        <Analytics />
      </body>
    </html>
  );
}
