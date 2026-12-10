import Link from "next/link";
import { BLOG, post, posts } from "@/data/blog";
import { image } from "@/data/gallery";
import { site } from "@/data/site";
import { getDictionary } from "@/i18n";
import { blogMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/whatsapp";
import { JsonLd } from "@/components/JsonLd";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Photo } from "@/components/ui/Photo";
import { Rich } from "@/components/ui/Rich";
import { Roll } from "@/components/ui/Roll";
import { Ruler } from "@/components/ui/Ruler";

/* Export estático: solo existen las historias declaradas en data/blog.ts. */
export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const p = post((await params).slug);
  return blogMetadata(`${p.title} | JC Atelier`, p.description, `/blog/${p.slug}/`, p.image && image(p.image.slug).src);
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Historia del blog con el lenguaje del sitio: cabecera sobre papel de
 * patronaje con la cinta métrica, foto enmarcada como ficha, cuerpo de
 * lectura con titulares en serif, los datos como ficha técnica y los pasos
 * con la misma ficha numerada que «Cómo funciona».
 */
export default async function Page({ params }: Props) {
  const p = post((await params).slug);
  const dict = getDictionary("es");
  const index = posts.findIndex((o) => o.slug === p.slug);
  const others = posts.filter((o) => o.slug !== p.slug).slice(0, 3);

  return (
    <article className="bg-cream-50">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          inLanguage: "es",
          mainEntityOfPage: `${site.url}/blog/${p.slug}/`,
          ...(p.image ? { image: `${site.url}${image(p.image.slug).src}` } : {}),
          author: { "@type": "Organization", name: site.name, url: site.url },
          publisher: { "@type": "Organization", name: site.name, url: site.url },
        }}
      />

      <header className="relative overflow-x-clip bg-cream-100">
        <div aria-hidden="true" className="paper-grid absolute inset-0" />
        <div className="container-page relative pb-12 pt-12 sm:pt-16">
          <Link href="/blog/" className="mono-label inline-flex items-center gap-2 py-2 text-ink-soft hover:text-ink">
            <Icon name="arrowLeft" size={14} />
            <Roll>{BLOG.back}</Roll>
          </Link>

          <p className="mono-label mt-8 flex flex-wrap gap-x-3 text-ink-faint">
            <span className="text-ink">N.º {pad(index + 1)}</span>
            <span aria-hidden="true">·</span>
            {p.category}
            <span aria-hidden="true">·</span>
            {BLOG.minutes(p.minutes)}
          </p>
          <h1 data-reveal="lines" className="mt-5 max-w-5xl text-[clamp(2.6rem,6vw,6rem)] leading-[0.95] text-ink">
            {p.title}*
          </h1>
          <div className="mt-10 text-ink/60">
            <Ruler cm={12} draw className="w-full sm:hidden" />
            <Ruler cm={36} draw className="hidden w-full sm:block" />
          </div>
        </div>
      </header>

      {p.image && (
        <figure className="container-page mt-12 max-w-5xl">
          <div className="relative overflow-hidden rounded-xl ring-1 ring-line">
            <Photo
              asset={image(p.image.slug)}
              alt={p.image.alt}
              sizes="(min-width: 1024px) 64rem, 100vw"
              priority
              className={`aspect-[4/3] w-full object-cover sm:aspect-[16/10] ${p.image.position}`}
            />
            <span aria-hidden="true" className="crosshair absolute left-4 top-4 text-cream-50/80" />
            <span aria-hidden="true" className="crosshair absolute right-4 top-4 text-cream-50/80" />
          </div>
          <figcaption className="mono-label mt-3 flex justify-between gap-6 text-ink-faint">
            <span>FIG. {pad(index + 1)}</span>
            <span className="text-right normal-case tracking-normal">{BLOG.photoNote}</span>
          </figcaption>
        </figure>
      )}

      <div className="container-page mt-14 max-w-3xl space-y-6 pb-24 text-lg leading-relaxed text-ink-soft sm:pb-32">
        {p.intro.map((text, i) => (
          <p key={text} className={i === 0 ? "text-xl text-ink sm:text-2xl sm:leading-snug" : undefined}>
            <Rich text={text} />
          </p>
        ))}

        {p.sections.map((section) => (
          <section key={section.heading} className="space-y-5 pt-8">
            <h2 className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[0.95] text-ink">{section.heading}</h2>

            {section.facts && (
              <dl className="border-t border-line">
                {section.facts.map((fact) => (
                  <div key={fact.label} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[12rem_1fr] sm:gap-6">
                    <dt className="mono-label pt-1 text-ink-faint">{fact.label}</dt>
                    <dd className="text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {section.paragraphs?.map((text) => (
              <p key={text}>
                <Rich text={text} />
              </p>
            ))}

            {section.steps && (
              <ol className="space-y-5">
                {section.steps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="mono-label mt-1 inline-flex h-7 min-w-7 shrink-0 items-center justify-center rounded-md bg-ink px-1.5 text-cream-50">
                      {pad(i + 1)}
                    </span>
                    <p>
                      <strong className="font-medium text-ink">{step.title}.</strong> {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            )}

            {section.bullets && (
              <ul className="space-y-3">
                {section.bullets.map((text) => (
                  <li key={text} className="flex gap-4">
                    <span aria-hidden="true" className="mono-label mt-1.5 shrink-0 text-wine">
                      —
                    </span>
                    <span>
                      <Rich text={text} />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <section className="fabric !mt-16 flex flex-col gap-5 rounded-xl p-8 text-cream-50 sm:p-10">
          <h2 className="text-[clamp(2rem,3.4vw,2.75rem)] leading-[0.95]">{p.cta.title}</h2>
          <p className="text-cream-50/85">{p.cta.body}</p>
          <ButtonLink
            href={whatsappUrl(dict.whatsapp.fittingIntro)}
            size="lg"
            icon="whatsapp"
            variant="light"
            className="w-full sm:w-auto sm:self-start"
          >
            {dict.nav.cta}
          </ButtonLink>
        </section>

        <section className="!mt-16">
          <h2 className="mono-label text-ink-faint">{BLOG.more}</h2>
          <ul className="mt-4 border-t border-line">
            {others.map((o) => (
              <li key={o.slug} className="border-b border-line">
                <Link href={`/blog/${o.slug}/`} className="group flex items-baseline justify-between gap-6 py-5">
                  <span className="font-serif text-2xl leading-tight text-ink sm:text-3xl">{o.title}*</span>
                  <Icon name="arrowRight" size={18} className="shrink-0 text-wine transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
