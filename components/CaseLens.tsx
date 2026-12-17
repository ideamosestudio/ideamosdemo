"use client";
import { useState } from "react";
import s from "./lens.module.css";
const cuts: Record<string, [string, number, number, string][]> = {
  "krk-latinoamericana": [
    ["Terminal", 94, 53, "La cinta transportadora cruza la foto y conduce la mirada hacia la terminal."],
    [
      "Idioma",
      96,
      0,
      "El cambio de idioma está junto al contacto. La navegación distingue equipos y proyectos.",
    ],
    [
      "Alcance",
      0,
      58,
      "La portada en inglés presenta el recorrido completo, del concepto a la puesta en marcha.",
    ],
  ],
  almat: [
    ["Ambiente", 90, 46, "Una abertura se entiende mejor cuando se ve cuánta luz entra."],
    [
      "Sistema",
      58,
      74,
      "Los perfiles verticales enmarcan el paisaje y muestran la proporción del cerramiento.",
    ],
    ["Presupuesto", 0, 78, "El visitante puede consultar o seguir explorando antes de elegir."],
  ],
  redmix: [
    ["Camión", 96, 60, "La foto identifica al proveedor y la escala de la entrega."],
    ["Servicio", 0, 40, "Hormigón y alquiler de bomba tienen el mismo peso en el título."],
    ["Pedido", 0, 81, "La consulta empieza en el botón rojo. Para cotizar hacen falta volumen, zona y fecha."],
  ],
  cylsa: [
    ["Producto", 95, 48, "La cubierta ocupa media pantalla. El protagonista es el producto."],
    ["Marcas", 0, 87, "Los logotipos sirven para reconocer líneas antes de buscar medidas."],
    ["Ventas", 0, 59, "Dos accesos próximos permiten elegir entre explorar y consultar."],
  ],
  "mr-ingenieria-estructural": [
    ["Obra", 83, 54, "La fachada muestra el resultado de una decisión estructural."],
    ["Especialidad", 0, 75, "El titular presenta el cálculo como una cuestión de precisión."],
    ["Contacto", 100, 0, "El botón amarillo queda separado de la navegación técnica."],
  ],
  "raisa-joyas": [
    ["Detalle", 96, 57, "Al ver el aro puesto, podés imaginar su tamaño."],
    ["Luz", 95, 86, "El contraste dirige la mirada al brillo del collar."],
    ["Colección", 0, 71, "La fotografía editorial comparte espacio con el acceso a la tienda."],
  ],
  "vanesa-klimaszewski": [
    ["Profesional", 91, 27, "El retrato permite identificar a la médica antes de reservar."],
    ["Especialidades", 4, 74, "El texto presenta la orientación clínica junto a las opciones de contacto."],
    ["Turno", 96, 0, "El verde destaca la acción de reservar dentro del menú."],
  ],
  bogan: [
    ["Materiales", 64, 41, "La iluminación destaca la textura de la madera."],
    ["Distribución", 98, 46, "Una vista amplia permite entender la relación entre mesada y guardado."],
    ["Ambientes", 0, 52, "El texto se ubica sobre la zona más oscura sin tapar el mueble central."],
  ],
  exelsia: [
    ["Empresa", 0, 54, "La presentación comercial queda separada del espacio privado."],
    ["Ingreso", 94, 49, "La puerta de acceso está en el mismo plano visual que la presentación."],
    [
      "Permisos",
      94,
      66,
      "Ejemplo conceptual de permisos. El cliente consulta su operación y administración valida los documentos. No se muestran datos privados.",
    ],
  ],
  "el-pampa-hogar": [
    ["Dormitorio", 59, 62, "La cama y los muebles del dormitorio ayudan a imaginar cuánto espacio ocupa el colchón."],
    ["Categoría", 0, 53, "El nombre de la categoría aparece junto al acceso a los productos."],
    ["Compra", 98, 0, "El comprador puede volver al carrito desde la navegación principal."],
  ],
};
const headlines:Record<string,string>={
 "krk-latinoamericana":"De la cinta a la terminal.",
 almat:"La luz a través del perfil.",redmix:"El camión en plena obra.",cylsa:"El dibujo de la cubierta.",
 "mr-ingenieria-estructural":"Lo que sostiene la fachada.",
 "raisa-joyas":"El brillo sobre la piel.","vanesa-klimaszewski":"Una primera presentación.",
 bogan:"La cocina, de pared a pared.",exelsia:"El ingreso al área privada.","el-pampa-hogar":"Elegir desde el dormitorio."
};
export default function CaseLens({ slug, image, name }: { slug: string; image: string; name: string }) {
  const [full,overview]=useState(false);
  const [n, set] = useState(0),
    list = cuts[slug];
  if (!list) return null;
  const [, x, y, text] = list[n];
  return (
    <section className={s.lens} data-case={slug}>
      <div className={s.crop} data-full={full}>
        <img
          alt={"Detalle de la portada de " + name}
          loading="lazy"
          width="1440"
          height="1000"
          src={image}
          style={full?undefined:{ left: x + "%", top: y + "%", transform: "translate(-" + x + "%,-" + y + "%)" }}
        />
      </div>
      <div className={s.comment}>
        <small>Explorá la portada</small>
        <h2>{headlines[slug]}</h2>
        <div>
          {list.map(([label], i) => (
            <button key={label} aria-pressed={!full && n === i} onClick={() => {overview(false);set(i)}}>
              {label}
            </button>
          ))}
          <button aria-pressed={full} onClick={()=>overview(!full)}>Vista completa</button>
        </div>
        <p aria-live="polite">{full?"Elegí un detalle para verlo de cerca.":text}</p>
      </div>
    </section>
  );
}
