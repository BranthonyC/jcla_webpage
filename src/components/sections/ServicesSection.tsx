import { image } from "@/data/gallery";
import { services } from "@/data/services";
import { getDictionary, type Locale } from "@/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { Ruler } from "@/components/ui/Ruler";
import { ServicesShowcase, type ShowcaseItem } from "./ServicesShowcase";

/* Foto de cada servicio en el recorrido. Las de stock son provisionales. */
const SERVICE_PHOTO: Record<string, string> = {
  alteraciones: "alteraciones",
  zippers: "stock-prensatelas",
  tallas: "stock-cinta-saten",
  ruedos: "stock-ruedos-jeans",
  medida: "patronaje",
};

function showcaseItems(locale: Locale): ShowcaseItem[] {
  const dict = getDictionary(locale);
  return services.map((service) => {
    const copy = dict.services.items[service.id];
    return {
      id: service.id,
      title: copy.title,
      description: copy.description,
      bullets: copy.bullets,
      href: whatsappUrl(dict.whatsapp.serviceInquiry(copy.title.toLowerCase())),
      image: image(SERVICE_PHOTO[service.id]),
      alt: copy.title,
    };
  });
}

/**
 * El recorrido de servicios con su cierre. Lo comparten el home (bajo su
 * cabecera) y /servicios (bajo la cabecera de página, con los títulos de
 * cada servicio como h2).
 */
export function ServicesBody({ locale, headingLevel = "h3" }: { locale: Locale; headingLevel?: "h2" | "h3" }) {
  const dict = getDictionary(locale);
  const t = dict.services;

  return (
    /* overflow-x-clip y no hidden: hidden rompe el sticky de la ficha. */
    <section id="servicios-detalle" className="relative overflow-x-clip bg-cream-100">
      <div aria-hidden="true" className="paper-grid absolute inset-0" />
      <div className="container-page relative py-16 sm:py-24 lg:py-28">
        <ServicesShowcase items={showcaseItems(locale)} cta={t.ctaCard} headingLevel={headingLevel} />

        <div
          data-reveal="up"
          className="mt-16 flex flex-col items-start gap-5 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="max-w-md text-lg text-ink-soft">{t.subtitle}</p>
          <ButtonLink href={whatsappUrl(dict.whatsapp.fittingIntro)} size="lg" icon="whatsapp" className="w-full sm:w-auto">
            {t.ctaSection}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/**
 * Versión del home: cabecera grande con una cinta métrica de lado a lado
 * que se traza al entrar, y el recorrido de servicios con la ficha fija.
 */
export function ServicesSection({ locale, index }: { locale: Locale; index?: string }) {
  const dict = getDictionary(locale);
  const t = dict.services;

  return (
    <>
      <section id="servicios" className="relative overflow-x-clip bg-cream-100">
        <div aria-hidden="true" className="paper-grid absolute inset-0" />

        <div className="container-page relative pt-24 sm:pt-32 lg:pt-40">
          <div className="flex items-baseline justify-between gap-6">
            <p data-reveal="up" className="mono-label text-ink-faint">
              {index && `${index} — `}
              {t.eyebrow}
            </p>
            <p data-reveal="up" className="mono-label text-ink-faint">
              [ {String(services.length).padStart(2, "0")} — {t.title} ]
            </p>
          </div>

          <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h2 data-reveal="lines" className="text-[clamp(4rem,13vw,13rem)] leading-[0.95] text-ink lg:col-span-8">
              {t.title}
            </h2>
            <p data-reveal="up" className="max-w-sm text-lg leading-relaxed text-ink-soft lg:col-span-4 lg:justify-self-end lg:pb-6">
              {t.subtitle}
            </p>
          </div>

          {/* La cinta mide la sección de lado a lado. */}
          <div className="mt-10 text-ink/60">
            <Ruler cm={12} draw className="w-full sm:hidden" />
            <Ruler cm={36} draw className="hidden w-full sm:block" />
          </div>
        </div>
      </section>

      <ServicesBody locale={locale} />
    </>
  );
}
