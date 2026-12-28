import LightGridFrame from "../../components/LightGridFrame";
import { WHATSAPP_URL } from "../../lib/whatsapp";
import GravedadPhone from "../test2027/GravedadPhone";
import SpecularButtons from "../test2027/SpecularButtons";
import TestTextReveal from "../test2027/TestTextReveal";
import "../test2027/specular-buttons.css";
import "../test2027/test2027-text-reveal.css";
import "./web-benefits.css";

const benefits = [
  [
    {
      icon: "search",
      title: "Llegá a nuevos clientes",
      copy: "Quien todavía no conoce tu empresa puede encontrarte en Google justo cuando necesita el producto o servicio que ofrecés.",
    },
    {
      icon: "quality",
      title: "Que se note tu nivel",
      copy: "Cuando te digan «pasame tu web», mandala con orgullo. Que la primera impresión esté a la altura de lo que hacés todos los días.",
    },
    {
      icon: "trust",
      title: "Transmití confianza",
      copy: "Antes de llamarte, tu cliente puede ver un trabajo parecido al que necesita y saber cómo le fue a quien te contrató.",
    },
    {
      icon: "value",
      title: "Hacé valer tu trabajo",
      copy: "Cuando se ve qué hacés distinto y por qué eso importa, tu cliente tiene razones para elegirte aunque no seas el más barato.",
    },
  ],
  [
    {
      icon: "sales",
      title: "Convertí visitas en ventas",
      copy: "Si alguien piensa «esto es justo lo que buscaba», tu web puede ayudarlo a consultar, reservar o comprar en ese mismo momento.",
    },
    {
      icon: "repeat",
      title: "Que vuelvan a comprarte",
      copy: "Un cliente puede estar buscando en otro lado algo que también ofrecés. Mostrale qué más hacés y dale un motivo para volver.",
    },
    {
      icon: "time",
      title: "Ganá tiempo cada día",
      copy: "¿Cuántas veces explicás lo mismo por WhatsApp? Tu web puede resolver las dudas de siempre y dejarte más tiempo para vender.",
    },
    {
      icon: "leisure",
      title: "Disfrutá tu tiempo libre",
      copy: "Mientras vos disfrutás del asado del domingo, alguien puede descubrir tu empresa y dejarte una consulta para el lunes.",
    },
  ],
];

function BenefitColumn({ items }: { items: typeof benefits[number] }) {
  return <div className="shop-column">
    {items.map(({ icon, title, copy }) => (
      <article key={title} data-reveal>
        <img
          className="shop-feature-art"
          data-illustration={icon}
          src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/web-benefits/${icon}.webp`}
          alt=""
          width="144"
          height="144"
          loading="lazy"
          decoding="async"
        />
        <h3>{title}</h3>
        <p>{copy}</p>
      </article>
    ))}
  </div>;
}

export default function WebBenefits() {
  return <div className="home-page design-web-shared-module test2027-specular web-benefits">
    <TestTextReveal scope="#web-benefits" />
    <SpecularButtons scope="#web-benefits" />
    <LightGridFrame className="home-services-grid">
      <section className="ecommerce white-section shared-section-bg" id="web-benefits" aria-labelledby="web-benefits-title">
        <div className="section-heading" data-reveal>
          <p>DISEÑO WEB A MEDIDA</p>
          <h2 id="web-benefits-title">¿Qué puede hacer una web{" "}<br className="desktop-only" />de Ideamos por tu empresa?</h2>
          <span>
            Tus mejores clientes ya saben <b>por qué vale la pena elegirte.</b>{" "}<br className="desktop-only" />
            Pensamos tu proyecto para que quien hoy no te conoce <b>mañana te compre.</b>
          </span>
        </div>
        <div className="shop-layout">
          <BenefitColumn items={benefits[0]} />
          <GravedadPhone />
          <BenefitColumn items={benefits[1]} />
        </div>
        <div className="ecommerce-actions">
          <a className="cta-glow primary" href={WHATSAPP_URL}>QUIERO HABLAR DE MI PROYECTO</a>
          <a className="cta-glow secondary" href="#portfolio">VER TRABAJOS REALIZADOS</a>
        </div>
      </section>
    </LightGridFrame>
  </div>;
}
