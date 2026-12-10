import Link from "next/link";
import { site } from "@/data/site";
import { getDictionary, path, type Locale, type PageKey } from "@/i18n";
import { instagramUrl, whatsappUrl } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon";
import { Roll } from "@/components/ui/Roll";
import { Ruler } from "@/components/ui/Ruler";

const NAV: PageKey[] = ["home", "services", "gallery", "about"];

export function Footer({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <footer className="overflow-hidden bg-brand-800 pb-[5.5rem] text-cream-100 md:pb-0">
      <div className="container-page py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="font-serif text-4xl tracking-tight">{site.name}</span>
            <Ruler className="mt-2 h-2.5 w-32 text-cream-100/40" />
            <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-cream-100/70">
              {dict.footer.about}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={whatsappUrl(dict.whatsapp.generic)}
                target="_blank"
                rel="noopener noreferrer"
                className="wipe inline-flex h-11 items-center gap-2 rounded-lg bg-cream-100 px-5 font-display text-sm font-medium text-brand-800 transition-colors duration-300 hover:text-cream-50 [--wipe:var(--color-wine)]"
              >
                <Icon name="whatsapp" size={18} />
                {site.whatsapp.display}
              </a>
              <a
                href={instagramUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="wipe inline-flex h-11 items-center gap-2 rounded-lg border border-cream-100/25 px-5 font-display text-sm transition-colors duration-300 hover:text-brand-800 [--wipe:var(--color-cream-100)]"
              >
                <Icon name="instagram" size={18} />@{site.instagram}
              </a>
            </div>
          </div>

          <nav aria-label={dict.footer.navTitle} className="md:col-span-3">
            <h2 className="mono-label text-cream-100/50">
              {dict.footer.navTitle}
            </h2>
            <ul className="mt-5 space-y-3">
              {NAV.map((key) => (
                <li key={key}>
                  <Link
                    href={path(key, locale)}
                    className="mono-label inline-flex py-1 text-cream-100/80 transition-colors hover:text-white"
                  >
                    [&nbsp;<Roll>{dict.nav[key]}</Roll>&nbsp;]
                  </Link>
                </li>
              ))}
              {/* El blog solo existe en español. */}
              <li>
                <Link href="/blog/" className="mono-label inline-flex py-1 text-cream-100/80 transition-colors hover:text-white">
                  [&nbsp;<Roll>{dict.nav.blog}</Roll>&nbsp;]
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="mono-label text-cream-100/50">
              {dict.contact.hours}
            </h2>
            <dl className="mt-5 space-y-1.5 text-[0.9rem]">
              {site.hours.map((entry) => (
                <div key={entry.day} className="flex justify-between gap-4">
                  <dt className="text-cream-100/60">{dict.contact.days[entry.day]}</dt>
                  <dd className="tabular-nums text-cream-100/90">
                    {entry.open ? `${entry.open} – ${entry.close}` : dict.contact.closed}
                  </dd>
                </div>
              ))}
            </dl>

            <h2 className="mono-label mt-8 text-cream-100/50">
              {dict.contact.area}
            </h2>
            <p className="mt-3 flex items-start gap-2 text-[0.9rem] leading-relaxed text-cream-100/75">
              <Icon name="pin" size={17} className="mt-0.5 shrink-0 text-cream-100/50" />
              {site.location.serviceArea.join(" · ")}
            </p>
          </div>
        </div>

        <p className="mt-14 max-w-4xl border-t border-cream-100/12 pt-8 text-xs leading-relaxed text-cream-100/55">
          {dict.footer.disclaimer}
        </p>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-sm text-cream-100/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name}. {dict.footer.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {/* Firma de Coders Atelier, como en los demás sitios del estudio. Texto de marca,
                no de palabra clave, y sin "noreferrer" para que se vea de dónde llega la visita. */}
            <a
              href="https://codersatelier.com/servicios/paginas-web-guatemala"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 py-2 transition-colors hover:text-white"
            >
              {dict.footer.credit}
              <svg viewBox="0 0 32 32" width="16" height="16" aria-hidden="true" className="shrink-0">
                <rect width="32" height="32" rx="7" fill="#141301" />
                <path d="M12 10.5 7 16l5 5.5M20 10.5l5 5.5-5 5.5M17.5 9l-3 14" fill="none" stroke="#FCCA46" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="font-semibold tracking-wide text-cream-100/80">Coders Atelier</span>
            </a>
            <a href="#top" className="inline-flex items-center gap-2 py-2 transition-colors hover:text-white">
              <Icon name="arrowUp" size={16} />
              {dict.footer.backToTop}
            </a>
          </div>
        </div>
      </div>

      {/* El nombre a todo el ancho, como firma del cierre. */}
      <p
        aria-hidden="true"
        className="select-none whitespace-nowrap px-3 text-center font-serif text-[20.5vw] leading-[0.78] tracking-tight text-cream-100/10"
      >
        {site.name}
      </p>
    </footer>
  );
}
