import { services } from "@/data/services";
import { getDictionary, type Locale } from "@/i18n";
import { faqSchema, localBusinessSchema } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { ServicesBody } from "@/components/sections/ServicesSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { TrustBar } from "@/components/sections/TrustBar";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCta } from "@/components/sections/FinalCta";

export function ServicesView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale).services;

  return (
    <>
      <JsonLd data={localBusinessSchema(locale)} />
      <JsonLd data={faqSchema(locale)} />

      <PageHero
        eyebrow={t.eyebrow}
        meta={`${String(services.length).padStart(2, "0")} — ${t.title}`}
        title={t.title}
        subtitle={t.subtitle}
      />
      <ServicesBody locale={locale} headingLevel="h2" />
      <TrustBar locale={locale} />
      <HowItWorks locale={locale} index="01" />
      <FaqSection locale={locale} index="02" />
      <FinalCta locale={locale} index="03" />
    </>
  );
}
