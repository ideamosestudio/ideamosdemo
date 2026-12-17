import { projects } from "./industrial-cases";
import { solutions } from "./solutions";
const extra = [
  [
    "raisa-joya-20261001",
    "raisa-joyas",
    "Joyería · Tienda online",
    "¿Qué tamaño tiene esa joya puesta?",
    "En una foto de producto se ve el acabado del metal. Falta una referencia para imaginar la escala de la pieza.",
    "Abrimos con un retrato donde se ve la joya en uso y acercamos el acceso a la colección. El fondo oscuro separa el brillo del metal del resto de la escena.",
  ],
  [
    "dra-vanesa-klimaszewski",
    "vanesa-klimaszewski",
    "Salud · Medicina familiar",
    "¿Es la médica indicada para mi consulta?",
    "Un paciente puede conocer el nombre de una doctora sin saber si atiende su motivo de consulta o cómo pedir un turno.",
    "Junto al retrato presentamos medicina familiar y diabetología. La persona puede conocer la trayectoria o pasar directamente a coordinar una consulta.",
  ],
  [
    "bogan",
    "bogan",
    "Interiorismo · Cocinas",
    "¿Cómo se vería en mi cocina?",
    "Elegir una cocina implica imaginar el conjunto antes de decidir un frente, una mesada o un herraje.",
    "La primera imagen muestra la cocina instalada de pared a pared. Después de recorrer los ambientes, el visitante puede explicar qué necesita para su espacio.",
  ],
  [
    "exelsia-sistema",
    "exelsia",
    "Sistema · Comercio exterior",
    "¿Dónde está la documentación de mi operación?",
    "Cada operación de comercio exterior involucra documentos que pertenecen a un cliente. El punto de partida es saber quién está consultando.",
    "Separamos el acceso público del espacio de trabajo. El ingreso por cuenta da paso a la consulta de clientes, operaciones y documentación. Las capturas muestran solo el acceso público.",
  ],
];
export const studies = [
  ...projects.map((p) => ({ ...p, slug: p.image, service: "diseno-web-industrial" })),
  ...extra.map(([image, slug, category, question, problem, decision]) => {
    const service = solutions.find((d) => d.cases.some((v) => v[0] === image))!;
    const [, name, copy, url] = service.cases.find((v) => v[0] === image)!;
    return {
      image,
      slug,
      category,
      question,
      problem,
      decision,
      name,
      copy,
      url,
      service: service.slug,
      guide: -1,
    };
  }),
];
export const styling: Record<string, string[]> = {
  "krk-latinoamericana": [
    "#061424",
    "#cd883d",
    "El título en dos registros separa la idea inicial de la puesta en marcha.",
    "Componentes",
    "Ingeniería",
    "Consulta",
  ],
  almat: [
    "#352820",
    "#d6ae8b",
    "Las letras finas dejan pasar la luz del ambiente. Los botones anticipan dos caminos posibles.",
    "Ambiente",
    "Sistema",
    "Presupuesto",
  ],
  redmix: [
    "#292929",
    "#e4432d",
    "Las mayúsculas condensadas hacen legibles los servicios sobre el movimiento de la obra.",
    "Hormigón",
    "Bombeo",
    "Cotización",
  ],
  cylsa: [
    "#121213",
    "#ae2022",
    "El peso de la tipografía acompaña el volumen de la cubierta. El rojo marca la acción.",
    "Uso",
    "Cubierta",
    "Disponibilidad",
  ],
  "mr-ingenieria-estructural": [
    "#0d2438",
    "#eeb253",
    "La itálica sobre la obra terminada contrasta con el dibujo técnico de fondo.",
    "Obra",
    "Estructura",
    "Memoria de cálculo",
  ],
  "raisa-joyas": [
    "#18120f",
    "#dbb089",
    "El contraste entre trazos finos y gruesos del título retoma el detalle de las piezas.",
    "Colección",
    "Pieza",
    "Compra",
  ],
  "vanesa-klimaszewski": [
    "#144e40",
    "#b8df61",
    "El verde oscuro sostiene la lectura sobre blanco. La palabra en cursiva le da calidez al saludo.",
    "Especialidad",
    "Trayectoria",
    "Turno",
  ],
  bogan: [
    "#392c22",
    "#cfb491",
    "La frase corta en blanco mantiene a la vista el material y la iluminación del mueble.",
    "Ambiente",
    "Proyecto",
    "Consulta",
  ],
  exelsia: [
    "#10172a",
    "#f43f3e",
    "El formulario ocupa su propio plano. El botón de ingreso concentra el color.",
    "Acceso",
    "Operación",
    "Documentos",
  ],
};
