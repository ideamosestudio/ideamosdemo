export const technologies = [
  { name: "HTML5", file: "html5", color: "#ff7135" },
  { name: "CSS3", file: "css3", color: "#42baff" },
  { name: "JavaScript", file: "javascript", color: "#ffe36a" },
  { name: "React", file: "react", color: "#2bd9ff" },
  { name: "Next.js", file: "nextjs", color: "#e2e5ed" },
  { name: "Node.js", file: "nodejs", color: "#83d06e" },
  { name: "WordPress", file: "wordpress", color: "#5bb9e7" },
  { name: "WooCommerce", file: "woocommerce", color: "#c396f8" },
  { name: "Elementor", file: "elementor", color: "#ff538c" },
  { name: "Framer", file: "framer", color: "#e4e5ec" },
] as const;

type Coordinate = readonly [number, number];
type Trace = "chamfer" | "curve" | "step" | "wave" | "straight" | "spiral";

export type Variant = {
  title: string;
  description: string;
  layout: readonly Coordinate[];
  trace: Trace;
  theme: "dark" | "light";
  motion: number;
  colored?: boolean;
  quiet?: boolean;
  collapseOnExit?: boolean;
  mobileOrbit?: boolean;
};

export const variants: readonly Variant[] = [
  { title: "Circuito central", description: "La idea original. Diez pistas de cobre se encienden desde el isotipo y forman un circuito simétrico.", layout: [[.70,-.72],[.82,-.36],[.87,0],[.82,.36],[.70,.72]], trace: "chamfer", theme: "dark", motion: 0 },
  { title: "Matriz de expansión", description: "Dos grillas escalonadas se ensamblan en oleadas. Cada tecnología encuentra su propia vía de conexión.", layout: [[.81,-.67],[.48,-.38],[.81,0],[.48,.38],[.81,.67]], trace: "step", theme: "dark", motion: 1 },
  { title: "Campo orbital", description: "Los íconos se abren en dos arcos, con trayectorias curvas y una rotación espacial que respira.", layout: [[.47,-.75],[.73,-.48],[.88,0],[.73,.48],[.47,.75]], trace: "curve", theme: "dark", motion: 2 },
  { title: "Perspectiva isométrica", description: "Los módulos toman altura sobre una grilla inclinada, como componentes flotando sobre una placa.", layout: [[.75,-.72],[.57,-.37],[.77,0],[.61,.37],[.84,.68]], trace: "chamfer", theme: "dark", motion: 3 },
  { title: "Onda de activación", description: "Una onda sale del centro y recorre cada fila. Los pulsos vuelven en sentido contrario.", layout: [[.82,-.73],[.82,-.365],[.82,0],[.82,.365],[.82,.73]], trace: "wave", theme: "dark", motion: 4 },
  { title: "Espiral de energía", description: "Cada ícono emerge en una trayectoria helicoidal y se estabiliza en un abanico de conexiones fluidas.", layout: [[.49,-.76],[.78,-.43],[.88,0],[.74,.44],[.56,.76]], trace: "spiral", theme: "dark", motion: 5 },
  { title: "Campo magnético", description: "La energía toma el color de cada tecnología y los íconos se acercan al cursor con una fuerza suave.", layout: [[.82,-.65],[.49,-.44],[.84,0],[.49,.44],[.82,.65]], trace: "curve", theme: "dark", motion: 6, colored: true },
  { title: "Arquitectura modular", description: "Las conexiones se despliegan en tramos rectos, con giros de 90 grados y nodos de enlace.", layout: [[.64,-.72],[.84,-.36],[.64,0],[.84,.36],[.64,.72]], trace: "step", theme: "dark", motion: 7 },
  { title: "Circuito de luz", description: "Una alternativa sobre fondo claro, con líneas de cobre, profundidad y una entrada elástica.", layout: [[.69,-.72],[.81,-.36],[.85,0],[.81,.36],[.69,.72]], trace: "chamfer", theme: "light", motion: 8, colored: true },
  { title: "Núcleo cinemático", description: "Dos constelaciones de módulos parten del núcleo, se desplazan en profundidad y quedan conectadas por haces directos.", layout: [[.67,-.76],[.86,-.39],[.55,0],[.86,.39],[.67,.76]], trace: "straight", theme: "dark", motion: 9 },
];

export const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const smooth = (p: number) => p * p * (3 - 2 * p);
const easeOut = (p: number) => 1 - Math.pow(1 - p, 3);

export type Point = { x: number; y: number };
export type NodePose = Point & { scale: number; opacity: number; rx: number; ry: number; rz: number };

export function destination(variant: Variant, index: number, mobile: boolean): Coordinate {
  const row = index % 5;
  const side = index < 5 ? -1 : 1;
  if (mobile && variant.mobileOrbit) {
    // Mirror five evenly spaced positions on each side of the square stage.
    const angle = (row - 2) * Math.PI / 5;
    const radius = .75;
    return [side * radius * Math.cos(angle), radius * Math.sin(angle)];
  }
  const [x, y] = variant.layout[row];
  // Reflow the denser arrangements into five readable levels on narrow screens.
  return [side * (mobile ? .58 + (x - .47) * .35 : x), mobile ? (row - 2) * .37 : y];
}

