import type { Locale } from "@/i18n";
import { faqSchema, localBusinessSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { getDictionary } from "@/i18n";
import { Hero } from "@/components/sections/Hero";
import { IntroCurtain } from "@/components/sections/IntroCurtain";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TrajectorySection } from "@/components/sections/TrajectorySection";
import { WorkshopCover } from "@/components/sections/WorkshopCover";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

/* Servicios al frente; la trayectoria con artistas va como respaldo, más abajo. */
export function HomeView({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd data={localBusinessSchema(locale)} />
      <JsonLd data={faqSchema(locale)} />

      <IntroCurtain tagline={getDictionary(locale).nav.tagline} />
      <Hero locale={locale} />
      <ServicesSection locale={locale} index="01" />
      <HowItWorks locale={locale} index="02" />
      <WorkshopCover locale={locale} index="03" />
      <TrajectorySection locale={locale} index="04" />
      <FaqSection locale={locale} index="05" />
      <FinalCta locale={locale} index="06" />
    </>
  );
}
