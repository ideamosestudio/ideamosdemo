"use client";

import { useEffect } from "react";
import ServiceExamples from "./ServiceExamples";
import ServiceGuide from "./ServiceGuide";
import ManagedBackgroundVideo from "../app/components/ManagedBackgroundVideo";
import { DarkGridBackground, HeroChrome, HomeAdvisorySection, HomeClosingSections } from "./SharedHomeSections";
import HomeTestimonials from "./HomeTestimonials";
import LightGridFrame from "./LightGridFrame";
import SiteHeader from "./SiteHeader";
import PortfolioLink from "./PortfolioLink";
import { WHATSAPP_URL } from "../lib/whatsapp";

const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

const ecommerceBenefits = [
  ["Elegí cómo cobrar", "WooCommerce e Ideamos no cobran comisión por venta. El medio de pago sí puede cobrarte."],
  ["Envíos según tu operación", "Podemos combinar retiros, zonas de reparto y tarifas por peso o monto del pedido."],
  ["Precios para cada cliente", "Vendé por unidad al público y por caja a distribuidores, con listas y mínimos propios."],
  ["Tu marca hasta el pago", "Diseñamos desde la ficha del producto hasta el último paso de la compra."],
  ["Un solo stock", "Si tu sistema lo permite, conectamos el local con la tienda para evitar vender dos veces la última unidad."],
  ["Libertad de alojamiento", "Elegís dónde alojar tu tienda y podés mudarla a otro servidor sin cambiar de plataforma."],
  ["Una web, una tienda", "Si ya usás WordPress, evaluamos cómo sumar la tienda y conservar las páginas que te traen visitas."],
  ["Costos a la vista", "Podés presupuestar por separado el desarrollo, el alojamiento, el mantenimiento y las licencias."],
];

const problems = [
  ["“Quiero vender online sin depender de un marketplace”", "Con tu propio dominio podés llevar a tus clientes directamente al catálogo. Revisamos qué productos conviene publicar primero y cómo vas a mantener el stock si también vendés por otros canales."],
  ["“No sé cómo arrancar con e-commerce”", "Elegí un producto, su precio y las opciones de entrega. Con ese ejemplo te mostramos cómo comprarían tus clientes en WooCommerce y qué hace falta para cargar el resto."],
  ["“Cargo cada pedido dos veces”", "Revisamos qué permite tu sistema de gestión. Si admite la conexión, definimos qué datos puede recibir de la tienda y cómo detectar un pedido que quedó sin registrar."],
  ["“Ya tengo una tienda, pero no convierte”", "Revisamos dónde se interrumpe la compra. Puede faltar una medida en la ficha, aparecer el costo de envío demasiado tarde o fallar un medio de pago."],
];

function Actions() {
  return <div className="hero-actions internal-actions">
    <a className="cta-glow primary" href={WHATSAPP_URL}><span>Quiero una asesoría sin cargo</span></a>
    <a className="cta-glow secondary" href="#ejemplos"><span>Ver tiendas y precios</span></a>
  </div>;
}

