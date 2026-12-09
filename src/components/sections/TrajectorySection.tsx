import Link from "next/link";
import { image } from "@/data/gallery";
import { getDictionary, type Locale } from "@/i18n";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";

/**
 * Trayectoria: el respaldo, no el mensaje principal (va después de los
 * servicios). Las fotos de artistas son referencia del trabajo y el
 * asterisco remite a la nota del footer; se retiran si alguien reclama.
 */
const FEATURED = [
  { key: "postMalone", slug: "ig-post-malone", position: "object-[center_30%]" },
  { key: "fuerzaRegida", slug: "ig-fuerza-regida", position: "object-[center_40%]" },
] as const;

const MORE = [
  { key: "jeans", slug: "ig-jeans-grafiteados", position: "object-[center_20%]" },
  { key: "indigo", slug: "ig-chaqueta-indigo", position: "object-center" },
  { key: "highSociety", slug: "ig-high-society", position: "object-center" },
] as const;

export function TrajectorySection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.trajectory;

  return (
    <>
      <div className="bg-brand-700 text-white">
        <div className="container-page flex flex-col gap-3 py-9 sm:flex-row sm:items-baseline sm:gap-8">
          <p className="shrink-0 font-display text-xs font-semibold uppercase tracking-[0.18em] text-brand-300">
            {t.creditsLabel}
          </p>
          {/* Cada nombre entero en su renglón; la fila salta entre nombres, nunca dentro de uno. */}
          <p className="flex flex-wrap gap-x-3 gap-y-1 font-display text-lg leading-snug sm:text-2xl">
            {t.credits.map((name, index) => (
              <span key={name} className="whitespace-nowrap">
                {index > 0 && <span className="pr-3 text-brand-400" aria-hidden="true">·</span>}
                {name}
              </span>
            ))}
          </p>
        </div>
      </div>

      <Section id="trayectoria" tone="white">
        <SectionTitle eyebrow={t.eyebrow} title={t.title} subtitle={t.subtitle} />

        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {FEATURED.map(({ key, slug, position }) => {
            const item = t.featured[key];
            return (
              <article key={key} className="flex flex-col gap-3">
                <Photo
                  asset={image(slug)}
                  alt={item.alt}
                  sizes="(min-width: 768px) 46vw, 100vw"
                  className={`aspect-[4/3] w-full rounded-2xl object-cover ${position}`}
                />
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{item.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-ink-soft">{item.body}</p>
                {locale === "es" && (
                  <Link href={item.href} className="inline-flex items-center gap-1.5 self-start py-2 font-display text-sm font-semibold text-ink hover:underline">
                    {t.readMore}
                    <Icon name="arrowRight" size={15} />
                  </Link>
                )}
              </article>
            );
          })}
        </div>

        <h3 className="mt-14 font-display text-lg font-semibold text-ink">{t.moreTitle}</h3>
        <div className="mt-5 grid grid-cols-3 gap-3 sm:gap-6">
          {MORE.map(({ key, slug, position }) => {
            const item = t.more[key];
            return (
              <figure key={key} className="flex flex-col gap-2">
                <Photo
                  asset={image(slug)}
                  alt={item.alt}
                  sizes="(min-width: 640px) 30vw, 33vw"
                  className={`aspect-square w-full rounded-xl object-cover ${position}`}
                />
                <figcaption className="text-xs leading-snug text-ink-soft sm:text-sm">{item.title}</figcaption>
              </figure>
            );
          })}
        </div>

        <Link
          href="/blog/"
          className="mt-10 inline-flex items-center gap-2 py-2 font-display text-base font-semibold text-ink hover:underline"
        >
          {t.blogLink}
          <Icon name="arrowRight" size={17} />
        </Link>
      </Section>
    </>
  );
}
