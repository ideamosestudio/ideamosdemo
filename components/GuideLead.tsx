export const guideTopics: Record<string,string> = {
  "cuanto-cuesta-woocommerce-argentina": "Costos de WooCommerce",
  "cuanto-invertir-google-ads": "Inversión en Google Ads",
  "woocommerce-vs-tiendanube": "Plataformas de venta",
  "como-aparecer-en-chatgpt": "Búsquedas con IA",
  "cuando-desarrollar-sistema-a-medida": "Software de gestión",
  "cuanto-cuesta-automatizar-con-ia": "Costos de automatización",
  "integrar-tokko-broker-con-tu-web": "Integraciones inmobiliarias",
  "como-conseguir-clientes-industriales": "Ventas industriales",
  "cuanto-cuesta-una-web-industrial-en-argentina": "Presupuesto web",
  "como-aparecer-en-chatgpt-proveedores-industriales": "Proveedores y búsquedas con IA",
  "catalogo-tecnico-web-o-pdf": "Catálogos técnicos",
  "digitalizar-ventas-industriales-b2b": "Pedidos entre empresas",
  "cotizar-corte-laser-bajo-plano": "Metalúrgicas",
  "ficha-de-obra-para-licitaciones": "Construcción",
  "catalogo-de-repuestos-por-serie": "Posventa de maquinaria",
  "portfolio-de-calculo-estructural": "Ingeniería estructural",
  "buscador-por-codigo-industrial": "Repuestos industriales",
  "cotizador-de-fletes-por-corredor": "Logística",
};
const leads:Record<string,[string,string,string]> = {
 "cuanto-cuesta-woocommerce-argentina":["Separá lo que pagás para abrir de lo que vas a pagar por vender. Pedí que te coticen la carga de variantes aparte del diseño.","Calcular el costo de la tienda","Cotizar mi tienda"],
 "cuanto-invertir-google-ads":["Partí del margen que te deja una venta. Si de cada diez consultas cerrás una, cada consulta debería costarte menos de una décima parte de ese margen.","Calcular cuánto pagar por clic","Revisar mi inversión"],
 "woocommerce-vs-tiendanube":["Compará el mismo mes de ventas en las dos plataformas. Incluí comisiones, aplicaciones y el tiempo de tu equipo. Después probá la operación más difícil de tu tienda.","Comparar costos","Evaluar WooCommerce"],
 "como-aparecer-en-chatgpt":["Buscá tu servicio sin nombrar tu marca. Revisá qué fuentes cita la respuesta y si tu sitio ofrece información que se pueda verificar sobre ese mismo tema.","Probar una búsqueda","Revisar mi presencia en buscadores"],
 "cuando-desarrollar-sistema-a-medida":["Si cada pedido necesita correcciones fuera del sistema, medí primero cuánto cuestan. Esa cifra te sirve para comparar una integración con un desarrollo propio.","Evaluar alternativas","Evaluar mi proceso"],
 "cuanto-cuesta-automatizar-con-ia":["Contá las horas que ahorrás después de revisar los resultados. Descontá licencias y consumo antes de calcular en cuántos meses recuperás la inversión.","Calcular el recupero","Evaluar mi automatización"],
 "integrar-tokko-broker-con-tu-web":["Antes de diseñar el buscador, elegí una propiedad de prueba. Cambiá el precio en Tokko y comprobá cómo se actualizan la ficha, el mapa y los enlaces compartidos.","Revisar la integración","Consultar por Tokko"],
 "como-conseguir-clientes-industriales":["Tomá un pedido que ya ganaste. Buscá el producto por la aplicación y la medida que pidió el comprador. ¿A qué página de tu web llegaría?","Seguir un pedido","Revisar mi web industrial"],
 "cuanto-cuesta-una-web-industrial-en-argentina":["Pedí dos valores separados. Uno por diseñar el catálogo y otro por preparar las fichas. La cantidad de referencias y el estado de los datos cambian esa segunda cifra.","Estimar la carga del catálogo","Cotizar mi web industrial"],
 "como-aparecer-en-chatgpt-proveedores-industriales":["Repetí la misma consulta técnica en distintas fechas. Registrá el modelo, las marcas y los enlaces citados para distinguir una mención aislada de una tendencia.","Preparar la prueba","Evaluar mi catálogo"],
 "catalogo-tecnico-web-o-pdf":["Usá la web para buscar y comparar modelos. Dejá el PDF para quien necesita llevar la ficha a planta. Ambos deberían mostrar la misma revisión.","Comparar formatos","Planear mi catálogo"],
 "digitalizar-ventas-industriales-b2b":["Empezá con una reposición frecuente. Si el cliente ya conoce el código, tiene que poder indicar la cantidad y pedir precio sin volver a describir el producto.","Probar una reposición","Organizar mis pedidos"],
 "cotizar-corte-laser-bajo-plano":["Junto al archivo, pedí material, espesor, cantidad y revisión del plano. Si la medida escrita contradice el dibujo, confirmala antes de cotizar.","Probar un pedido de corte","Cotizar mi web de taller"],
 "ficha-de-obra-para-licitaciones":["Elegí una obra comparable con la licitación. Indicá qué ejecutaste, en qué plazo y qué documentación puede revisar quien evalúa la propuesta.","Ver una ficha de obra","Presentar mis obras"],
 "catalogo-de-repuestos-por-serie":["Dos máquinas del mismo modelo pueden usar piezas distintas. Pedí la serie o una foto de la placa antes de confirmar el repuesto.","Identificar una pieza","Planear mi catálogo"],
 "portfolio-de-calculo-estructural":["Sobre una foto de la obra, señalá la estructura que calculó tu estudio. Sumá la restricción técnica y el entregable que recibió el cliente.","Explorar las capas","Presentar mi estudio"],
 "buscador-por-codigo-industrial":["Probá un código con guiones, sin espacios y con la referencia anterior. El comprador debería encontrar la misma ficha y reconocer la unidad de venta.","Probar el buscador","Organizar mi catálogo"],
 "cotizador-de-fletes-por-corredor":["Definí qué recorridos tienen tarifa y cuáles necesitan revisión. Probá un envío con poco peso y mucho volumen antes de publicar el cotizador.","Simular un envío","Evaluar mi cotizador"]
}
export default function GuideLead({id,url}:{id:string;url:string}){
 const item=leads[id]
 if(!item)return null
 return <aside className="guide-lead" aria-label="En pocas palabras">
 <p>{item[0]}</p><div><a className="site-cta" href="#practica">{item[1]}</a><a className="site-cta site-cta-outline site-cta-outline-light" href={url}>{item[2]}</a></div></aside>
}
