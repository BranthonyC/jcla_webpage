import { gallery } from "@/data/gallery";
import { getDictionary, type Locale } from "@/i18n";
import { localBusinessSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { GallerySection } from "@/components/sections/GallerySection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FinalCta } from "@/components/sections/FinalCta";

export function GalleryView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).gallery;

  return (
    <>
      <JsonLd data={localBusinessSchema(locale)} />

      <PageHero
        eyebrow={t.eyebrow}
        meta={`${String(gallery.length).padStart(2, "0")} — ${t.title}`}
        title={t.title}
        subtitle={t.subtitle}
        size="md"
      />
      <GallerySection locale={locale} variant="full" />
      <AboutSection locale={locale} index="01" />
      <FinalCta locale={locale} index="02" />
    </>
  );
}
