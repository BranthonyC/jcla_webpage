import { site } from "@/data/site";
import { getDictionary, type Locale } from "@/i18n";
import { instagramUrl, whatsappUrl } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon";
import { FittingRequest } from "@/components/ui/FittingRequest";
import { Ruler } from "@/components/ui/Ruler";

/**
 * Cierre de página: el CTA principal del sitio.
 *
 * Va sobre el vino de la marca para separarse del resto y concentra las
 * dos formas de empezar: el armador de fitting, para quien ya sabe qué
 * necesita, y el WhatsApp directo, para quien solo quiere preguntar.
 */
/** `index`: número de la sección en la página («02»); sin él, solo la etiqueta. */
export function FinalCta({ locale, index }: { locale: Locale; index?: string }) {
  const dict = getDictionary(locale);

  return (
    <section id="contacto" className="fabric py-24 text-cream-50 sm:py-32 lg:py-40">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-5">
          <p data-reveal="up" className="mono-label text-cream-50/65">
            {index && `${index} — `}{dict.finalCta.eyebrow}
          </p>

          <h2 data-reveal="lines" className="mt-5 text-[clamp(2.8rem,5.5vw,5rem)] leading-[0.95]">
            {dict.finalCta.title}
          </h2>

          <Ruler className="mt-6 w-56 text-cream-50/70" />

          <p className="mt-6 max-w-md text-lg leading-relaxed text-cream-50/85">
            {dict.finalCta.body}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl(dict.whatsapp.generic)}
              target="_blank"
              rel="noopener noreferrer"
              className={
                "wipe inline-flex h-14 items-center justify-center gap-2.5 whitespace-nowrap " +
                "rounded-lg bg-cream-50 px-7 font-display text-base font-medium " +
                "text-ink transition-colors duration-300 hover:text-cream-50 [--wipe:var(--color-ink)]"
              }
            >
              <Icon name="whatsapp" size={22} />
              {site.whatsapp.display}
            </a>

            <a
              href={instagramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="wipe inline-flex h-14 items-center justify-center gap-2.5 whitespace-nowrap rounded-lg border border-cream-50/35 px-7 font-display text-base transition-colors duration-300 hover:text-ink [--wipe:var(--color-cream-50)]"
            >
              <Icon name="instagram" size={20} />
              {dict.finalCta.instagram}
            </a>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="mb-6 lg:mb-7">
            <p className="mono-label text-cream-50/65">{dict.fitting.eyebrow}</p>
            <h3 className="mt-3 font-serif text-3xl font-normal sm:text-4xl">
              {dict.fitting.title}
            </h3>
            <p className="mt-2 text-cream-50/80">{dict.fitting.subtitle}</p>
          </div>

          <FittingRequest locale={locale} />
        </div>
      </div>
    </section>
  );
}
