import type { CSSProperties, ReactNode } from "react";
import { WebScreenRotator } from "./HomeClientEnhancements";
import { WHATSAPP_URL } from "../lib/whatsapp";

const moduleBaseStyles = `
#site-root .home-page .hero h1>.hero-title-desktop{padding:.05em .1em .11em;margin:-.05em -.1em -.11em;overflow:visible}
#site-root#site-root .home-page .service-directory__contact{display:inline-flex!important;align-items:center;justify-content:center;width:322px;max-width:100%;min-height:58px;padding:0 35px!important;border:2px solid #e64a00!important;border-radius:999px!important;background:transparent!important;color:#f7f7f7!important;font:700 10px/1.2 "Poppins",Arial,sans-serif!important;letter-spacing:1px!important;text-align:center!important;text-transform:uppercase;white-space:nowrap;box-shadow:none!important}
#site-root#site-root .home-page .service-directory__contact:after{display:none!important}
#site-root#site-root .home-page .service-directory__contact>span{text-align:center!important}
#site-root#site-root .home-page .service-directory__contact:is(:hover,:focus-visible){border-color:#ff5a00!important;background:linear-gradient(105deg,#ff6200,#c82400)!important;color:#fff!important;letter-spacing:2px!important;box-shadow:0 0 18px rgba(255,78,0,.35),0 0 38px rgba(255,78,0,.18)!important;transform:none!important}
@media(max-width:600px){#site-root#site-root .home-page .service-directory__contact{width:100%;max-width:360px;padding-inline:24px!important;font-size:11px!important}}
#site-root .home-page [data-module-base] .module-base-copy{margin:0!important;color:#000!important;font:300 15px/1.65 "Roboto Light","Roboto",Arial,sans-serif!important;letter-spacing:normal!important;overflow-wrap:normal;word-break:normal;hyphens:none}
#site-root .home-page [data-module-base] :is(.module-base-copy__group,.module-base-copy__line){display:block}
#site-root .home-page [data-module-base] .module-base-copy__group+.module-base-copy__group{margin-top:1.65em}
#site-root .home-page [data-module-base] .module-base-copy b{color:#000!important;font:900 15px/1.65 "Roboto Light","Roboto",Arial,sans-serif!important;-webkit-text-stroke:.18px currentColor}
#site-root .home-page [data-module-base] .module-base-copy+.orange-cta{min-height:58px!important;margin-top:40px!important;padding-inline:35px!important}
@media(min-width:981px){#site-root .home-page [data-module-base] .module-base h2{margin:0 0 30px!important;font-size:clamp(46px,2.8vw,53px)!important;line-height:1!important}#site-root .home-page [data-module-base] .module-base h3{margin:0 0 26px!important;font-size:clamp(22px,1.3vw,24px)!important;line-height:1.35!important;letter-spacing:normal!important}}
@media(min-width:1101px){#site-root .home-page [data-module-base]{padding-block:118px!important}#site-root .home-page :is([data-module-base].statement .happy-clients,[data-module-base].google-scene .google-content>p:first-child){margin-bottom:26px!important}}
@media(min-width:1401px){#site-root .home-page [data-module-base] .module-base-copy__line{white-space:nowrap}}
`;

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
export function HomeModuleRules() {
  return <style data-module-base-rules>{moduleBaseStyles}</style>;
}

export function HomeWebStatement({ id = "web", testCopy = false, webComparison = false, webEyebrow, webLines, webPreview, webHeading, webAction }: {
  id?: string;
  testCopy?: boolean;
  webComparison?: boolean;
  webEyebrow?: ReactNode;
  webLines?: readonly ReactNode[];
  webPreview?: ReactNode;
  webHeading?: ReactNode;
  webAction?: ReactNode;
}) {
  return <section
      className="statement white-section shared-section-bg"
      id={id}
      data-module-base
    >
      {id === "web-sin-subtitulo" && <span id="web" className="statement-anchor" aria-hidden="true" />}
      <div className={`statement-copyblock module-base${testCopy ? " statement-copyblock--without-support" : ""}`} data-reveal>
        {webEyebrow ?? <div className="happy-clients" aria-label="Más de 2000 clientes felices">
          <span className="happy-clients-avatars" aria-hidden="true">
            {["003", "002", "001"].map((name, index) => (
              <img
                key={name}
                src={asset(`/media/client-${name}.webp`)}
                srcSet={`${asset(`/media/client-${name}-96.webp`)} 96w, ${asset(`/media/client-${name}.webp`)} 326w`}
                sizes="32px"
                alt=""
                width="326"
                height="322"
                loading="lazy"
                decoding="async"
                style={{ "--avatar-index": index } as CSSProperties}
              />
            ))}
          </span>
          <span className="happy-clients-label">MÁS DE 2000 CLIENTES FELICES</span>
        </div>}
        <h2>{webHeading ?? <><span>Webs de alto impacto</span><em>ideadas para generar{" "}<br className="statement-title-desktop-break"/><b>confianza y resultados</b></em></>}</h2>
        {!testCopy && !webComparison && <h3><b>Más confianza. Más consultas. Más ventas</b></h3>}
        <p className="statement-copy module-base-copy">
          {webLines ? webLines.map((line, index) => (
            <span className="module-base-copy__line" key={index}>{line}</span>
          )) : <>
          <span className="module-base-copy__group">
            <span className="module-base-copy__line">{testCopy
              ? <><b>Creamos sitios webs</b> que convierten <b>visitas en consultas y ventas.</b></>
              : <>Creamos webs que <b>transmiten autoridad</b> y convierten visitas en consultas.</>}</span>
            <span className="module-base-copy__line"><b>Diseño y contenido</b> trabajan juntos para potenciar tu negocio.</span>
          </span>
          <span className="module-base-copy__group">
            <span className="module-base-copy__line">Analizamos tus objetivos y proponemos <b>mejoras concretas</b>.</span>
            <span className="module-base-copy__line"><b>Charlemos de tu proyecto</b> y encontremos la mejor solución.</span>
          </span>
          </>}
        </p>
        {webAction ?? <a className="orange-cta" href={WHATSAPP_URL}><span className="desktop-only">CHARLEMOS DE TU PROYECTO</span><span className="mobile-only">Contactanos</span></a>}
      </div>
      {webPreview ?? <WebScreenRotator />}
    </section>;
}
