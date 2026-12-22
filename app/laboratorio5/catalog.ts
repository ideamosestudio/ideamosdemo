import { asset, projects, type GalleryProject } from "../laboratorio4/gallery-data";

// Direct website captures. Device-framed and hand-held photographs are excluded.
const flatProjects: GalleryProject[] = [
  { name: "Águilas de Oro", detail: "Música y entretenimiento", file: "desk-001" },
  { name: "Garware Argentina", detail: "Industria automotriz", file: "desk-002" },
  { name: "Maqmax", detail: "Maquinaria", file: "desk-003" },
  { name: "Xtreme D10", detail: "Indumentaria deportiva", file: "desk-004" },
  { name: "Empire Funds", detail: "Servicios financieros", file: "desk-005" },
  { name: "ONER VFX", detail: "Estudio de efectos visuales", file: "desk-006" },
  { name: "Trébol Café", detail: "Tienda online de café", file: "desk-007" },
  { name: "ONER VFX", detail: "Trabajos destacados", file: "desk-008" },
  { name: "Equinox", detail: "Entrenamiento", file: "desk-009" },
  { name: "AirPods Pro", detail: "Presentación digital", file: "desk-010" },
  { name: "Raisa", detail: "Tienda de joyas", file: "desk-012" },
  { name: "Mirtatulaj", detail: "Moda y belleza", file: "desk-013" },
].map(project => ({ ...project, src: asset(`/media/laboratorio5/${project.file}.webp`), width: 1100, height: 831 }));

export const expandedCatalog = projects.flatMap((project, index) => [project, flatProjects[index]]);

export const expandedDescriptions: Record<string, string> = {
  ring: "Dos coronas concéntricas con pantallas a distintas alturas. La rotación trae cada proyecto al primer plano.",
  sphere: "Veinticuatro láminas distribuidas por una esfera de cuatro niveles. El diseño elegido se acerca a la cámara durante cada giro.",
  helix: "Varias vueltas de una hélice ascendente con más proyectos visibles a diferentes profundidades.",
  coverflow: "Una pantalla protagonista acompañada por una larga sucesión de láminas en perspectiva.",
  cube: "Seis caras, cuatro proyectos por cara. El cubo rota para revelar cada composición y destaca la pantalla seleccionada.",
  museum: "Una sala de exposición ampliada con ocho proyectos por pared y un recorrido de cámara por los tres frentes.",
  fan: "Un abanico mucho más poblado de veinticuatro láminas superpuestas, con el proyecto elegido al frente.",
  tunnel: "Una galería en profundidad que se extiende por el corredor y acerca cada pantalla a su turno.",
  terraces: "Una superficie escalonada de seis columnas y cuatro niveles. La pieza seleccionada se eleva sobre el conjunto.",
  orbits: "Dos órbitas densas alrededor de un proyecto protagonista que intercambia su posición con las demás pantallas.",
  original: "El 3D Marquee diagonal con seis columnas, más variedad y desplazamiento continuo de las capturas.",
  immersive: "Un muro de proyectos mucho más poblado que recorre el encuadre de forma continua.",
  crossed: "Dos planos inclinados independientes con doce capturas cada uno y recorridos opuestos.",
  focus: "Una pantalla protagonista enmarcada por un campo amplio de proyectos en movimiento.",
  folded: "Seis carriles curvados en perspectiva, con desplazamientos alternados y una mayor variedad de imágenes.",
  "brand-ring": "Dos coronas de proyectos rodean el isotipo naranja, con iluminación que recorre sus superficies.",
  "brand-dual": "Dos anillos cruzados de doce pantallas cada uno y un símbolo de metal naranja iluminado desde distintos ángulos.",
  "brand-vortex": "Una espiral de veinticuatro capturas a distintas distancias que gira alrededor del símbolo lacado.",
  "brand-studio": "Dos niveles de proyectos envuelven la escultura naranja, cuya iluminación y reflejos cambian durante el recorrido.",
  "open-crown": "Dos coronas de pantallas giran alrededor de una apertura central libre.",
};
