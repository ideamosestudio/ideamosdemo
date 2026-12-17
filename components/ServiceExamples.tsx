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
    <div>
      <h2 id="examples-heading">{shop ? "Tiendas online de nuestros clientes" : "Sitios web para empresas argentinas"}</h2>
      <a href={base+"/casos-de-exito/"}>Ver todos los casos de éxito</a>
    </div>
    {examples[kind].map(([slug, image, name, text]) =>
      <a className={s.example} key={slug} href={base+"/casos-de-exito/"+slug+"/"}>
        <img src={base+"/portfolio/assets/thumbLarge-"+image+".webp"} width="1100" height="764" alt={"Portada de "+name} decoding="async" loading="lazy" />
        <h3>{name}</h3><p>{text}</p>
      </a>
    )}
    <div>
      <p>{shop?"Si vendés por talle y color, revisá cómo controlar el stock de cada variante.":"Si ya tenés una web, podemos conservar las páginas que te traen consultas."}</p>
      <a href={base+(shop?"/desarrollo-tiendas-woocommerce/#prueba":"/rediseno-web/")}>{shop?"Evaluar una tienda WooCommerce":"Ver opciones de rediseño"}</a>
    </div>
    <div>
      <p><strong>{plan.name} <span>desde {plan.price} ARS</span></strong><br/>{plan.detail}. {shop ? "Para cotizar, contanos cuántos productos y variantes tenés." : "Para cotizar, contanos qué servicios ofrecés y qué querés poder editar."}</p>
      <a href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Vi el plan "+plan.name+" y quisiera saber qué incluye y cuánto costaría mi proyecto.")}>Consultar por este plan</a>
    </div>
  </section>;
}
