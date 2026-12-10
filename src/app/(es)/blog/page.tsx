import Link from "next/link";
import { BLOG, posts, type BlogPost } from "@/data/blog";
import { image } from "@/data/gallery";
import { blogMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Photo } from "@/components/ui/Photo";
import { Roll } from "@/components/ui/Roll";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata = blogMetadata(`${BLOG.title} | JC Atelier`, BLOG.description, "/blog/");

const pad = (n: number) => String(n).padStart(2, "0");

/** Portada de una historia: su foto o, si no tiene, un bloque de tela con la categoría. */
function Cover({ p, featured }: { p: BlogPost; featured?: boolean }) {
  const frame = cn("relative overflow-hidden rounded-lg ring-1 ring-line", featured ? "aspect-[4/3] lg:aspect-[5/4]" : "aspect-[4/3]");
  if (!p.image) {
    return (
      <span className={cn(frame, "fabric flex items-end p-6 text-cream-50")}>
        <span className="font-serif text-4xl leading-none">{p.category}</span>
      </span>
    );
  }
  return (
    <span className={cn(frame, "block")}>
      <Photo
        asset={image(p.image.slug)}
        alt={p.image.alt}
        sizes={featured ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 768px) 46vw, 100vw"}
        priority={featured}
        className={`h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.04] ${p.image.position}`}
      />
      <span aria-hidden="true" className="crosshair absolute left-3 top-3 text-cream-50/80" />
    </span>
  );
}

function Meta({ p, n }: { p: BlogPost; n: number }) {
  return (
    <span className="mono-label flex flex-wrap items-center gap-x-3 gap-y-1 text-ink-faint">
      <span className="text-ink">N.º {pad(n)}</span>
      <span aria-hidden="true">·</span>
      {p.category}
      <span aria-hidden="true">·</span>
      {BLOG.minutes(p.minutes)}
    </span>
  );
}

export default function Page() {
  const [first, ...rest] = posts;

  return (
    <>
      <PageHero
        eyebrow={BLOG.eyebrow}
        meta={`${pad(posts.length)} — ${BLOG.title}`}
        title={BLOG.title}
        subtitle={BLOG.description}
        size="md"
      />

      <section className="relative overflow-x-clip bg-cream-100">
        <div aria-hidden="true" className="paper-grid absolute inset-0" />
        <div className="container-page relative pb-24 sm:pb-32">
          {/* La primera historia, destacada */}
          <Link href={`/blog/${first.slug}/`} data-reveal="up" className="group grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
            <span className="lg:col-span-7">
              <Cover p={first} featured />
            </span>
            <span className="flex flex-col gap-5 lg:col-span-5 lg:pb-4">
              <Meta p={first} n={1} />
              <span className="font-serif text-[clamp(2.4rem,4.4vw,4.25rem)] leading-[0.95] tracking-tight text-ink">
                {first.title}*
              </span>
              <span className="text-lg leading-relaxed text-ink-soft">{first.description}</span>
              <span className="mono-label inline-flex items-center gap-2 text-wine">
                <Roll>{BLOG.read}</Roll>
                <Icon name="arrowRight" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </span>
          </Link>

          <ul className="mt-20 grid gap-x-8 gap-y-16 border-t border-line pt-16 md:grid-cols-2 lg:mt-28">
            {rest.map((p, i) => (
              <li key={p.slug} data-reveal="up" data-reveal-delay={(i % 2) * 0.08}>
                <Link href={`/blog/${p.slug}/`} className="group flex flex-col gap-4">
                  <Cover p={p} />
                  <Meta p={p} n={i + 2} />
                  <span className="font-serif text-4xl leading-[0.98] tracking-tight text-ink">{p.title}*</span>
                  <span className="leading-relaxed text-ink-soft">{p.description}</span>
                  <span className="mono-label inline-flex items-center gap-2 text-wine">
                    <Roll>{BLOG.read}</Roll>
                    <Icon name="arrowRight" size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta locale="es" />
    </>
  );
}
