import { site } from "@/data/site";
import { getDictionary, type Locale } from "@/i18n";

/**
 * Banda de confianza: tres hechos verificables en una franja de tinta, con
 * el dato en serif grande y la nota en mono. Las guías de CRO piden prueba
 * social a menos de un scroll del CTA; mientras no haya reseñas reales,
 * estos tres hechos cumplen esa función.
 */
export function TrustBar({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  const items = [
    { title: `+${site.experienceYears}`, label: dict.trust.experience, note: dict.trust.handmadeNote },
    { title: dict.trust.homeService, label: null, note: dict.trust.homeServiceNote },
    { title: dict.trust.whatsapp, label: null, note: dict.trust.whatsappNote },
  ];

  return (
    <section className="bg-ink text-cream-50">
      <dl className="container-page grid divide-y divide-cream-50/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {items.map(({ title, label, note }, index) => (
          <div key={title} data-reveal="up" data-reveal-delay={index * 0.08} className="flex flex-col gap-4 py-10 sm:px-8 sm:py-14 sm:first:pl-0 sm:last:pr-0">
            <span className="mono-label text-cream-50/55">{String(index + 1).padStart(2, "0")}</span>
            <dt className="font-serif text-4xl leading-[0.95] sm:text-5xl">
              {title}
              {label && <span className="ml-3 align-middle font-sans text-base text-cream-50/80">{label}</span>}
            </dt>
            <dd className="mono-label text-cream-50/70">{note}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
