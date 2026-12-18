import {planPrices} from "../../lib/plan-prices";

export const plans=([
  {
    art:"cursor", goal:"Promocionar un servicio", scope:"Una sola página",
    pitch:"Mostrá tu oferta en una sola página para que quienes llegan desde un anuncio puedan pedirte precio ahí mismo.",
    features:["Una página con diseño basado en una plantilla premium","Hasta 5 imágenes"]
  },
  {
    art:"capas", goal:"Presentar mi empresa", scope:"Hasta 4 páginas",
    pitch:"Mostrá tus servicios y trabajos en páginas propias para que te consulten por lo que realmente necesitan.",
    features:["Hasta 4 páginas con diseño a medida","Hasta 20 imágenes"]
  },
  {
    art:"bolsa", goal:"Empezar a vender online", scope:"Hasta 10 categorías",
    pitch:"Tu tienda profesional en WooCommerce permite elegir productos, calcular el envío y pagar desde el celular.",
    features:["Hasta 10 categorías con diseño a medida","Carrito y múltiples medios de pago","Administrá tu tienda y cargá productos sin límite"]
  },
  {
    art:"carrito", goal:"Organizar un catálogo amplio", scope:"Hasta 40 categorías",
    pitch:"Organizamos tu catálogo en WooCommerce para que tus clientes encuentren lo que buscan y compren sin pedirte una lista de precios.",
    features:["Hasta 40 categorías con diseño a medida","Carrito y múltiples medios de pago","Administrá tu tienda y cargá productos sin límite"]
  }
] as const).map((item,i)=>({...item,...planPrices[i]}));

export const shared=["Diseño adaptable a celulares y computadoras","Formulario de contacto y WhatsApp","Enlaces a redes sociales y Google Maps","Animaciones de textos e imágenes y optimización de velocidad"];
