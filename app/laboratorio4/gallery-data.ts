export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;

export type GalleryProject = { name: string; detail: string; file: string; src: string; width: number; height: number };

export const projects: GalleryProject[] = [
  { name: "Posada del Ciprés", detail: "Paisaje", file: "001" },
  { name: "ONER VFX", detail: "Estudio de efectos visuales", file: "002" },
  { name: "KRK Latinoamericana", detail: "Ingeniería industrial", file: "003" },
  { name: "ALMAT", detail: "Aberturas y cerramientos", file: "004" },
  { name: "Sphere Design", detail: "Visualización arquitectónica", file: "005" },
  { name: "Grosz Training Group", detail: "Entrenamiento", file: "006" },
  { name: "HVAC PROF", detail: "Instalaciones", file: "007" },
  { name: "CYL Neumáticos", detail: "Industria automotriz", file: "008" },
  { name: "Posada del Ciprés", detail: "La posada", file: "009" },
  { name: "Aquapuel", detail: "Agua de mesa", file: "010" },
  { name: "Ideamos Inmobiliarias", detail: "Sitio de propiedades", file: "011" },
  { name: "Ideamos Inmobiliarias", detail: "Plataforma de gestión", file: "012" },
].map(project => ({ ...project, src: asset(`/media/laboratorio4/${project.file}.webp`), width: 1200, height: 833 }));

export const variants = [
  { id: "ring", title: "Carrusel circular", description: "Doce pantallas sobre una pista de 360 grados. Cada proyecto gira hacia el primer plano y deja ver el círculo completo.", light: false },
  { id: "sphere", title: "Esfera de proyectos", description: "Una constelación de pantallas tangentes a una esfera. Gira también sobre el eje vertical para descubrir cada cara.", light: false },
  { id: "helix", title: "Espiral ascendente", description: "Una hélice alrededor de un eje central. Las pantallas suben y bajan mientras avanzás por los proyectos.", light: false },
  { id: "coverflow", title: "Desfile tridimensional", description: "Una gran pantalla frontal y dos alas inclinadas. El proyecto elegido avanza mientras el resto retrocede en profundidad.", light: true },
  { id: "cube", title: "Cubo de exposiciones", description: "Un volumen sólido con dos diseños en cada una de sus seis caras. Cada giro revela una nueva cara del cubo.", light: false },
  { id: "museum", title: "Galería arquitectónica", description: "Tres paredes de una sala virtual. La cámara recorre el espacio para acercarse al proyecto elegido.", light: true },
  { id: "fan", title: "Abanico escultórico", description: "Láminas superpuestas en arco, como piezas de una escultura. La seleccionada se separa del grupo y toma el frente.", light: true },
  { id: "tunnel", title: "Túnel cinematográfico", description: "Un corredor de pantallas en perspectiva. Los proyectos se acercan desde el fondo hasta alcanzar el punto de lectura.", light: false },
  { id: "terraces", title: "Estudio isométrico", description: "Doce pantallas sobre una superficie escalonada. La cámara contempla el conjunto mientras la pieza elegida se eleva.", light: true },
  { id: "orbits", title: "Órbitas cruzadas", description: "Dos anillos espaciales rodean un proyecto central. Los diseños intercambian su posición entre las órbitas y el centro.", light: false },
] as const;

export const marqueeVariants = [
  { id: "original", title: "3D Marquee diagonal", description: "La inclinación de 55 grados y las cuatro columnas contrarias del efecto de referencia, con tus diseños y líneas de grilla muy sutiles.", light: true },
  { id: "immersive", title: "Marquee inmersivo", description: "Una superficie oscura de pantallas que atraviesa todo el encuadre, con mayor contraste, profundidad y movimiento continuo en sentidos alternados.", light: false },
  { id: "crossed", title: "Marquee suspendido", description: "Dos superficies inclinadas en sentidos opuestos. El plano lejano enmarca el cercano y el desfile se percibe en distintas profundidades.", light: false },
  { id: "focus", title: "Marquee con foco", description: "Un proyecto se presenta en una pantalla frontal mientras los demás recorridos diagonales se desplazan alrededor, como un escaparate de estudio.", light: true },
  { id: "folded", title: "Marquee envolvente", description: "Las columnas se pliegan alrededor del visitante formando una superficie curva en perspectiva, con carriles que avanzan en sentidos alternados.", light: false },
] as const;

export const brandVariants = [
  { id: "brand-ring", title: "Identidad en órbita", description: "El isotipo naranja suspendido en el centro, con una corona de proyectos que gira a su alrededor y luces de estudio que recorren el volumen.", light: false },
  { id: "brand-dual", title: "Doble órbita", description: "Dos anillos inclinados en sentidos opuestos enmarcan el símbolo de metal naranja. La luz se mueve y descubre el relieve.", light: false },
  { id: "brand-vortex", title: "Vórtice luminoso", description: "Una espiral de proyectos con diferentes tamaños y distancias rodea el isotipo lacado. La iluminación cambia suavemente durante la rotación.", light: false },
  { id: "brand-studio", title: "Escultura de luz", description: "El símbolo se presenta como una pieza de estudio iluminada, con las pantallas detrás y alrededor en un carrusel de profundidad.", light: false },
  { id: "open-crown", title: "Corona de proyectos", description: "Los doce mockups giran en una corona de pantallas de distintas profundidades, dejando libre la apertura central.", light: false },
] as const;

export const interactiveVariants = [...variants, ...brandVariants];
export type SceneId = (typeof interactiveVariants)[number]["id"];

export const wrap = (number: number, count: number) => ((number % count) + count) % count;
export const distance = (number: number, count = projects.length) => wrap(number + count / 2, count) - count / 2;
