"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  getDictionary,
  pageKeyFromPathname,
  path,
  type Locale,
  type PageKey,
} from "@/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/ui/Icon";
import { Roll } from "@/components/ui/Roll";
import { LocaleSwitcher } from "./LocaleSwitcher";

const NAV_PAGES: Array<{
  key: PageKey;
  label: keyof ReturnType<typeof getDictionary>["nav"];
}> = [
  { key: "home", label: "home" },
  { key: "services", label: "services" },
  { key: "gallery", label: "gallery" },
  { key: "about", label: "about" },
];

export function Navbar({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const pathname = usePathname();
  const onBlog = (pathname ?? "").startsWith("/blog");
  const current = onBlog ? null : pageKeyFromPathname(pathname ?? "/");
  /* El blog solo existe en español, así que no entra en el mapa de rutas por idioma. */
  const links = [
    ...NAV_PAGES.map(({ key, label }) => ({
      href: path(key, locale),
      text: dict.nav[label],
      active: current === key,
    })),
    ...(locale === "es" ? [{ href: "/blog/", text: dict.nav.blog, active: onBlog }] : []),
  ];
  const [open, setOpen] = useState(false);

  /* Con el menú móvil abierto el fondo no debe poder desplazarse. */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) window.jcLenis?.stop();
    else window.jcLenis?.start();
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ctaHref = whatsappUrl(dict.whatsapp.generic);

  return (
    <>
      {/* Header fijo con una píldora flotante: deja ver el
          hero a pantalla completa por debajo. */}
      <header className="fixed inset-x-0 top-0 z-50 h-[var(--header-height)] px-3 pt-3 sm:px-5">
        <div
          className={cn(
            "mx-auto flex h-14 max-w-[64rem] items-center justify-between gap-4 rounded-xl pl-4 pr-2 sm:pl-5",
            "ring-1 ring-line shadow-[0_8px_30px_-12px_rgb(43_29_20/0.25)]",
            /* Sin desenfoque con el menú abierto: backdrop-filter convertiría al header
               en bloque contenedor del panel fijo y lo dejaría sin altura. */
            open ? "bg-cream-50" : "bg-cream-50/90 backdrop-blur-md",
          )}
        >
          <Link
            href={path("home", locale)}
            className="flex shrink-0 items-baseline gap-2.5"
            onClick={() => setOpen(false)}
          >
            {/* TODO: sustituir por el logo vectorial cuando esté disponible. */}
            <span className="font-serif text-[1.65rem] leading-none tracking-tight text-ink">
              JC Atelier
            </span>
            <span className="mono-label hidden text-ink-faint xl:inline">
              {dict.nav.tagline}
            </span>
          </Link>

          <nav aria-label={dict.nav.menu} className="hidden items-center gap-0.5 lg:flex">
            {links.map(({ href, text, active }) => (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-3 py-2 text-[0.92rem] transition-colors",
                  active ? "text-ink" : "text-ink-soft hover:text-ink",
                )}
              >
                {active && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-wine" />}
                <Roll>{text}</Roll>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <LocaleSwitcher locale={locale} />

            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className={
                "wipe hidden h-10 items-center gap-2 rounded-lg bg-wine px-4 font-display " +
                "text-[0.88rem] font-medium text-cream-50 [--wipe:var(--color-ink)] sm:inline-flex"
              }
            >
              <Icon name="whatsapp" size={17} />
              <Roll>{dict.nav.cta}</Roll>
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? dict.nav.close : dict.nav.openMenu}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-ink transition-colors hover:bg-ink/5 lg:hidden"
            >
              <Icon name={open ? "close" : "menu"} size={24} />
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil: panel completo bajo el header, fuera de él para que
          `fixed` se resuelva contra el viewport. */}
      <div
        className={cn(
          "fixed inset-x-0 top-0 bottom-0 z-40 overflow-y-auto bg-cream-100 pt-[var(--header-height)] lg:hidden",
          "transition-[opacity,transform] duration-300 motion-reduce:transition-none",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0",
        )}
        data-lenis-prevent
        {...(open ? {} : { inert: "" as unknown as boolean })}
      >
        <nav
          aria-label={dict.nav.menu}
          className="container-page flex flex-col py-8"
        >
          {links.map(({ href, text, active }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center justify-between border-b border-line py-5 font-serif text-4xl",
                active ? "text-wine" : "text-ink",
              )}
            >
              {text}
              <Icon name="arrowRight" size={20} className="text-ink-faint" />
            </Link>
          ))}

          <a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-8 inline-flex h-14 items-center justify-center gap-2.5 rounded-lg bg-wine font-display text-lg font-medium text-cream-50"
          >
            <Icon name="whatsapp" size={22} />
            {dict.nav.cta}
          </a>
        </nav>
      </div>
    </>
  );
}
