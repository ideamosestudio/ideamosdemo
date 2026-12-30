import {ShopFeature} from "../components/ServiceIcon";
import type { ReactNode } from "react";
import "./home-service-directory.css";
import { HomeModuleRules, HomeWebStatement } from "../components/HomeWebStatement";
import HomeHero from "../components/HomeHero";
import { HomeAdvisorySection, HomeClosingSections } from "../components/SharedHomeSections";
import SiteHeader from "../components/SiteHeader";
import PortfolioDriftWall from "../components/PortfolioDriftWall";
import LightGridFrame from "../components/LightGridFrame";
import HomeTestimonials from "../components/HomeTestimonials";
import {
  GoogleScreenRotator,
  HomeEnhancements,
  ShopScreenRotator,
} from "../components/HomeClientEnhancements";
import { WHATSAPP_URL } from "../lib/whatsapp";
import SpecularButtons from "./test2027/SpecularButtons";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
const ecommerceLeft = [
  ["Cobrás online sin vueltas", "Aceptá tarjetas, transferencias y billeteras en un checkout rápido y seguro. Activamos Mercado Pago y métodos locales para que cobres desde el día uno."],
  ["Envíos más fácil", "Mostrá tarifas y tiempos en vivo con Correo Argentino, Andreani y OCA. Seguimiento para el cliente y retiro en punto o a domicilio, sin complicaciones."],
  ["No nos pagás comisiones", "Tu tienda es 100% tuya: dominio, hosting y acceso administrador desde el día uno. Ideamos no te cobra por venta ni alquiler mensual."],
  ["Transmití confianza", "Una web profesional con dominio propio, pagos seguros y envíos integrados le da a tu marca el respaldo que un perfil de redes no puede ofrecer."],
];
const ecommerceRight = [
  ["Gestión de catálogo y stock", "Cargá productos, variantes y precios en minutos, sin planillas eternas. Sincronizá inventario y alertas para no vender lo que no hay."],
  ["Diseño estratégico a medida", "Cada elemento cumple una función: guiar al usuario, simplificar la compra y aumentar la conversión. Nada está puesto al azar."],
  ["Tomá decisiones informadas", "Mirá ventas, conversión y ticket promedio en un tablero claro. Detectá qué canales rinden y dónde conviene invertir más."],
  ["Mejor atención en menos tiempo", "El cliente puede ver precios, stock, tiempos y medios de pago sin preguntarte nada. Respondés menos mensajes y vendés más."],
];

