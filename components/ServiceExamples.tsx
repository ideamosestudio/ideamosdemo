import {WHATSAPP_NUMBER} from "../lib/whatsapp";
import {planPrices} from "../lib/plan-prices";
import s from "./service-examples.module.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const examples = {
  shop: [
    ["raisa-joyas", "raisa-joya-20261001", "Raisa Joyas", "Cómo mostrar el tamaño de una joya antes de comprarla."],
    ["el-pampa-hogar", "el-pampa-hogar-20261001", "El Pampa Hogar", "Cómo pasar de una foto del dormitorio a la categoría de colchones."],
  ],
  web: [
    ["almat", "almat", "ALMAT Cerramientos", "Cómo elegir una abertura a partir del ambiente que querés cerrar."],
    ["redmix", "redmix", "Redmix", "Qué datos necesita el proveedor para cotizar hormigón y bombeo."],
  ],
};

export default function ServiceExamples({kind}:{kind:keyof typeof examples}) {
  const shop = kind === "shop";
  const plan = planPrices[shop ? 2 : 1];
  return <section className={s.examples} id="ejemplos" aria-labelledby="examples-heading">
    <header className="service-heading">
      <p>CASOS DE ÉXITO</p>
      <h2 id="examples-heading">{shop ? "Tiendas online de nuestros clientes" : "Sitios web para empresas argentinas"}</h2>
      <h3>{shop ? "Proyectos reales que muestran cómo presentamos productos y facilitamos la compra online" : "Proyectos reales que muestran cómo presentar productos y facilitar pedidos de presupuesto"}</h3>
    </header>
    {examples[kind].map(([slug, image, name, text]) =>
      <a className={s.example} key={slug} href={base+"/casos-de-exito/"+slug+"/"}>
        <img src={base+"/portfolio/assets/thumbLarge-"+image+".webp"} srcSet={base+"/portfolio/assets/thumb-"+image+".webp 480w, "+base+"/portfolio/assets/thumbLarge-"+image+".webp 1100w"} sizes="(max-width:700px) 88vw, 42vw" width="1100" height="764" alt={"Portada de "+name} decoding="async" loading="lazy" />
        <h3>{name}</h3><p>{text}</p>
      </a>
    )}
    {shop && <>
      <div><details>
        <summary style={{cursor:"pointer",fontWeight:700,paddingBlock:14}}>Compará cómo se compra y cómo se administra</summary>
        <p><b>Catálogo con consulta.</b> El cliente elige una referencia y envía la cantidad. Ventas revisa disponibilidad y prepara la oferta.</p>
        <p><b>Tienda con cobro.</b> El cliente elige variante, entrega y medio de pago. Tu equipo confirma el pago y prepara el despacho.</p>
        <a className="site-cta site-cta-outline" href={base+"/desarrollo-tiendas-woocommerce/?demo=tienda"}>Probar el carrito y ver el pedido en administración</a>
      </details></div>
      <div>
        <a className="site-cta site-cta-outline" href={base+"/casos-de-exito/"}>Ver todos los casos de éxito</a>
      </div>
    </>}
    <div className={s.nextSteps}>
      <article>
        <h3>{shop ? "¿Vendés por talle o color?" : "¿Ya tenés una web?"}</h3>
        <p>{shop?"Revisá cómo controlar el stock de cada variante.":"Podemos conservar las páginas que te traen consultas."}</p>
        <a className="site-cta site-cta-outline" href={base+(shop?"/desarrollo-tiendas-woocommerce/#prueba":"/rediseno-web/")}>{shop?"Evaluar una tienda WooCommerce":"Ver opciones de rediseño"}</a>
      </article>
      <article>
        <h3>{plan.name} <span>desde {plan.price} ARS</span></h3>
        <p>{plan.detail}. {shop ? "Para cotizar, contanos cuántos productos y variantes tenés." : "Para cotizar, contanos qué servicios ofrecés y qué querés poder editar."}</p>
        <a className="site-cta site-cta-outline" href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Vi el plan "+plan.name+" y quisiera saber qué incluye y cuánto costaría mi proyecto.")}>Consultar por este plan</a>
      </article>
    </div>
  </section>;
}
