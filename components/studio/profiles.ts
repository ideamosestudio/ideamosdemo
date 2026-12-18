import type { Project } from "./catalog";
type Profile = {
  title: string;
  example: Project;
  scope: string;
  fields: string[][];
};
function profile(
  title: string,
  example: Project,
  scope: string,
  ...rows: string[]
): Profile {
  return { title, example, scope, fields: rows.map((row) => row.split("|")) };
}
// Standalone briefs on project pages. Keep the main service menu unchanged.
export const projectBriefs:Partial<Record<string, Profile>> = {
  almat:profile("Web para productos a medida","almat",
    "Mostrá trabajos instalados y pedí las medidas junto con la consulta.",
    "Producto|Aberturas|Muebles|Revestimientos|Otros productos",
    "Pedido|Medidas y cantidad|Fotos del espacio|Visita para medir"),
  redmix:profile("Web para materiales de obra","redmix",
    "Presentá cada material con su zona de entrega y una forma de pedir precio.",
    "Suministro|Solo materiales|Materiales y entrega|Materiales y servicio en obra",
    "Cobertura|Una ciudad|Varias localidades|Varias provincias"),
};
const deadline =
  "Plazo deseado|A definir|En un mes|En dos o tres meses|Este semestre";
const profiles: Record<string, Profile> = {
  inmobiliarias: profile(
    "Sitio inmobiliario",
    "ideamos-inmobiliarias-app",
    "Buscador, mapa y fichas con referencia en la consulta. Validamos la disponibilidad y los permisos del CRM antes de cotizar la sincronización.",
    "Cartera|Hasta 50 propiedades|51 a 300|Más de 300",
    "Sucursales|Una|Varias",
    "Gestión|Carga manual|Tokko Broker|Otro CRM",
    "Actualización|Manual|Sincronización con CRM",
    "Tasaciones|Recibir solicitudes|Solo publicar propiedades",
  ),
  salud: profile(
    "Web para atención médica",
    "dra-vanesa-klimaszewski",
    "Definimos las fichas profesionales y cómo se confirma cada turno. La consulta inicial no pide información clínica.",
    "Atención|Consultorio|Equipo de profesionales|Clínica con varias sedes",
    "Turnos|WhatsApp|Agenda externa|Agenda integrada",
  ),
  industrial: profile(
    "Web industrial",
    "krk-latinoamericana",
    "Organizamos el catálogo por aplicación y definimos los datos técnicos que necesita ventas para cotizar.",
    "Oferta|Componentes|Equipos|Proyectos de planta",
    "Material disponible|Fichas PDF|Planilla de productos|A preparar",
  ),
  metalurgicas: profile(
    "Web para taller metalúrgico",
    "almat",
    "Presentamos materiales, tolerancias y capacidad de producción. Definimos cómo recibir los planos y quién puede acceder a ellos.",
    "Proceso|Corte y plegado|Mecanizado|Soldadura|Varios procesos",
    "Pedidos|Piezas bajo plano|Series|Ambos",
  ),
  constructoras: profile(
    "Web para constructora",
    "redmix",
    "Organizamos las obras por escala y especialidad, con antecedentes para compartir y un canal para recibir pliegos.",
    "Obras|Residenciales|Industriales|Infraestructura",
    "Prioridad|Captar consultas|Preparar licitaciones|Ambas",
  ),
  "fabricantes-de-maquinaria": profile(
    "Catálogo de maquinaria",
    "krk-latinoamericana",
    "Separamos venta de equipos y posventa. Acordamos cómo validar compatibilidad por modelo y serie.",
    "Líneas|Una familia de equipos|Varias familias",
    "Posventa|Repuestos por serie|Manuales|Asistencia técnica",
  ),
  "empresas-de-ingenieria": profile(
    "Web para estudio de ingeniería",
    "mr-ingenieria-estructural",
    "Diferenciamos autoría, alcance y entregables en cada proyecto. Revisamos permisos de publicación antes de mostrar planos.",
    "Especialidad|Estructuras|Instalaciones|Procesos|Multidisciplinaria",
    "Antecedentes|Públicos|Con información reservada",
  ),
  "proveedores-industriales": profile(
    "Catálogo para distribuidores",
    "cylsa",
    "Diseñamos la búsqueda por código y el pedido de varias referencias con cantidades y unidades de venta.",
    "Referencias|Hasta 500|501 a 5000|Más de 5000",
    "Venta|Cotización|Precios por cliente|Reposición frecuente",
  ),
  logistica: profile(
    "Web para transporte y logística",
    "calltruck-web",
    "Mostramos cobertura y armamos un pedido de tarifa con origen, destino, peso, volumen y fecha. Definimos qué excepciones revisa tráfico.",
    "Servicio|Carga consolidada|Camión completo|Última milla|Depósito y distribución",
    "Cobertura|Regional|Nacional|Internacional",
    "Tarifa|Revisión comercial|Cálculo por corredor",
  ),
  pymes: profile(
    "Web para mi pyme",
    "supercoffee",
    "",
    "Actividad|Servicios|Comercio|Fabricación",
    "Hoy tengo|Redes sociales|Una web|Material en PDF|Estoy empezando",
  ),
  woocommerce: profile(
    "Tienda WooCommerce",
    "raisa-joya",
    "",
    "Inicio|Tienda nueva|Migración de tienda",
    "Entrega|Envíos|Retiro|Ambos",
  ),
  rediseno: profile(
    "Rediseño web",
    "redmix",
    "",
    "Prioridad|Conservar posicionamiento|Recibir más consultas|Actualizar la marca",
    "Plataforma actual|WordPress|Otra|No lo sé",
  ),
  ads: profile(
    "Google Ads",
    "ideamos-google-ads-brief",
    "",
    "Campañas|Primera campaña|Cuenta activa|Cuenta pausada",
    "Medición actual|Sin configurar|Consultas|Ventas confirmadas",
  ),
  seo: profile(
    "Posicionamiento orgánico",
    "byte-conectividad",
    "",
    "Necesidad|Auditoría puntual|Trabajo mensual|Migración",
    "Sitio|Servicios|Catálogo|Tienda online",
  ),
  sistemas: profile(
    "Sistema a medida",
    "exelsia-sistema",
    "",
    "Punto de partida|Planillas|Sistema existente|Proceso manual",
    "Usuarios|Hasta 10|11 a 50|Más de 50",
  ),
  ia: profile(
    "Automatización con IA",
    "presupuestos-app",
    "",
    "Volumen por mes|Hasta 100 tareas|101 a 1000|Más de 1000",
    "Control|Revisar cada resultado|Revisar excepciones",
  ),
};
const routes: Record<string, string> = {
  "krk-latinoamericana": "industrial",
  almat: "metalurgicas",
  redmix: "constructoras",
  cylsa: "proveedores-industriales",
  "mr-ingenieria-estructural": "empresas-de-ingenieria",
  "raisa-joyas": "woocommerce",
  "vanesa-klimaszewski": "salud",
  bogan: "pymes",
  exelsia: "sistemas",
  "el-pampa-hogar": "woocommerce",
  "integrar-tokko-broker-con-tu-web": "inmobiliarias",
  "cuanto-invertir-google-ads": "ads",
  "woocommerce-vs-tiendanube": "woocommerce",
  "cuanto-cuesta-woocommerce-argentina": "woocommerce",
  "como-aparecer-en-chatgpt": "seo",
  "digitalizar-ventas-industriales-b2b": "sistemas",
  "cuanto-cuesta-una-web-industrial-en-argentina": "industrial",
};
export const timing = deadline.split("|");
export function getProfile(id: string) {
  const p = profiles[routes[id] ?? id];
  if (!p) return null;
  const example: Record<string, Project> = {
    "el-pampa-hogar": "el-pampa-hogar",
    bogan: "bogan",
    "integrar-tokko-broker-con-tu-web": "aurea-propiedades",
  };
  return { ...p, example: example[id] ?? p.example };
}

