import Script from "next/script";
import { site } from "@/data/site";

/**
 * Google Analytics. El id vive en `src/data/site.ts` y se puede sobrescribir
 * con `NEXT_PUBLIC_GA_ID`; si queda vacío, no se carga nada.
 */
export function Analytics() {
  const id = site.analytics.gaId;
  if (!id) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${id}`} strategy="afterInteractive" />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${id}');`}
      </Script>
      {/* Todo clic a un enlace de WhatsApp → evento `whatsapp_click`, la conversión que leen los reportes. */}
      <Script id="wa-tracking" strategy="afterInteractive">
        {`document.addEventListener('click',function(e){var a=e.target&&e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href')||'';if(!/wa\\.me|wa\\.link|whatsapp/i.test(h))return;if(typeof window.gtag==='function')window.gtag('event','whatsapp_click',{link_url:h,link_text:(a.textContent||'').trim().slice(0,80),page_path:location.pathname});},true);`}
      </Script>
    </>
  );
}