export function nodePose(variant: Variant, index: number, progress: number, time: number, width: number, height: number, pointer: Point, reduced: boolean): NodePose {
  const row = index % 5;
  const side = index < 5 ? -1 : 1;
  const mobile = width < (variant.quiet ? 480 : 720);
  const [nx, ny] = destination(variant, index, mobile);
  const targetX = nx * width / 2, targetY = ny * height / 2;
  const phase = time * (variant.quiet ? .52 : .87) + index * 1.67;
  let delay = 0;
  switch (variant.motion) {
    case 1: delay = [0,.17,.06,.22,.12][row]; break;
    case 4: delay = row * .085; break;
    case 7: delay = Math.abs(row - 2) * .095 + (side > 0 ? .035 : 0); break;
    case 9: delay = (4 - row) * .05; break;
    default: delay = Math.abs(row - 2) * .04;
  }
  const p = reduced ? 1 : clamp((progress - delay) / (1 - delay));
  let q = easeOut(p);
  let x = targetX * q, y = targetY * q;
  let scale = .12 + .88 * q;
  let rz = 0, rx = 0, ry = 0;
  switch (variant.motion) {
    case 0:
      q = smooth(p); x = targetX * q; y = targetY * q; break;
    case 1:
      x = targetX * easeOut(clamp(p * 1.4));
      y = targetY * smooth(clamp((p - .23) / .77)); break;
    case 2: {
      const a = side * (1 - q) * 1.25;
      x = (targetX * Math.cos(a) - targetY * Math.sin(a)) * q;
      y = (targetX * Math.sin(a) + targetY * Math.cos(a)) * q;
      rz = a * 18;
      break;
    }
    case 3:
      x = targetX * q; y = targetY * q - Math.sin(p * Math.PI) * height * .15;
      rx = -17 * Math.sin(p * Math.PI) - 7;
      ry = side * -14; break;
    case 4:
      y += Math.sin(p * Math.PI * 2 - row * .53) * Math.sin(p * Math.PI) * height * .10;
      break;
    case 5: {
      const a = side * (1 - q) * 4.2;
      x = (targetX * Math.cos(a) - targetY * Math.sin(a)) * q;
      y = (targetX * Math.sin(a) + targetY * Math.cos(a)) * q;
      rz = a * 23; scale *= .88 + .12 * p; break;
    }
    case 6:
      x = targetX * q; y = targetY * smooth(p);
      scale *= 1 + .10 * Math.sin(p * Math.PI); break;
    case 7:
      y = targetY * easeOut(clamp(p * 1.65));
      x = targetX * smooth(clamp((p - .18) / .82)); break;
    case 8: {
      const back = 1 + 1.70158 * (p - 1) ** 3 + .70 * (p - 1) ** 2;
      x = targetX * (p === 0 ? 0 : clamp(back, 0, 1.055)); y = targetY * q;
      break;
    }
    case 9:
      scale *= .72 + .28 * smooth(p);
      x = targetX * q; y = targetY * q + Math.sin(p * Math.PI) * (row - 2) * 16;
      ry = side * (1 - q) * 70; break;
  }
  if (reduced) return { x: targetX, y: targetY, scale: 1, opacity: 1, rx: 0, ry: 0, rz: 0 };
  if (variant.quiet) {
    // The near and far nodes respond at different rates to give the flat
    // technology artwork spatial separation without distracting idle motion.
    const depth = 1 - Math.abs(row - 2) * .18;
    const drift = mobile ? 1.3 : 2.5;
    x += (Math.cos(phase * .83) * drift + pointer.x * (6 + depth * 9)) * q;
    y += (Math.sin(phase) * drift + pointer.y * (4 + depth * 7)) * q;
    rx += (Math.sin(phase * .63) * 2.5 - pointer.y * 6 * depth) * q;
    ry += (Math.cos(phase * .72) * 3.5 + pointer.x * 8 * depth) * q;
    rz += Math.sin(phase * .48) * 1.2 * q;
    return { x, y, scale, opacity: clamp(p * 4.5), rx, ry, rz };
  }
  const drift = mobile ? 2.6 : 5.5;
  x += Math.cos(phase * .83) * drift * q;
  y += Math.sin(phase) * drift * q;
  const dx = pointer.x * width / 2 - x, dy = pointer.y * height / 2 - y;
  const attraction = variant.motion === 6 ? .085 : .028;
  const field = Math.exp(-Math.hypot(dx, dy) / (mobile ? 95 : 220));
  x += (pointer.x * 10 + dx * field * attraction) * q;
  y += (pointer.y * 8 + dy * field * attraction) * q;
  rx += (Math.sin(phase * .63) * 5 - pointer.y * 10) * q;
  ry += (Math.cos(phase * .72) * 8 + pointer.x * 12) * q;
  rz += Math.sin(phase * .48) * 2.4 * q;
  if (variant.motion === 9) scale *= 1 + .09 * Math.sin(phase * .72);
  return { x, y, scale, opacity: clamp(p * 4.5), rx, ry, rz };
}
