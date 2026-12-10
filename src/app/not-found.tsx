import "./globals.css";
import type { Metadata } from "next";
import { site } from "@/data/site";
import { getDictionary, path } from "@/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { SiteShell } from "@/components/layout/SiteShell";
import { ButtonLink } from "@/components/ui/Button";
import { Ruler } from "@/components/ui/Ruler";

/**
 * 404 global. Vive en la raíz de `app/` y no dentro de un route group
 * porque Next solo toma de ahí la página de "no encontrado"; y como el
 * proyecto no tiene `app/layout.tsx` (son dos layouts raíz, uno por
 * idioma), esta página emite su propio documento a través de `SiteShell`.
 *
 * Se exporta como `out/404.html`, que es lo que sirve GitHub Pages ante
 * cualquier ruta desconocida. Va en español por ser el idioma base.
 */
/* No hereda metadatos de ningún layout, así que los declara por su cuenta. */
export const metadata: Metadata = {
  title: `${getDictionary("es").notFound.title} | ${site.name}`,
  robots: { index: false, follow: true },
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }] },
};

export default function NotFound() {
  const dict = getDictionary("es");

  return (
    <SiteShell locale="es">
      <section className="relative overflow-x-clip bg-cream-100">
        <div aria-hidden="true" className="paper-grid absolute inset-0" />
        <div className="container-page relative flex min-h-[70svh] flex-col justify-center py-20 sm:py-28">
          <p className="mono-label text-ink-faint">ERROR 404 — {dict.notFound.title}</p>
          <p aria-hidden="true" className="mt-4 font-serif text-[clamp(7rem,28vw,22rem)] leading-[0.8] tracking-tight text-wine">
            404
          </p>
          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.95] text-ink lg:col-span-7">{dict.notFound.title}</h1>
            <p className="max-w-md text-lg leading-relaxed text-ink-soft lg:col-span-5 lg:justify-self-end">
              {dict.notFound.body}
            </p>
          </div>
          <Ruler cm={36} className="mt-10 hidden w-full text-ink/50 sm:block" />
          <Ruler cm={12} className="mt-10 w-full text-ink/50 sm:hidden" />

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={path("home", "es")} size="lg" icon="arrowRight" iconAfter>
              {dict.notFound.home}
            </ButtonLink>
            <ButtonLink href={whatsappUrl(dict.whatsapp.generic)} variant="outline" size="lg" icon="whatsapp">
              {dict.finalCta.button}
            </ButtonLink>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
