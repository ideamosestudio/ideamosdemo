import { ShopFeature } from "../../components/ServiceIcon";
import LightGridFrame from "../../components/LightGridFrame";
import { WHATSAPP_URL } from "../../lib/whatsapp";
import styles from "./home.module.css";

const wilde = `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/media/marketing-wilde-transparente`;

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

export default function Ecommerce() {
  return (
    <LightGridFrame className="home-services-grid">
      <section className="ecommerce white-section shared-section-bg" id="tiendas">
        <div className="section-heading" data-reveal><p>ECOMMERCE ESTRATÉGICO</p><h2>¿Necesitás una tienda online para automatizar tus ventas?</h2><span><b>Automatizá tus ventas</b> con una <b>tienda diseñada para convertir</b>: estrategia, procesos simples y <b>tecnología que trabaja por vos.</b> Es escalable, segura y pensada para crecer con tu negocio.</span></div>
        <div className={`shop-layout ${styles.shop}`}>
          <div className="shop-column">{ecommerceLeft.map(([title, copy], index) => <article key={title} data-reveal><ShopFeature index={index}/><h3>{title}</h3><p>{copy}</p></article>)}</div>
          <video
            className={styles.wilde}
            data-preview-video
            src={`${wilde}.webm`}
            poster={`${wilde}-poster.webp`}
            aria-label="Recorrido por la tienda online de Wilde en un celular"
            width="581"
            height="1200"
            muted
            playsInline
            loop
            preload="none"
          />
          <div className="shop-column">{ecommerceRight.map(([title, copy], index) => <article key={title} data-reveal><ShopFeature index={index+4}/><h3>{title}</h3><p>{copy}</p></article>)}</div>
        </div>
        <div className="ecommerce-actions"><a className="cta-glow primary" href={WHATSAPP_URL}><span className="desktop-only">Quiero una tienda online</span><span className="mobile-only">Contactanos</span></a><a className="cta-glow secondary" href={WHATSAPP_URL}><span className="desktop-only">Quiero hablar con un experto</span><span className="mobile-only">Contacta un experto</span></a></div>
      </section>
    </LightGridFrame>
  );
}
