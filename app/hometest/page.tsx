import type { Metadata } from "next";
import HomeHero from "../../components/HomeHero";
import { HomeWebStatement } from "../../components/HomeWebStatement";
import LightGridFrame from "../../components/LightGridFrame";
import CircularIdentity from "../test2027/CircularIdentity";
import CylsaTablet from "../test2027/CylsaTablet";
import "../home-web-intro.css";
import { WHATSAPP_URL } from "../../lib/whatsapp";
import { HomePage } from "../page";
import SpecularButtons from "../test2027/SpecularButtons";
import ServiceReveal from "./ServiceReveal";
import styles from "./home-test.module.css";

export const metadata: Metadata = {
  title: { absolute: "HOME TEST | Ideamos" },
  robots: { index: false, follow: false },
};

export default function HomeTest() {
  return (
    <>
      <SpecularButtons />
      <HomePage
        previewClassName={styles.preview}
        hero={<HomeHero compactMobile />}
        afterHero={<>
          <LightGridFrame className="home-services-grid home-web-intro">
            <HomeWebStatement
              id="web-sin-subtitulo"
              webComparison
              webEyebrow={<CircularIdentity />}
              webPreview={<CylsaTablet laptop project="cylsa" />}
              webLines={[
                <>Webs que <b>transmiten autoridad</b> y convierten <b>visitas en consultas.</b></>,
                <><b>Diseño y contenido</b> trabajan juntos <b>para potenciar tu negocio.</b></>,
                <><b>Contactanos hoy mismo</b> y <b>charlemos de tu proyecto.</b></>,
              ]}
            />
          </LightGridFrame>
          <LightGridFrame className="home-services-grid home-web-intro home-web-dark">
            <HomeWebStatement
              id="web-sin-subtitulo-2"
              webComparison
              webEyebrow={<CircularIdentity label="Tiendas Online" />}
              webPreview={<CylsaTablet laptop project="cylsa" />}
              webHeading={<>
                <span>Tiendas que atrapan</span>{" "}
                <em>a primera vista e{" "}<br /><b>invitan a comprar</b></em>
              </>}
              webLines={[
                "Somos especialistas en tiendas premium que impactan.",
                "Cada detalle está pensado para destacar tus productos,",
                <b key="benefit">darle valor a tu marca y ayudarte a vender más.</b>,
              ]}
              webAction={<a className="orange-cta" href={WHATSAPP_URL}>QUIERO QUE ME ASESOREN</a>}
            />
          </LightGridFrame>
        </>}
      />
      <ServiceReveal />
    </>
  );
}
