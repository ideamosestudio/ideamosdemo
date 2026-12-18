// Images follow the chosen service even when visitors switch during the brief.
const objects: Record<string, number> = {
  almat:5, redmix:3, ads:0, seo:1, ia:2, sistemas:3, industrial:4, inmobiliarias:5, salud:6, woocommerce:7,
  metalurgicas:4, constructoras:5, "empresas-de-ingenieria":5,
  "fabricantes-de-maquinaria":2, "proveedores-industriales":4, logistica:3, rediseno:3,
};
export function resultArt(service:string) {
  const index=objects[service];
  return (process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/portadas/"+(index==null?"brujula-pyme":"ideamos-"+index)+".webp";
}
