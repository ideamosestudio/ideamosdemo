import type projects from "./projects.json";
export type Project = keyof typeof projects;
export const offers = {
  web: [
    "Web para mi empresa",
    "¿Qué querés presentar?",
    ["Un servicio o campaña", "Mi empresa en hasta cuatro páginas", "Un catálogo o un sitio más amplio"],
    [
      "Una página con la oferta, ejemplos y un contacto directo.",
      "Portada, servicios, trabajos y contacto.",
      "Definimos las categorías, el contenido de las fichas y cómo llegan los pedidos.",
    ],
  ],
  store: [
    "Tienda online",
    "¿Cuántas categorías de productos tenés?",
    ["Hasta 10 categorías", "De 11 a 40 categorías", "Más de 40 o por definir"],
    ["Organizamos las categorías y definimos cómo mostrar productos, cobrar y entregar los pedidos."],
  ],
  renew: [
    "Rediseño web",
    "¿Qué necesitás cambiar?",
    ["Diseño y navegación", "Plataforma y contenidos"],
    [
      "Revisamos la navegación en celular y las páginas donde se hacen las consultas.",
      "Inventariamos las direcciones actuales para planificar la migración y las redirecciones.",
    ],
  ],
  seo: [
    "Posicionamiento en Google",
    "¿A quién querés llegar?",
    ["Clientes de mi zona", "Compradores de todo el país"],
    [
      "Revisamos la ficha de Google y las páginas de servicios por zona.",
      "Comparamos las búsquedas de tus clientes con las páginas que ya tenés.",
    ],
  ],
  ads: [
    "Google Ads",
    "¿Qué buscás con la campaña?",
    ["Recibir consultas", "Vender en mi tienda"],
    [
      "Definimos búsquedas, zona y cómo registrar las consultas. La pauta se paga aparte.",
      "Revisamos el catálogo y la medición de compras. La pauta se paga aparte.",
    ],
  ],
  system: [
    "Sistema a medida",
    "¿Quién lo va a usar?",
    ["Mi equipo", "Clientes o distribuidores"],
    [
      "Delimitamos el circuito de trabajo, los permisos y los reportes.",
      "Definimos el acceso de cada cliente, los datos que puede ver y las acciones disponibles.",
    ],
  ],
  ai: [
    "Automatización con IA",
    "¿Qué tarea querés agilizar?",
    ["Clasificar consultas", "Procesar documentos"],
    [
      "Probamos la clasificación con mensajes anonimizados y definimos cuándo interviene una persona.",
      "Contrastamos los campos extraídos con documentos de muestra y definimos la revisión humana.",
    ],
  ],
  catalog: [
    "Web con buscador o catálogo",
    "¿Qué necesitás publicar?",
    ["Productos técnicos", "Propiedades", "Obras y servicios"],
    [
      "Definimos filtros, fichas técnicas y una consulta que incluya el código del producto.",
      "Acordamos filtros, fichas y cómo llega la referencia al asesor.",
      "Definimos las especialidades, qué mostrar de cada obra y qué pedir para cotizar.",
    ],
  ],
} as const;
export type Kind = keyof typeof offers;
type Pair = [Kind, Project, Project];
const sets: Record<string, Pair> = {
  pymes: ["web", "supercoffee", "gama-seguridad"],
  inmobiliarias: ["catalog", "ideamos-inmobiliarias-app", "aurea-propiedades"],
  salud: ["web", "dra-vanesa-klimaszewski", "psicoterapia-pyp"],
  woocommerce: ["store", "raisa-joya", "el-pampa-hogar"],
  ads: ["ads", "calltruck-web", "gama-seguridad"],
  seo: ["seo", "stroma", "aquapuel"],
  sistemas: ["system", "glix", "ivess-reggieri-pedidos-demo"],
  ia: ["ai", "presupuestos-app", "exelsia-sistema"],
  industrial: ["catalog", "vatten", "hvac-prof-demo"],
  metalurgicas: ["catalog", "3dfact", "hvac-prof-demo"],
  constructoras: ["catalog", "almat", "mr-ingenieria-estructural"],
  "fabricantes-de-maquinaria": ["catalog", "vatten", "hvac-prof-demo"],
  "empresas-de-ingenieria": ["catalog", "sabater-ingenieria-demo", "krk-latinoamericana"],
  "proveedores-industriales": ["catalog", "krk-latinoamericana", "vatten"],
  logistica: ["catalog", "exelsia-sistema", "glix"],
  rediseno: ["renew", "redmix", "bogan"],
  herramientas: ["web", "29bis-cotizador", "glix"],
  "krk-latinoamericana": ["catalog", "vatten", "sabater-ingenieria-demo"],
  almat: ["catalog", "bogan", "sphere-design"],
  redmix: ["catalog", "almat", "calltruck-web"],
  cylsa: ["catalog", "mayorista-2020", "krk-latinoamericana"],
  "mr-ingenieria-estructural": ["catalog", "sabater-ingenieria-demo", "sphere-design"],
  "raisa-joyas": ["store", "mirtatulaj", "el-pampa-hogar"],
  "vanesa-klimaszewski": ["web", "psicoterapia-pyp", "dra-vanesa-klimaszewski"],
  bogan: ["web", "almat", "sphere-design"],
  exelsia: ["system", "glix", "ivess-reggieri-pedidos-demo"],
  "el-pampa-hogar": ["store", "editorial-argenta", "raisa-joya"],
  "integrar-tokko-broker-con-tu-web": ["catalog", "ideamos-inmobiliarias-app", "aurea-propiedades"],
  "cuanto-invertir-google-ads": ["ads", "ideamos-google-ads-brief", "app-form-ecommerce-ideamos"],
  "woocommerce-vs-tiendanube": ["store", "el-pampa-hogar", "raisa-joya"],
  "cuanto-cuesta-woocommerce-argentina": ["store", "29bis", "editorial-argenta"],
  "como-aparecer-en-chatgpt": ["seo", "byte-conectividad", "stroma"],
  "digitalizar-ventas-industriales-b2b": ["system", "29bis-cotizador", "ivess-reggieri-pedidos-demo"],
  "cuanto-cuesta-una-web-industrial-en-argentina": ["catalog", "3dfact", "vatten"],
};
export const guides: Record<string, string> = {
  "cuando-desarrollar-sistema-a-medida": "sistemas",
  "cuanto-cuesta-automatizar-con-ia": "ia",
  "como-conseguir-clientes-industriales": "industrial",
  "como-aparecer-en-chatgpt-proveedores-industriales": "proveedores-industriales",
  "catalogo-tecnico-web-o-pdf": "industrial",
  "cotizar-corte-laser-bajo-plano": "metalurgicas",
  "ficha-de-obra-para-licitaciones": "constructoras",
  "catalogo-de-repuestos-por-serie": "fabricantes-de-maquinaria",
  "portfolio-de-calculo-estructural": "empresas-de-ingenieria",
  "buscador-por-codigo-industrial": "proveedores-industriales",
  "cotizador-de-fletes-por-corredor": "logistica",
};
export function selection(topic: string) {
  return sets[guides[topic] ?? topic];
}
export const examples: Record<Kind, Project> = {
  web: "oner-vfx",
  store: "raisa-joya",
  renew: "redmix",
  seo: "aquapuel",
  ads: "ideamos-google-ads-brief",
  ai: "ivess-reggieri-pedidos-demo",
  system: "exelsia-sistema",
  catalog: "vatten",
};
