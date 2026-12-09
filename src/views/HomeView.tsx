import type { Locale } from "@/i18n";
import { faqSchema, localBusinessSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { Hero } from "@/components/sections/Hero";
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

      <Hero locale={locale} />
      <ServicesSection locale={locale} />
      <HowItWorks locale={locale} />
      <WorkshopCover locale={locale} />
      <TrajectorySection locale={locale} />
      <FaqSection locale={locale} />
      <FinalCta locale={locale} />
    </>
  );
}
