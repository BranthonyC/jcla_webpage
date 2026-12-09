import { image } from "@/data/gallery";
import { site } from "@/data/site";
import { getDictionary, type Locale } from "@/i18n";
import { Photo } from "@/components/ui/Photo";
import { Ruler } from "@/components/ui/Ruler";

/**
 * Portada a todo el ancho con la foto del taller, sobre el vino de la marca.
 * Pedida por el cliente (2026-12-09): es la única excepción al vino «solo en el CTA».
 * Va anclada arriba (`top`) para no cortar la cara en pantallas anchas.
 */
export function WorkshopCover({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section className="relative isolate overflow-hidden bg-wine text-white">
      <Photo
        asset={image("taller")}
        alt={dict.cover.imageAlt}
        sizes="100vw"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-[60%_top]"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-wine/80" />

      <div className="container-page py-24 sm:py-32 lg:py-40">
        <span className="font-display text-xs font-semibold uppercase tracking-[0.3em] text-white/75 sm:text-sm">
          {dict.cover.eyebrow}
        </span>
        <h2 className="mt-4 font-display text-5xl font-semibold sm:text-6xl lg:text-7xl">
          {site.name}
        </h2>
        <p className="mt-5 max-w-xl text-lg text-white/85 sm:text-xl">{dict.cover.subtitle}</p>
        <Ruler className="mt-8 w-40 text-white/40" />
        <p className="mt-6 text-white/80">
          {dict.cover.experience} ·{" "}
          <span className="whitespace-nowrap">WhatsApp {site.whatsapp.display}</span>
        </p>
      </div>
    </section>
  );
}
