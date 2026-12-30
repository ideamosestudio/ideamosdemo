import type { Metadata } from "next";
import HomeHero from "../../components/HomeHero";
import { HomeWebStatement } from "../../components/HomeWebStatement";
import LightGridFrame from "../../components/LightGridFrame";
import CircularIdentity from "../test2027/CircularIdentity";
import { CylsaPreview, GoogleVideo, PreviewPlayback } from "./PreviewPlayback";
import "../home-web-intro.css";
import { WHATSAPP_NUMBER, WHATSAPP_URL } from "../../lib/whatsapp";
import LightDirectory from "./LightDirectory";
import Ecommerce from "./Ecommerce";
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
        showDirectory={false}
        showGoogle={false}
        shopModule={false}
        previewClassName={styles.preview}
        hero={<HomeHero compactMobile />}
        afterHero={<>
          <LightGridFrame className={`home-services-grid home-web-intro home-web-dark ${styles.web}`}>
            <HomeWebStatement
              id="web-sin-subtitulo"
              webComparison
              webEyebrow={<CircularIdentity />}
              webPreview={<CylsaPreview />}
              webLines={[
                <>Webs que <b>transmiten autoridad</b> y convierten <b>visitas en consultas.</b></>,
                <><b>Diseño y contenido</b> trabajan juntos <b>para potenciar tu negocio.</b></>,
                <><b>Contactanos hoy mismo</b> y <b>charlemos de tu proyecto.</b></>,
              ]}
            />
          </LightGridFrame>
          <Ecommerce />
          <LightDirectory />
          <LightGridFrame className="home-services-grid home-web-intro home-web-dark">
            <HomeWebStatement
              id="web-sin-subtitulo-2"
              webComparison
              webEyebrow={<CircularIdentity label="Tiendas Online" />}
              webPreview={<CylsaPreview />}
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
          <LightGridFrame className={`home-services-grid home-web-intro ${styles.google}`}>
            <HomeWebStatement
              id="google"
              webComparison
              webEyebrow={<CircularIdentity label="Posicionamiento en Google" />}
              webPreview={<GoogleVideo />}
              webHeading={<>
                <span>Convertimos tu web en una</span>{" "}
                <em>máquina de generar tráfico,{" "}<br className="statement-title-desktop-break" /><b>consultas y ventas</b></em>
              </>}
              webLines={[
                "Atraemos personas que ya buscan lo que ofrecés y generamos consultas.",
                "Combinamos SEO y Google Ads para darte visibilidad y mejores resultados.",
                "Medimos llamadas y mensajes para invertir donde realmente rinde.",
                <b key="contact">Hablemos de tu negocio y armemos una estrategia para crecer.</b>,
              ]}
              webAction={
                <a className="orange-cta" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola Ideamos, quisiera agendar una llamada para recibir asesoramiento sobre posicionamiento en Google.")}`}>
                  <span className="desktop-only">QUIERO AGENDAR UNA LLAMADA</span>
                  <span className="mobile-only">QUIERO ASESORAMIENTO</span>
                </a>
              }
            />
          </LightGridFrame>
        </>}
      />
      <ServiceReveal />
      <PreviewPlayback />
    </>
  );
}