export function profileKey(id: string) {
  return routes[id] ?? (profiles[id] ? id : "pymes");
}

export const serviceGroups = {
  "Sitios y tiendas": [
    "pymes",
    "rediseno",
    "woocommerce",
    "inmobiliarias",
    "salud",
  ],
  "Industria y logística": [
    "industrial",
    "fabricantes-de-maquinaria",
    "proveedores-industriales",
    "metalurgicas",
    "constructoras",
    "empresas-de-ingenieria",
    "logistica",
  ],
  "Marketing y tecnología": ["seo", "ads", "sistemas", "ia"],
};

export const prompts: Record<string, string> = {
  Producto:"¿Qué fabricás a medida?",
  Pedido:"¿Qué necesitás para cotizar?",
  Suministro:"¿Qué ofrecés para la obra?",
  Cartera: "¿Cuántas propiedades publicás?",
  Sucursales: "¿Cuántas oficinas atienden las consultas?",
  Gestión: "¿Dónde administrás las propiedades?",
  Actualización: "¿Cómo querés actualizar la web?",
  Tasaciones: "¿Querés recibir pedidos de tasación?",
  Atención: "¿Cómo está organizado el equipo?",
  Turnos: "¿Cómo querés dar los turnos?",
  Oferta: "¿Qué vendés?",
  "Material disponible": "¿Qué material tenés para empezar?",
  Proceso: "¿Qué trabajo hace tu taller?",
  Pedidos: "¿Qué tipo de pedidos recibís?",
  Obras: "¿Qué tipo de obras hacés?",
  Prioridad: "¿Qué te interesa resolver primero?",
  Líneas: "¿Cuántas líneas de máquinas fabricás?",
  Posventa: "¿Qué necesitan tus clientes después de comprar?",
  Especialidad: "¿En qué se especializa tu estudio?",
  Antecedentes: "¿Qué tipo de proyectos vas a mostrar?",
  Referencias: "¿Cuántos productos tiene tu catálogo?",
  Venta: "¿Cómo compran tus clientes?",
  Servicio: "¿Qué servicio de logística ofrecés?",
  Cobertura: "¿Qué cobertura tenés?",
  Tarifa: "¿Cómo querés cotizar los envíos?",
  Actividad: "¿A qué se dedica tu empresa?",
  "Hoy tengo": "¿Con qué contás hoy?",
  Inicio: "¿Arrancás de cero o ya vendés online?",
  Entrega: "¿Cómo entregás los pedidos?",
  "Plataforma actual": "¿En qué está hecha tu web?",
  Campañas: "¿Ya hiciste campañas en Google?",
  "Medición actual": "¿Qué medís hoy?",
  Necesidad: "¿Qué tipo de ayuda buscás?",
  Sitio: "¿Qué tipo de sitio tenés?",
  "Punto de partida": "¿Cómo trabajás hoy?",
  Usuarios: "¿Cuántas personas lo van a usar?",
  "Volumen por mes": "¿Cuántas tareas hay por mes?",
  Control: "¿Qué querés revisar personalmente?",
  "Plazo deseado": "¿Cuándo te gustaría empezar a usarlo?",
};
