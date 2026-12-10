import { image } from "@/data/gallery";
import { site } from "@/data/site";
import { getDictionary, type Locale } from "@/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Ruler } from "@/components/ui/Ruler";

interface AboutSectionProps {
  locale: Locale;
  /**
   * `full`: /nosotros, bajo la cabecera de página (que ya lleva el título) y
   * con el texto completo. `summary`: otras páginas, con título y resumen.
   */
  variant?: "summary" | "full";
  index?: string;
}

/**
 * La historia del taller en formato editorial: dos fotos de proceso
 * enmarcadas como ficha (fijas al bajar en escritorio), la frase de entrada
 * como cita grande en serif, el texto y las cifras con la cinta métrica.
 */
export function AboutSection({ locale, variant = "summary", index }: AboutSectionProps) {
  const dict = getDictionary(locale);
  const t = dict.about;
  const paragraphs = variant === "full" ? t.body : t.body.slice(0, 2);

  const figures = [
    { slug: "confeccion", alt: t.lead, fig: "FIG. 01" },
    { slug: "patronaje", alt: dict.services.items.medida.title, fig: "FIG. 02" },
  ];

  return (
    <section id="nosotros" className="relative overflow-x-clip bg-cream-50">
      <div className="container-page grid gap-14 py-20 sm:py-28 lg:grid-cols-12 lg:gap-10 lg:py-36">
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-4 lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
            {figures.map(({ slug, alt, fig }, i) => (
              <figure key={slug} className={i === 1 ? "mt-12" : undefined}>
                <div className="relative overflow-hidden rounded-lg ring-1 ring-line">
                  <div data-parallax={i === 1 ? "-0.12" : "0.12"} className="scale-[1.12]">
                    <Photo
                      asset={image(slug)}
                      alt={alt}
                      sizes="(min-width: 1024px) 20vw, 46vw"
                      className="aspect-[3/4] w-full object-cover"
                    />
                  </div>
                  <span aria-hidden="true" className="crosshair absolute left-3 top-3 text-cream-50/80" />
                </div>
                <figcaption className="mono-label mt-3 text-ink-faint">{fig}</figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-8">
          {variant === "summary" && (
            <>
              <p data-reveal="up" className="mono-label text-ink-faint">
                {index && `${index} — `}
                {t.eyebrow}
              </p>
              <h2 data-reveal="lines" className="mt-5 text-[clamp(2.6rem,5vw,4.75rem)] leading-[0.95] text-ink">
                {t.title}
              </h2>
            </>
          )}
          {variant === "full" && (
            <p data-reveal="up" className="mono-label text-ink-faint">
              {index && `${index} — `}
              {t.eyebrow}
            </p>
          )}

          {/* La frase de entrada, como cita */}
          <blockquote data-reveal="lines" className="mt-8 font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.02] tracking-tight text-wine">
            «{t.lead}»
          </blockquote>

          <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-ink-soft">
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} data-reveal="up">
                {paragraph}
              </p>
            ))}
          </div>

          <dl className="mt-12 grid max-w-2xl grid-cols-2 border-y border-line">
            <div className="border-r border-line py-6 pr-6">
              <dt className="mono-label text-ink-faint">{t.stats.years}</dt>
              <dd className="mt-3 font-serif text-6xl leading-none text-ink sm:text-7xl">+{site.experienceYears}</dd>
            </div>
            <div className="py-6 pl-6">
              <dt className="mono-label text-ink-faint">{t.stats.handmade}</dt>
              <dd className="mt-3 font-serif text-6xl leading-none text-ink sm:text-7xl">100%</dd>
            </div>
          </dl>
          <Ruler draw cm={16} className="mt-6 w-full max-w-2xl text-ink/50" />

          <ButtonLink href={whatsappUrl(dict.whatsapp.generic)} icon="whatsapp" variant="outline" size="lg" className="mt-10">
            {t.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
