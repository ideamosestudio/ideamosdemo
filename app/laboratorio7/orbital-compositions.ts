import { variants, type Variant } from "../laboratorio6/scenes";

const balancedLayout = [[.49,-.70],[.71,-.40],[.81,0],[.71,.40],[.49,.70]] as const;

export const compositions = [
  { name: "Equilibrio", ratio: "42 / 58", detail: "Una composición cercana a la sección actual, con el campo orbital integrado en el mismo gris.", layout: balancedLayout },
  { name: "Campo amplio", ratio: "35 / 65", detail: "Más superficie para la tecnología, con una grilla apenas visible y espacio alrededor de cada ícono.", layout: [[.46,-.71],[.71,-.43],[.82,0],[.71,.43],[.46,.71]] },
  { name: "Panorama", ratio: "30 / 70", detail: "La escena gana amplitud horizontal y el texto conserva una columna compacta, alineada con el núcleo.", layout: [[.41,-.69],[.67,-.40],[.84,0],[.67,.40],[.41,.69]] },
  { name: "Editorial", ratio: "45 / 55", detail: "Una alternativa de encuadre contenido, con una superficie oscura y una separación visual muy discreta.", layout: [[.49,-.73],[.72,-.43],[.80,0],[.72,.43],[.49,.73]] },
  { name: "Lienzo continuo", ratio: "38 / 62", detail: "Texto y animación comparten un fondo negro, con el resplandor concentrado detrás del isotipo.", layout: [[.48,-.74],[.73,-.42],[.81,0],[.73,.42],[.48,.74]] },
  { name: "Equilibrio compacto", ratio: "42 / 58", detail: "La primera composición con todo el campo orbital reducido un 15%, centrado en su columna.", layout: balancedLayout },
] as const;

export const orbitalVariants: readonly Variant[] = compositions.map(composition => ({
  ...variants[2],
  title: composition.name,
  description: composition.detail,
  layout: composition.layout,
  quiet: true,
}));