export default function ShopPage() {
  useEffect(() => {
    const onScroll = () => document.documentElement.style.setProperty("--scroll", String(window.scrollY));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return <main className="internal-page shops-page">
    <SiteHeader />

    <section className="hero internal-home-hero matches-home-hero shop-hero" id="inicio">
      <ManagedBackgroundVideo eager className="hero-video" src={asset("/media/hero.mp4")} poster={asset("/media/hero-poster.webp")} />
      <div className="hero-overlay" /><div className="hero-aurora" />
      <HeroChrome />
      <div className="hero-center">
        <p className="availability"><i/> DISEÑO DE TIENDAS ONLINE EN ARGENTINA</p>
        <h1><span>Tiendas online profesionales.</span><span>Diseñadas para vender.</span></h1>
        <p className="hero-copy shop-hero-copy">Desarrollamos tu tienda en WooCommerce con el diseño de tu marca.<br/>Tus clientes ven el stock, calculan el envío y pagan desde el celular.</p>
        <Actions />
      </div>
    </section>

    <LightGridFrame className="shops-light-grid">
    <section className="shops-intro shops-grid-bg">
      <header className="shops-heading">
        <p>ECOMMERCE PROFESIONAL</p>
        <h2>¿Cómo compra un cliente<br/> en tu tienda online?</h2>
        <span>Probamos la compra desde el celular, desde que alguien elige un producto hasta que recibe la confirmación.</span>
      </header>
      <div className="shops-intro-layout">
        <div className="shops-intro-copy">
          <div className="shops-happy" aria-label="Más de 2000 clientes felices">
            <span className="shops-happy-avatars" aria-hidden="true">
              {["003", "002", "001"].map((name) => <img key={name} src={asset(`/media/client-${name}.webp`)} alt="" width="326" height="322" loading="lazy" decoding="async" />)}
            </span>
            <span className="shops-happy-label">MÁS DE 2000 CLIENTES FELICES</span>
          </div>
          <h3><span>Del catálogo</span><span>al primer pedido</span></h3>
          <h4><b>El costo de envío</b> también cuenta</h4>
          <p>Si vendés calzado, tu cliente necesita elegir talle, confirmar stock y saber cuánto cuesta el envío antes de pagar. Definimos esas opciones con vos y probamos qué pasa cuando se agota una variante o el domicilio queda fuera de tu zona de reparto.</p>
          <a className="orange-cta shops-red-cta" href={WHATSAPP_URL}>QUIERO AGENDAR UNA ASESORÍA</a>
          <PortfolioLink>Ver proyectos de tiendas online</PortfolioLink>
        </div>
        <div className="shops-laptop-visual">
          <img src={asset("/media/sunglasses.webp")} alt="Tienda online de anteojos desarrollada por Ideamos" width="1200" height="920" loading="lazy" decoding="async" />
        </div>
      </div>
    </section>

    <section className="shops-ecommerce shops-grid-bg">
      <header className="shops-heading shops-ecommerce-heading">
        <p>DESARROLLO EN WOOCOMMERCE</p>
        <h2>¿Estás pensando en Tiendanube?</h2>
        <span>En Ideamos no armamos tiendas en Tiendanube. Con WooCommerce elegís dónde alojar tu tienda,<br/> cómo cobrar y qué reglas aplicar a cada pedido.</span>
      </header>
      <div className="shops-ecommerce-layout">
        <div>{ecommerceBenefits.slice(0, 4).map(([title, copy]) => <article key={title}><i/><h3>{title}</h3><p>{copy}</p></article>)}</div>
        <div className="shops-ecommerce-visual"><ManagedBackgroundVideo src={asset("/media/marketing-wilde.webm")} poster={asset("/media/marketing-wilde-poster.webp")} /></div>
        <div>{ecommerceBenefits.slice(4).map(([title, copy]) => <article key={title}><i/><h3>{title}</h3><p>{copy}</p></article>)}</div>
      </div>
      <div className="shops-ecommerce-actions">
        <a className="orange-cta" href={WHATSAPP_URL}>QUIERO UNA TIENDA ONLINE</a>
        <a className="shops-compare" href={asset("/desarrollo-tiendas-woocommerce/#inversion")}>Comparar con Tiendanube</a>
      </div>
    </section>

    <section className="service-section service-benefits shops-problems">
      <DarkGridBackground />
      <header className="service-heading">
        <p>SOLUCIONES A TU MEDIDA</p>
        <h2>¿Qué problemas resolvemos con tu tienda<br/>online?</h2>
        <div className="shops-benefits-lead">Cada negocio es distinto, pero los desafíos se repiten: vender más, simplificar procesos y dejar de perder tiempo. Transformamos esas necesidades en tiendas que funcionan solas, atraen clientes y convierten visitas en ventas reales.</div>
      </header>
      <div className="service-items service-benefits-grid">
        {problems.map(([title, copy], index) => <article key={title}>
          <span className={`benefit-motion benefit-motion-${index + 1}`} aria-hidden="true"><i/><i/><i/><i/></span>
          <h3>{title}</h3>
          <p>{copy}</p>
        </article>)}
      </div>
      <Actions />
    </section>

    <HomeTestimonials />

    <HomeAdvisorySection />
    </LightGridFrame>
    <ServiceExamples kind="shop" />

    <ServiceGuide service="shop" />
    <HomeClosingSections showAdvisory={false} darkGrid />
  </main>;
}
