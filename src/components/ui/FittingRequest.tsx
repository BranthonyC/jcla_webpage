"use client";

import { useState } from "react";
import { services } from "@/data/services";
import { getDictionary, type Locale } from "@/i18n";
import { fittingMessage, whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { Icon } from "./Icon";

/**
 * El CTA principal del sitio.
 *
 * No es un formulario: no hay backend y no se envía nada. Las tres
 * selecciones solo construyen un enlace `wa.me` con el mensaje ya
 * redactado, así que el visitante llega a WhatsApp con todo escrito y el
 * taller recibe la consulta estructurada sin tener que repreguntar.
 *
 * Como el componente se prerenderiza, el enlace ya viene en el HTML con
 * los valores por defecto: aunque el JavaScript no cargue, el botón sirve.
 */
export function FittingRequest({ locale, className }: { locale: Locale; className?: string }) {
  const dict = getDictionary(locale);
  const serviceNames = services.map((service) => dict.services.items[service.id].title);

  const [service, setService] = useState(serviceNames[0]);
  const [garment, setGarment] = useState(dict.fitting.garments[0]);
  const [mode, setMode] = useState<"studio" | "home">("studio");

  const href = whatsappUrl(
    fittingMessage(dict, { service, garment, mode: dict.fitting.modes[mode] }),
  );

  const fieldClass =
    "h-12 w-full appearance-none rounded-lg border border-ink/20 bg-cream-50 px-4 " +
    "pr-11 text-[0.95rem] text-ink transition-colors hover:border-ink/40 " +
    "focus:border-wine";

  const labelClass = "mono-label mb-2 block text-ink-soft";

  return (
    <div
      data-light
      className={cn(
        "relative rounded-xl bg-cream-100 p-6 text-ink shadow-[0_30px_80px_-30px_rgb(0_0_0/0.5)] sm:p-8",
        className,
      )}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fitting-service" className={labelClass}>
            {dict.fitting.serviceLabel}
          </label>
          <div className="relative">
            <select
              id="fitting-service"
              value={service}
              onChange={(event) => setService(event.target.value)}
              className={fieldClass}
            >
              {serviceNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <Icon
              name="chevronDown"
              size={18}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-brand-600"
            />
          </div>
        </div>

        <div>
          <label htmlFor="fitting-garment" className={labelClass}>
            {dict.fitting.garmentLabel}
          </label>
          <div className="relative">
            <select
              id="fitting-garment"
              value={garment}
              onChange={(event) => setGarment(event.target.value)}
              className={fieldClass}
            >
              {dict.fitting.garments.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
            <Icon
              name="chevronDown"
              size={18}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-brand-600"
            />
          </div>
        </div>
      </div>

      <fieldset className="mt-5">
        <legend className={labelClass}>{dict.fitting.modeLabel}</legend>
        {/* Una columna en celular: los dos textos no caben lado a lado sin partirse. */}
        <div className="grid gap-3 sm:grid-cols-2">
          {(["studio", "home"] as const).map((option) => {
            const active = mode === option;

            return (
              <button
                key={option}
                type="button"
                aria-pressed={active}
                onClick={() => setMode(option)}
                className={cn(
                  "flex h-12 items-center justify-center gap-2 whitespace-nowrap rounded-lg border px-4 text-[0.95rem] font-medium transition-colors",
                  active
                    ? "border-ink bg-ink text-cream-50"
                    : "border-ink/20 bg-cream-50 text-ink-soft hover:border-ink/40 hover:text-ink",
                )}
              >
                <Icon name={option === "studio" ? "scissors" : "home"} size={18} className="shrink-0" />
                {dict.fitting.modes[option]}
              </button>
            );
          })}
        </div>
      </fieldset>

      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={
          "wipe mt-6 flex h-14 w-full items-center justify-center gap-2.5 rounded-lg " +
          "bg-wine font-display text-base font-medium text-cream-50 [--wipe:var(--color-ink)] sm:text-lg"
        }
      >
        <Icon name="whatsapp" size={22} />
        {dict.fitting.submit}
      </a>

      <p className="mt-4 text-center text-sm leading-relaxed text-ink-faint">
        {dict.fitting.note}
      </p>
    </div>
  );
}
