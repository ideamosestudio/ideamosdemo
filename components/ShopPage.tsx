"use client";

import ServiceIcon, {ShopFeature} from "./ServiceIcon";
import { useEffect, type ReactNode } from "react";
import ServiceGuide from "./ServiceGuide";
import ManagedBackgroundVideo from "../app/components/ManagedBackgroundVideo";
import { HeroChrome, HomeAdvisorySection, HomeClosingSections } from "./SharedHomeSections";
import HomeTestimonials from "./HomeTestimonials";
import LightGridFrame from "./LightGridFrame";
import SiteHeader from "./SiteHeader";
import { WHATSAPP_URL } from "../lib/whatsapp";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const ecommerceBenefits = [
  ["Cobrás online sin vueltas", "Aceptá tarjetas, transferencias y billeteras en un checkout rápido y seguro."],
  ["Opciones de envío", "Mostrá tarifas y tiempos en vivo. Seguimiento para el cliente, sin complicaciones."],
  ["No nos pagás comisiones", "Ideamos no cobra por venta. Las plataformas y los medios de pago pueden cobrar sus propias tarifas."],
  ["Transmití confianza", "Pagos seguros y envíos integrados le dan a tu marca el respaldo que necesita."],
  ["Gestión de catálogo y stock", "Cargá productos, variantes y precios en minutos. Sincronizá inventario y alertas."],
  ["Diseño estratégico a medida", "Cada elemento guía al usuario, simplifica la compra y aumenta la conversión."],
  ["Tomá decisiones informadas", "Mirá ventas, conversión y ticket promedio para invertir donde más rinde."],
  ["Mejor atención en menos tiempo", "Tus clientes ven precios, stock, tiempos y medios de pago sin preguntarte nada."],
];

const problems = [
  [
    <>“No quiero depender<br /> de Mercado Libre”</>,
    <>Con tu propia tienda, elegís<br /> qué productos mostrar,<br /> cómo cobrar y qué envíos<br /> ofrecer a tus clientes.</>,
  ],
  [
    <>“¿Cómo empiezo<br /> a vender online?”</>,
    <>Te ayudamos a elegir<br /> la plataforma, armar<br /> tu catálogo y configurar<br /> los pagos y los envíos.</>,
  ],
  [
    <>“Cargo cada pedido<br /> dos veces”</>,
    <>Revisamos si tu sistema<br /> de gestión puede importar<br /> los pedidos de tu tienda<br /> de forma automática.</>,
  ],
  [
    <>“Tengo visitas,<br /> pero pocas ventas”</>,
    <>Buscamos dónde se frena<br /> la compra y probamos<br /> mejoras en las fichas,<br /> los envíos y el pago.</>,
  ],
];

function Actions() {
  return <div className="hero-actions internal-actions">
    <a className="cta-glow primary" href={WHATSAPP_URL}><span>Quiero una asesoría sin cargo</span></a>
    <a className="cta-glow secondary" href="#portfolio"><span>Ver portfolio</span></a>
  </div>;
}

type ShopPageProps = {
  coverClassName?: string;
  heroContent: ReactNode;
  introReplacement: ReactNode;
  afterEcommerce: ReactNode;
  beforeTestimonials: ReactNode;
};

export default function ShopPage({
  coverClassName = "", heroContent, introReplacement, afterEcommerce, beforeTestimonials,
}: ShopPageProps) {
  useEffect(() => {
    const onScroll = () => document.documentElement.style.setProperty("--scroll", String(window.scrollY));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <main className={`internal-page shops-page navigation-page ${coverClassName}`}>
    <SiteHeader />

    <section className="hero internal-home-hero matches-home-hero shop-hero navigation-hero" id="inicio">
      <ManagedBackgroundVideo eager playWhileVisible className="hero-video" src={asset("/media/hero.mp4")} poster={asset("/media/hero-poster.webp")} />
      <div className="hero-overlay" /><div className="hero-aurora" />
      <HeroChrome />
      <div className="hero-center">
        {heroContent}
        <Actions />
      </div>
    </section>

    {introReplacement}

    <LightGridFrame className="shops-light-grid">
    <section className="shops-ecommerce shops-grid-bg" id="tienda-online">
      <header className="shops-heading shops-ecommerce-heading">
        <p>ECOMMERCE ESTRATÉGICO</p>
        <h2>¿Necesitás una tienda online para<br/> automatizar tus ventas?</h2>
        <span>Desde el cobro hasta el despacho, definimos qué tareas se pueden automatizar<br/> según tu plataforma y los sistemas que ya usás.</span>
      </header>
      <div className="shops-ecommerce-layout">
        <div>{ecommerceBenefits.slice(0, 4).map(([title, copy], index) => <article key={title}><ShopFeature index={index}/><h3>{title}</h3><p>{copy}</p></article>)}</div>
        <div className="shops-ecommerce-visual">
          <ManagedBackgroundVideo
            playWhileVisible
            src={asset("/media/marketing-wilde-transparente.webm")}
            poster={asset("/media/marketing-wilde-transparente-poster.webp")}
          />
        </div>
        <div>{ecommerceBenefits.slice(4).map(([title, copy], index) => <article key={title}><ShopFeature index={index+4}/><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
      <div className="shops-ecommerce-actions">
        <a className="orange-cta" href={WHATSAPP_URL}>QUIERO UNA TIENDA ONLINE</a>
        <a className="orange-cta" href={asset("/desarrollo-tiendas-woocommerce/")}>CONOCER WOOCOMMERCE</a>
      </div>
    </section>

    {afterEcommerce}

    <section className="service-section service-benefits shops-problems" id="soluciones-tienda">
      <header className="service-heading">
        <p>SOLUCIONES A TU MEDIDA</p>
        <h2>¿Qué problemas resolvemos<br /> con tu tienda online?</h2>
        <div className="shops-benefits-lead">Cada negocio es distinto, pero los desafíos se repiten: vender más, simplificar procesos y dejar de perder tiempo. Transformamos esas necesidades en tiendas que funcionan solas, atraen clientes y convierten visitas en ventas reales.</div>
      </header>
      <div className="service-items service-benefits-grid">
        {problems.map(([title, copy], index) => <article key={index}>
          <span className="benefit-motion" aria-hidden="true"><ServiceIcon name={(['shop', 'brief', 'flow', 'chart'] as const)[index]??"brief"} size={56}/></span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>)}
      </div>
      <Actions />
    </section>

    {beforeTestimonials}
    <ServiceGuide service="shop" light openFirst={false} />
    <HomeTestimonials />

    <HomeAdvisorySection />
    </LightGridFrame>
    <HomeClosingSections showAdvisory={false} darkGrid />
  </main>;
}
