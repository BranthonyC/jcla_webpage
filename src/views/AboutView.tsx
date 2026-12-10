import { getDictionary, type Locale } from "@/i18n";
import { localBusinessSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { AboutSection } from "@/components/sections/AboutSection";
import { TrustBar } from "@/components/sections/TrustBar";
import { WorkshopCover } from "@/components/sections/WorkshopCover";
import { GallerySection } from "@/components/sections/GallerySection";
import { FinalCta } from "@/components/sections/FinalCta";

export function AboutView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).about;

  return (
    <>
      <JsonLd data={localBusinessSchema(locale)} />

      <PageHero eyebrow={t.eyebrow} title={t.title} size="md" />
      <AboutSection locale={locale} variant="full" index="01" />
      <TrustBar locale={locale} />
      <WorkshopCover locale={locale} index="02" />
      <GallerySection locale={locale} index="03" />
      <FinalCta locale={locale} index="04" />
    </>
  );
}
