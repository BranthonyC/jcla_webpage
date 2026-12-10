import { image } from "@/data/gallery";
import { getDictionary, type Locale } from "@/i18n";
import { Photo } from "@/components/ui/Photo";

/**
 * Preguntas frecuentes.
 *
 * Construida sobre `<details>`/`<summary>` nativos: se abre y cierra sin
 * JavaScript, ya viene con la semántica accesible correcta, y el texto
 * queda en el HTML aunque esté plegado, que es lo que indexa Google.
 *
 * A la izquierda, fija al bajar, una foto con el mosaico de tela encima que
 * se desplaza a otra velocidad.
 * La foto es de stock mientras llegan las del taller.
 */
/** `index`: número de la sección en la página («02»); sin él, solo la etiqueta. */
export function FaqSection({ locale, index }: { locale: Locale; index?: string }) {
  const dict = getDictionary(locale);
  const t = dict.faq;

  return (
    <section id="faq" className="relative bg-cream-100">
      <div className="container-page grid gap-14 py-24 sm:py-32 lg:grid-cols-12 lg:gap-10 lg:py-40">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
            <p data-reveal="up" className="mono-label text-ink-faint">
              {index && `${index} — `}{t.eyebrow}
            </p>
            <h2 data-reveal="lines" className="mt-5 text-[clamp(2.8rem,5.5vw,5.25rem)] leading-[0.95] text-ink">
              {t.title}
            </h2>

            <div className="relative mt-10 hidden max-w-sm sm:block">
              <div className="overflow-hidden rounded-lg ring-1 ring-line">
                <Photo
                  asset={image("stock-carretes")}
                  alt={t.imageAlt}
                  sizes="(min-width: 1024px) 26vw, 60vw"
                  className="aspect-[5/4] w-full object-cover"
                />
              </div>
              <div
                aria-hidden="true"
                data-parallax="-0.35"
                className="fabric absolute -right-8 bottom-10 h-24 w-28 rounded-md"
              />
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="border-b border-line">
            {t.items.map((item, index) => (
              <details key={item.q} className="group border-t border-line">
                <summary
                  className={
                    "flex cursor-pointer list-none items-baseline gap-5 py-6 text-ink " +
                    "[&::-webkit-details-marker]:hidden"
                  }
                >
                  <span className="mono-label w-6 shrink-0 text-ink-faint">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-display text-lg font-medium leading-snug transition-colors group-hover:text-wine sm:text-xl">
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className="relative h-3.5 w-3.5 shrink-0 self-center transition-transform duration-500 ease-[var(--ease-out-expo)] group-open:rotate-45"
                  >
                    <span className="absolute left-0 top-1/2 h-px w-full bg-ink" />
                    <span className="absolute left-1/2 top-0 h-full w-px bg-ink" />
                  </span>
                </summary>
                <p className="pb-7 pl-11 pr-8 leading-relaxed text-ink-soft">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
