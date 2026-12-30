"use client";

import ServiceIcon, {ShopFeature} from "./ServiceIcon";
import { useEffect, type ReactNode } from "react";
import ServiceExamples from "./ServiceExamples";
import ServiceGuide from "./ServiceGuide";
import ManagedBackgroundVideo from "../app/components/ManagedBackgroundVideo";
import { DarkGridBackground, HeroChrome, HomeAdvisorySection, HomeClosingSections } from "./SharedHomeSections";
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
  ["“Quiero vender online sin depender de un marketplace”", "Con tu propio dominio podés llevar a tus clientes directamente al catálogo. Revisamos qué productos conviene publicar primero y cómo vas a mantener el stock si también vendés por otros canales."],
  ["“No sé cómo arrancar con e-commerce”", "Elegí un producto, su precio y las opciones de entrega. Con ese ejemplo podemos definir qué plataforma te conviene y qué información necesitamos para cargar el resto."],
  ["“Cargo cada pedido dos veces”", "Revisamos qué permite tu sistema de gestión. Si admite la conexión, definimos qué datos puede recibir de la tienda y cómo detectar un pedido que quedó sin registrar."],
  ["“Ya tengo una tienda, pero no convierte”", "Revisamos dónde se interrumpe la compra. Puede faltar una medida en la ficha, aparecer el costo de envío demasiado tarde o fallar un medio de pago."],
];

const previewProblems = [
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

function Actions({ preview }: { preview: boolean }) {
  return <div className="hero-actions internal-actions">
    <a className="cta-glow primary" href={WHATSAPP_URL}><span>Quiero una asesoría sin cargo</span></a>
    <a className="cta-glow secondary" href={preview ? "#portfolio" : "#ejemplos"}><span>{preview ? "Ver portfolio" : "Ver tiendas y precios"}</span></a>
  </div>;
}

type ShopPageProps = {
  coverClassName?: string;
  preview?: boolean;
  heroContent?: ReactNode;
  introReplacement?: ReactNode;
  afterEcommerce?: ReactNode;
  beforeTestimonials?: ReactNode;
};

export default function ShopPage({
  coverClassName = "", preview = false, heroContent, introReplacement, afterEcommerce, beforeTestimonials,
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
      <ManagedBackgroundVideo eager playWhileVisible={preview} className="hero-video" src={asset("/media/hero.mp4")} poster={asset("/media/hero-poster.webp")} />
      <div className="hero-overlay" /><div className="hero-aurora" />
      <HeroChrome />
      <div className="hero-center">
        {heroContent ?? <>
          <p className="availability"><i/> DISEÑO DE TIENDAS ONLINE EN ARGENTINA</p>
          <h1><span>Vendé con tu tienda.</span><span>Gestioná cada pedido</span></h1>
          <p className="hero-copy shop-hero-copy"><span className="hero-copy-line">Vendé online con pagos y envíos configurados.</span><span className="hero-copy-line">Actualizá precios y stock desde tu panel.</span></p>
        </>}
        <Actions preview={preview} />
      </div>
    </section>

    {introReplacement}

    <LightGridFrame className="shops-light-grid">
    {!introReplacement && <section className="shops-intro shops-grid-bg">
      <header className="shops-heading">
        <p>ECOMMERCE PROFESIONAL</p>
        <h2>¿Cómo compra un cliente<br/> en tu tienda online?</h2>
        <span>Probamos la compra desde el celular, desde que alguien elige un producto hasta que recibe la confirmación.</span>
      </header>
      <div className="shops-intro-layout">
        <div className="shops-intro-copy">
          <div className="shops-happy" aria-label="Más de 2.000 clientes felices">
            <span className="shops-happy-avatars" aria-hidden="true">
              {["003", "002", "001"].map((name) => <img key={name} src={asset(`/media/client-${name}.webp`)} alt="" width="326" height="322" loading="lazy" decoding="async" />)}
            </span>
            <span className="shops-happy-label happy-clients-label">MÁS DE 2.000 CLIENTES FELICES</span>
          </div>
          <h3><span>Del catálogo</span><span>al primer pedido</span></h3>
          <h4><b>El costo de envío</b> también cuenta</h4>
          <p>Si vendés calzado, tu cliente necesita <b>elegir talle, confirmar stock</b> y saber <b>cuánto cuesta el envío</b> antes de pagar. Definimos esas opciones con vos y probamos qué pasa cuando <b>se agota una variante</b> o el domicilio queda <b>fuera de tu zona de reparto</b>.</p>
          <a className="orange-cta shops-red-cta" href={WHATSAPP_URL}>QUIERO AGENDAR UNA ASESORÍA</a>
        </div>
        <div className="shops-laptop-visual">
          <img src={asset("/media/sunglasses.webp")} alt="Tienda online de anteojos desarrollada por Ideamos" width="1200" height="920" loading="lazy" decoding="async" />
        </div>
      </div>
    </section>}

    <section className="shops-ecommerce shops-grid-bg" id={preview ? "tienda-online" : undefined}>
      <header className="shops-heading shops-ecommerce-heading">
        <p>ECOMMERCE ESTRATÉGICO</p>
        <h2>¿Necesitás una tienda online para<br/> automatizar tus ventas?</h2>
        <span>Desde el cobro hasta el despacho, definimos qué tareas se pueden automatizar<br/> según tu plataforma y los sistemas que ya usás.</span>
      </header>
      <div className="shops-ecommerce-layout">
        <div>{ecommerceBenefits.slice(0, 4).map(([title, copy], index) => <article key={title}><ShopFeature index={index}/><h3>{title}</h3><p>{copy}</p></article>)}</div>
        <div className="shops-ecommerce-visual">
          <ManagedBackgroundVideo
            playWhileVisible={preview}
            src={asset(preview ? "/media/marketing-wilde-transparente.webm" : "/media/marketing-wilde.webm")}
            poster={asset(preview ? "/media/marketing-wilde-transparente-poster.webp" : "/media/marketing-wilde-poster.webp")}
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

    <section className="service-section service-benefits shops-problems" id={preview ? "soluciones-tienda" : undefined}>
      {!preview && <DarkGridBackground />}
      <header className="service-heading">
        <p>SOLUCIONES A TU MEDIDA</p>
        <h2>{preview
          ? <>¿Qué problemas resolvemos<br /> con tu tienda online?</>
          : <>¿Qué problemas resolvemos con tu tienda<br /> online?</>}</h2>
        <div className="shops-benefits-lead">Cada negocio es distinto, pero los desafíos se repiten: vender más, simplificar procesos y dejar de perder tiempo. Transformamos esas necesidades en tiendas que funcionan solas, atraen clientes y convierten visitas en ventas reales.</div>
      </header>
      <div className="service-items service-benefits-grid">
        {(preview ? previewProblems : problems).map(([title, copy], index) => <article key={index}>
          <span className="benefit-motion" aria-hidden="true"><ServiceIcon name={(['shop', 'brief', 'flow', 'chart'] as const)[index]??"brief"} size={56}/></span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>)}
      </div>
      <Actions preview={preview} />
    </section>

    {beforeTestimonials}
    {preview && <ServiceGuide service="shop" light openFirst={false} />}
    <HomeTestimonials />

    <HomeAdvisorySection />
    </LightGridFrame>
    {!preview && <ServiceExamples kind="shop" />}

    {!preview && <ServiceGuide service="shop" />}
    <HomeClosingSections showAdvisory={false} darkGrid />
  </main>;
}
