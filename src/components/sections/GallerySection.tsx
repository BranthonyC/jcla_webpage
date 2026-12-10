import { gallery, galleryHighlights } from "@/data/gallery";
import { getDictionary, path, type Locale } from "@/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { GalleryGrid } from "./GalleryGrid";

interface GallerySectionProps {
  locale: Locale;
  /**
   * `full`: todo el portafolio, bajo la cabecera de /galeria (sin título
   * propio). `highlights`: seis destacados con su título, para otras páginas.
   */
  variant?: "highlights" | "full";
  index?: string;
}

export function GallerySection({ locale, variant = "highlights", index }: GallerySectionProps) {
  const dict = getDictionary(locale);
  const t = dict.gallery;
  const items = variant === "full" ? gallery : galleryHighlights.slice(0, 6);

  return (
    <section id="galeria" className="relative overflow-x-clip bg-cream-100">
      <div aria-hidden="true" className="paper-grid absolute inset-0" />

      <div className="container-page relative py-20 sm:py-28 lg:pb-40">
        {variant === "highlights" && (
          <div className="mb-14 grid gap-8 lg:mb-20 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p data-reveal="up" className="mono-label text-ink-faint">
                {index && `${index} — `}
                {t.eyebrow}
              </p>
              <h2 data-reveal="lines" className="mt-5 text-[clamp(2.8rem,6.5vw,6.5rem)] leading-[0.95] text-ink">
                {t.title}
              </h2>
            </div>
            <p data-reveal="up" className="max-w-sm text-lg leading-relaxed text-ink-soft lg:col-span-4 lg:justify-self-end">
              {t.subtitle}
            </p>
          </div>
        )}

        <GalleryGrid items={items} locale={locale} />

        <div className="mt-20 flex flex-col items-start gap-3 border-t border-line pt-10 sm:flex-row sm:items-center lg:mt-32">
          <ButtonLink href={whatsappUrl(dict.whatsapp.galleryInquiry)} size="lg" icon="whatsapp" className="w-full sm:w-auto">
            {t.cta}
          </ButtonLink>
          {variant === "highlights" && (
            <ButtonLink
              href={path("gallery", locale)}
              variant="outline"
              size="lg"
              icon="arrowRight"
              iconAfter
              className="w-full sm:w-auto"
            >
              {t.viewAll}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
