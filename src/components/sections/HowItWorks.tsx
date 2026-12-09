import { getDictionary, type Locale } from "@/i18n";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";

/* Un icono por paso, en el mismo orden que `how.steps` de los diccionarios. */
const ICONS: IconName[] = ["whatsapp", "pin", "scissors", "home"];

/**
 * Infografía del viaje de la prenda: cotización, recolección, taller y entrega.
 *
 * Es la sección que más fricción quita en este rubro: la objeción
 * frecuente no es el precio, es no saber cómo empieza el trámite ni si
 * hay que ir al taller para preguntar.
 */
export function HowItWorks({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const steps = dict.how.steps;

  return (
    <Section tone="sand">
      <SectionTitle
        eyebrow={dict.how.eyebrow}
        title={dict.how.title}
        subtitle={dict.how.subtitle}
      />

      <ol className="mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
        {steps.map((step, index) => (
          <li key={step.title} className="relative flex gap-5 md:block">
            {/* Costura punteada hacia el paso siguiente: vertical en celular, horizontal en escritorio. */}
            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="absolute -bottom-8 left-7 top-16 border-l-2 border-dashed border-ink/25 md:bottom-auto md:left-16 md:right-2 md:top-7 md:border-l-0 md:border-t-2"
              />
            )}

            <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-700 text-cream-50">
              <Icon name={ICONS[index]} size={24} />
            </div>

            <div className="md:mt-6">
              <span className="font-display text-xs font-semibold tracking-[0.18em] text-ink-faint">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-1 font-display text-xl font-semibold text-ink">{step.title}</h3>
              <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink-soft">{step.body}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-white px-3 py-1 text-xs font-medium text-ink">
                <Icon name="check" size={13} />
                {step.tag}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
