import { image } from "@/data/gallery";
import { services } from "@/data/services";
import { getDictionary, type Locale } from "@/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ServiceRows, type ServiceRow } from "./ServiceRows";

interface ServicesSectionProps {
  locale: Locale;
  /** En /servicios se muestra la descripción larga y los bullets. */
  detailed?: boolean;
  as?: "h1" | "h2";
  tone?: "cream" | "white" | "sand";
}

/* Foto de la vista previa por servicio. Las de stock son provisionales. */
const PREVIEW: Record<string, string> = {
  alteraciones: "alteraciones",
  zippers: "stock-prensatelas",
  tallas: "stock-maquina-manos",
  ruedos: "stock-ruedos-jeans",
  medida: "patronaje",
};

/**
 * Versión del home: índice editorial sobre papel de patronaje, con dos
 * fotos en celdas de la retícula que se desplazan a distinta velocidad.
 */
function ServicesIndex({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.services;
  const rows: ServiceRow[] = services.map((service) => {
    const copy = t.items[service.id];
    return {
      id: service.id,
      title: copy.title,
      short: copy.short,
      href: whatsappUrl(dict.whatsapp.serviceInquiry(copy.title.toLowerCase())),
      image: image(PREVIEW[service.id]),
    };
  });

  return (
    <section id="servicios" className="relative overflow-hidden bg-cream-100">
      <div aria-hidden="true" className="paper-grid absolute inset-0" />

      <div className="container-page relative py-24 sm:py-32 lg:py-40">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <p data-reveal="up" className="mono-label text-ink-faint">
              01 — {t.eyebrow}
            </p>
            <h2 data-reveal="lines" className="mt-5 text-[clamp(3.25rem,8vw,8rem)] leading-[0.92] text-ink">
              {t.title}
            </h2>
            <p data-reveal="up" className="mt-8 max-w-md text-lg leading-relaxed text-ink-soft">
              {t.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 items-start gap-4 sm:gap-6 lg:col-span-6">
            <figure className="overflow-hidden rounded-lg ring-1 ring-line">
              <div data-parallax="0.14" className="scale-[1.14]">
                <Photo
                  asset={image("stock-cinta-saten")}
                  alt={t.photoAlts.cinta}
                  sizes="(min-width: 1024px) 24vw, 45vw"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
            </figure>
            <figure className="mt-16 overflow-hidden rounded-lg ring-1 ring-line sm:mt-28">
              <div data-parallax="-0.14" className="scale-[1.14]">
                <Photo
                  asset={image("stock-ruedos-jeans")}
                  alt={t.photoAlts.ruedos}
                  sizes="(min-width: 1024px) 24vw, 45vw"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <figcaption className="mono-label border-t border-line bg-cream-50 px-3 py-2 text-ink-faint">
                {dict.services.items.ruedos.title}
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="mt-20 rounded-xl bg-cream-50 px-5 ring-1 ring-line sm:px-8 lg:mt-28 lg:px-10">
          <ServiceRows rows={rows} cta={t.rowCta} />
        </div>

        <div data-reveal="up" className="mt-12 flex justify-start">
          <ButtonLink href={whatsappUrl(dict.whatsapp.fittingIntro)} size="lg" icon="whatsapp" className="w-full sm:w-auto">
            {t.ctaSection}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function ServicesSection({
  locale,
  detailed = false,
  as = "h2",
  tone = "white",
}: ServicesSectionProps) {
  const dict = getDictionary(locale);

  if (!detailed) return <ServicesIndex locale={locale} />;

  return (
    <Section id="servicios" tone={tone}>
      <SectionTitle
        eyebrow={dict.services.eyebrow}
        title={dict.services.title}
        subtitle={dict.services.subtitle}
        as={as}
      />

      {detailed && (
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => {
          const copy = dict.services.items[service.id];
          /* Los dos servicios con foto ocupan la fila completa. Además de
             darles jerarquía —son los de ticket más alto— hace que los
             cinco servicios llenen el grid sin dejar huecos: una fila
             completa, una fila de tres, y otra fila completa. */
          const wide = detailed && service.featured;

          return (
            <article
              key={service.id}
              className={cn(
                "group flex flex-col overflow-hidden rounded-2xl border border-brand-700/12 bg-cream-50",
                "transition-shadow duration-300 hover:shadow-md",
                wide && "lg:col-span-3 lg:flex-row",
              )}
            >
              {wide && service.image && (
                <div className="lg:w-[38%] lg:shrink-0">
                  <Photo
                    asset={image(service.image)}
                    alt={copy.title}
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="h-52 w-full object-cover sm:h-64 lg:h-full"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-100">
                  <Icon name={service.icon} size={24} />
                </span>

                <h3 className="mt-5 font-display text-xl font-semibold text-ink">{copy.title}</h3>

                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">
                  {detailed ? copy.description : copy.short}
                </p>

                {detailed && (
                  <ul className="mt-5 space-y-2">
                    {copy.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5 text-sm text-ink-soft">
                        <Icon name="check" size={16} className="mt-0.5 shrink-0 text-brand-600" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                )}

                <a
                  href={whatsappUrl(dict.whatsapp.serviceInquiry(copy.title.toLowerCase()))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 self-start font-display text-sm font-medium text-brand-700 transition-colors hover:text-brand-900"
                >
                  <Icon name="whatsapp" size={17} />
                  {dict.services.ctaCard}
                  <Icon
                    name="arrowRight"
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </article>
          );
        })}
      </div>
      )}
    </Section>
  );
}
