import { getDictionary, type Locale } from "@/i18n";
import { whatsappUrl } from "@/lib/whatsapp";
import { Icon } from "@/components/ui/Icon";

/**
 * Acción principal siempre a mano.
 *
 * En el celular es una barra fija abajo con «Cotiza tu arreglo», al alcance
 * del pulgar; la burbuja flotante tapaba texto (sobre todo en las preguntas
 * frecuentes). En escritorio sigue la burbuja verde, donde no estorba y el
 * verde ayuda a reconocer el canal.
 */
export function WhatsAppFab({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const href = whatsappUrl(dict.whatsapp.fittingIntro);

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-cream-300 bg-white/95 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 backdrop-blur md:hidden">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[3.25rem] items-center justify-center gap-2.5 rounded-full bg-wine font-display text-base font-semibold text-white transition-colors hover:bg-wine-dark"
        >
          <Icon name="whatsapp" size={20} />
          {dict.nav.cta}
        </a>
      </div>

      <a
        href={whatsappUrl(dict.whatsapp.generic)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={dict.whatsapp.ariaLabel}
        className={
          "fixed bottom-7 right-7 z-40 hidden h-16 w-16 items-center justify-center " +
          "rounded-full bg-[#25D366] text-white shadow-lg ring-1 ring-black/5 " +
          "transition-transform duration-200 hover:bg-[#1eb855] motion-safe:hover:scale-105 md:inline-flex"
        }
      >
        <Icon name="whatsapp" size={32} />
      </a>
    </>
  );
}