export function HomePage({ showDirectory = true, showGoogle = true, hero = <HomeHero />, testCopy = false, previewModule, afterHero, shopModule, previewClassName, footerResources }: { showDirectory?: boolean; showGoogle?: boolean; hero?: ReactNode; testCopy?: boolean; previewModule?: ReactNode; afterHero?: ReactNode; shopModule?: ReactNode; previewClassName?: string; footerResources?: ReactNode } = {}) {
  return <main className={`home-page${previewClassName ? ` ${previewClassName}` : ""}`}>
    <link rel="preload" href={asset("/media/hero-poster.webp")} as="image" type="image/webp" fetchPriority="high" />
    <HomeModuleRules />
    <HomeEnhancements />
    <SiteHeader />

    {hero}

    {afterHero}

    {showDirectory && !previewModule && <section className="service-guide service-directory" aria-labelledby="explorar-servicios">
      <div className="service-directory__inner">
        <div className="service-directory__intro">
          <p className="service-directory__eyebrow">SOLUCIONES DIGITALES</p>
          <h2 id="explorar-servicios">Diseño web y marketing digital para <span>tu empresa</span></h2>
          <p className="service-directory__description">Desde Buenos Aires, acompañamos a empresas de Argentina con diseño, estrategia y tecnología. Encontrá la solución para el próximo paso de tu negocio.</p>
          <a className="service-directory__contact cta-glow secondary" href={WHATSAPP_URL}>
            <span className="desktop-only">QUIERO ASESORAMIENTO PARA MI PROYECTO</span>
            <span className="mobile-only">QUIERO CONTACTARME</span>
          </a>
        </div>
        <nav className="service-directory__services" aria-label="Explorar servicios de Ideamos">
          {[
            { path: "/diseno-web-autoadministrable/", title: "Diseño web", description: "Sitios profesionales que presentan tu empresa y facilitan las consultas." },
            { path: "/tiendas-online/", title: "Tiendas online", description: "Diseño y desarrollo de ecommerce para llevar tu negocio más lejos." },
            { path: "/posicionamiento-web/", title: "SEO y Google Ads", description: "Posicionamiento web para conectar con quienes buscan lo que ofrecés." },
            { path: "/marketing-digital/", title: "Marketing digital", description: "Estrategia, contenido y campañas con objetivos claros." },
          ].map((service) => (
            <a
              className="service-directory__item"
              href={asset(service.path)}
              key={service.path}
            >

              <span className="service-directory__copy">
                <span className="service-directory__title">{service.title}</span>
                <span className="service-directory__detail">{service.description}</span>
              </span>

            </a>
          ))}
        </nav>
      </div>
    </section>}

    <LightGridFrame className="home-services-grid">
    {!afterHero && <HomeWebStatement testCopy={testCopy} />}

    {shopModule ?? <section className="ecommerce white-section shared-section-bg" id="tiendas">
      <div className="section-heading" data-reveal><p>ECOMMERCE ESTRATÉGICO</p><h2>¿Necesitás una tienda online para automatizar tus ventas?</h2><span><b>Automatizá tus ventas</b> con una <b>tienda diseñada para convertir</b>: estrategia, procesos simples y <b>tecnología que trabaja por vos.</b> Es escalable, segura y pensada para crecer con tu negocio.</span></div>
      <div className="shop-layout">
        <div className="shop-column">{ecommerceLeft.map(([title, copy], index) => <article key={title} data-reveal><ShopFeature index={index}/><h3>{title}</h3><p>{copy}</p></article>)}</div>
        <ShopScreenRotator />
        <div className="shop-column">{ecommerceRight.map(([title, copy], index) => <article key={title} data-reveal><ShopFeature index={index+4}/><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
      <div className="ecommerce-actions"><a className="cta-glow primary" href={WHATSAPP_URL}><span className="desktop-only">Quiero una tienda online</span><span className="mobile-only">Contactanos</span></a><a className="cta-glow secondary" href={WHATSAPP_URL}><span className="desktop-only">Quiero hablar con un experto</span><span className="mobile-only">Contacta un experto</span></a></div>
    </section>}

    {showGoogle && <section className="google-scene white-section shared-section-bg" id="google" data-module-base>
      <div className={`google-content module-base${testCopy ? " google-content--without-support" : ""}`} data-reveal>
        <p>POSICIONAMIENTO EN GOOGLE</p>
        <h2>{testCopy
          ? <><span className="google-title-line">Convertimos tu web</span><span className="google-title-line">en una máquina de</span><span className="google-title-line">crear leads y ventas</span></>
          : <>Convertimos tu web en una máquina de generar tráfico, leads y ventas</>}</h2>
        {!testCopy && <h3><b>Liderá Google</b> con estrategias de <b>SEO y Google Ads</b></h3>}
        <p className="body-copy module-base-copy">
          <span className="module-base-copy__group">
            <span className="module-base-copy__line">{testCopy
              ? <>Llegamos a <b>quienes ya buscan lo que ofrecés en Google.</b></>
              : <>Atraemos personas que ya buscan <b>lo que ofrecés</b> y generamos consultas.</>}</span>
            <span className="module-base-copy__line">{testCopy
              ? <>Atraemos <b>clientes que ya están decididos a comprar.</b></>
              : <>Combinamos <b>SEO y Google Ads</b> para darte visibilidad y mejores resultados.</>}</span>
          </span>
          <span className="module-base-copy__group">
            <span className="module-base-copy__line">{testCopy
              ? <>Convertimos búsquedas en Google en <b>consultas y ventas.</b></>
              : <>Medimos llamadas y mensajes para invertir <b>donde realmente rinde</b>.</>}</span>
            <span className="module-base-copy__line">{testCopy
              ? <><b>Contactanos hoy y te asesoramos.</b></>
              : <><b>Hablemos de tu negocio</b> y armemos una estrategia para crecer.</>}</span>
          </span>
        </p>
        <a className="orange-cta" href={WHATSAPP_URL}><span className="desktop-only">QUIERO ESTAR PRIMERO EN GOOGLE</span><span className="mobile-only">Contactanos</span></a>
      </div>
      <GoogleScreenRotator />
    </section>}
    </LightGridFrame>

    <PortfolioDriftWall />

    {previewModule}

    <LightGridFrame className="home-closing-light-grid">
      <HomeTestimonials />
      <HomeAdvisorySection />
    </LightGridFrame>

    <HomeClosingSections showAdvisory={false} darkGrid resources={footerResources} />
  </main>;
}

export default function Home() {
  return <>
    <SpecularButtons />
    <HomePage hero={<HomeHero compactMobile />} />
  </>;
}
