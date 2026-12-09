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

export default async function Page({ params }: Props) {
  const p = post((await params).slug);
  const dict = getDictionary("es");
  const others = posts.filter((o) => o.slug !== p.slug).slice(0, 2);

  return (
    <article className="bg-white pb-20 pt-8 sm:pt-12">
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

      <div className="container-page max-w-3xl">
        <Link href="/blog/" className="inline-flex items-center gap-1.5 py-2 font-display text-sm font-semibold text-ink hover:underline">
          <Icon name="arrowLeft" size={15} />
          {BLOG.back}
        </Link>

        <p className="mt-6 font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">
          {p.category} · {BLOG.minutes(p.minutes)}
        </p>
        <h1 className="mt-4 text-3xl font-semibold leading-tight text-ink sm:text-5xl">{p.title}*</h1>
      </div>

      {p.image && (
        <figure className="container-page mt-10 max-w-4xl">
          <Photo
            asset={image(p.image.slug)}
            alt={p.image.alt}
            sizes="(min-width: 896px) 56rem, 100vw"
            priority
            className={`aspect-[4/3] w-full rounded-2xl object-cover sm:aspect-[16/10] ${p.image.position}`}
          />
          <figcaption className="mt-3 text-xs text-ink-faint">{BLOG.photoNote}</figcaption>
        </figure>
      )}

      <div className="container-page mt-10 max-w-3xl space-y-6 text-[1.05rem] leading-relaxed text-ink-soft">
        {p.intro.map((text) => (
          <p key={text}>
            <Rich text={text} />
          </p>
        ))}

        {p.sections.map((section) => (
          <section key={section.heading} className="space-y-5 pt-4">
            <h2 className="text-2xl font-semibold text-ink">{section.heading}</h2>

            {section.facts && (
              <dl className="grid gap-4 rounded-2xl bg-cream-200 p-6 sm:grid-cols-2">
                {section.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-ink-faint">{fact.label}</dt>
                    <dd className="mt-1 text-ink">{fact.value}</dd>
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
              <ol className="space-y-4">
                {section.steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-700 font-display text-sm font-semibold text-white">
                      {index + 1}
                    </span>
                    <p>
                      <strong className="font-semibold text-ink">{step.title}.</strong> {step.body}
                    </p>
                  </li>
                ))}
              </ol>
            )}

            {section.bullets && (
              <ul className="list-disc space-y-2 pl-6 marker:text-ink-faint">
                {section.bullets.map((text) => (
                  <li key={text}>
                    <Rich text={text} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        <div className="!mt-12 flex flex-col gap-4 rounded-2xl bg-brand-700 p-7 text-white sm:p-9">
          <h2 className="text-2xl font-semibold">{p.cta.title}</h2>
          <p className="text-white/75">{p.cta.body}</p>
          <ButtonLink href={whatsappUrl(dict.whatsapp.fittingIntro)} size="lg" icon="whatsapp" className="w-full sm:w-auto sm:self-start">
            {dict.nav.cta}
          </ButtonLink>
        </div>

        <section className="!mt-14">
          <h2 className="font-display text-lg font-semibold text-ink">{BLOG.more}</h2>
          <ul className="mt-4 divide-y divide-cream-300">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/blog/${o.slug}/`} className="flex items-center justify-between gap-4 py-4 font-display text-base font-semibold text-ink hover:underline">
                  {o.title}*
                  <Icon name="arrowRight" size={16} className="shrink-0" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
