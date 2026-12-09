import Link from "next/link";
import { BLOG, posts } from "@/data/blog";
import { image } from "@/data/gallery";
import { getDictionary } from "@/i18n";
import { blogMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Section } from "@/components/ui/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";

export const metadata = blogMetadata(`${BLOG.title} | JC Atelier`, BLOG.description, "/blog/");

export default function Page() {
  const dict = getDictionary("es");

  return (
    <>
      <Section tone="white">
        <SectionTitle as="h1" eyebrow={BLOG.eyebrow} title={BLOG.title} subtitle={BLOG.description} />

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}/`} className="group flex flex-col gap-3">
              {p.image ? (
                <Photo
                  asset={image(p.image.slug)}
                  alt={p.image.alt}
                  sizes="(min-width: 768px) 46vw, 100vw"
                  className={`aspect-[4/3] w-full rounded-2xl object-cover ${p.image.position}`}
                />
              ) : (
                <div className="flex aspect-[4/3] w-full items-end rounded-2xl bg-brand-700 p-6 font-display text-2xl font-semibold leading-tight text-white">
                  {p.category}
                </div>
              )}
              <span className="mt-1 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
                {p.category} · {BLOG.minutes(p.minutes)}
              </span>
              <h2 className="font-display text-2xl font-semibold leading-tight text-ink group-hover:underline">
                {p.title}*
              </h2>
              <p className="text-[0.95rem] leading-relaxed text-ink-soft">{p.description}</p>
              <span className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink">
                {BLOG.read}
                <Icon name="arrowRight" size={15} />
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section tone="sand">
        <div className="flex flex-col items-center gap-6 text-center">
          <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{BLOG.ctaTitle}</h2>
          <ButtonLink href={whatsappUrl(dict.whatsapp.fittingIntro)} size="lg" icon="whatsapp" className="w-full sm:w-auto">
            {dict.nav.cta}
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
