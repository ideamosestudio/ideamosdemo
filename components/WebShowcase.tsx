import type { ReactNode } from "react";
import CircularIdentity from "../app/test2027/CircularIdentity";
import CylsaTablet from "../app/test2027/CylsaTablet";
import { HomeWebStatement } from "./HomeWebStatement";
import LightGridFrame from "./LightGridFrame";
import "../app/home-web-intro.css";
import { WHATSAPP_URL } from "../lib/whatsapp";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export function WebShowcase({ shop = false, afterFirst }: { shop?: boolean; afterFirst?: ReactNode }) {
  return <>
    <LightGridFrame className="home-services-grid home-web-intro">
      <HomeWebStatement
        webComparison
        id="web-sin-subtitulo"
        webEyebrow={<CircularIdentity label={shop ? "Tiendas Online" : undefined} />}
        webPreview={<CylsaTablet laptop project="supercoffee" />}
        webAction={shop ? <a className="orange-cta" href={WHATSAPP_URL}>QUIERO QUE ME ASESOREN</a> : undefined}
        webHeading={shop ? <>
          <span>Tiendas que atrapan</span>{" "}
          <em>a primera vista e{" "}<br /><b>invitan a comprar</b></em>
        </> : undefined}
        webLines={shop ? [
          "Somos especialistas en tiendas premium que impactan.",
          "Cada detalle está pensado para destacar tus productos,",
          <b key="benefit">darle valor a tu marca y ayudarte a vender más.</b>,
        ] : [
          <>Webs que <b>transmiten autoridad</b> y convierten <b>visitas en consultas.</b></>,
          <><b>Diseño y contenido</b> trabajan juntos <b>para potenciar tu negocio.</b></>,
          <><b>Contactanos hoy mismo</b> y <b>charlemos de tu proyecto.</b></>,
        ]}
      />
    </LightGridFrame>
    {afterFirst}
    <LightGridFrame className="home-services-grid home-web-intro home-web-dark">
      <HomeWebStatement
        webComparison
        id="web-sin-subtitulo-2"
        webEyebrow={<CircularIdentity />}
        webPreview={<CylsaTablet laptop />}
        webHeading={<>
          <span>Tu próximo cliente</span>{" "}
          <em>empieza a elegirte{" "}<br className="statement-title-desktop-break" /><b>antes de hablar con vos</b></em>
        </>}
        webLines={[<>
          Pensá en el tipo de trabajo que <b>te gustaría hacer más seguido.</b>{" "}
          Lo ponemos en primer plano en tu web para que te contacten más personas que buscan <b>lo que mejor sabés hacer.</b>{" "}
          <b>Contactanos y charlemos.</b>
        </>]}
        webAction={<a className="orange-cta" href={asset("/portfolio/")}>VER EL PORTFOLIO COMPLETO</a>}
      />
    </LightGridFrame>
  </>;
}
