"use client";
import { useState } from "react";
import s from "./reading.module.css";
type Story = [string, ...[string, string, string][]];
const stories: Record<string, Story> = {
  "krk-latinoamericana": [
    "Dos formas de entrar a KRK",
    [
      "Reposición",
      "Necesito un rodillo para una cinta.",
      "La familia de componentes es el punto de partida. Con la referencia y las medidas, compras puede consultar por la pieza.",
    ],
    [
      "Planta completa",
      "Estamos proyectando una terminal.",
      "El área de proyectos explica qué etapas puede asumir KRK. Sirve para evaluar al proveedor antes de enviar un pliego.",
    ],
    [
      "En inglés",
      "A colleague needs the project scope.",
      "La separación entre equipos y proyectos también se mantiene en inglés. Un equipo internacional puede compartir la sección precisa.",
    ],
  ],
  almat: [
    "Del ambiente a la abertura",
    [
      "Luz",
      "Quiero cerrar la galería sin perder luz.",
      "La foto muestra la proporción de los perfiles y cuánto paisaje se ve desde adentro.",
    ],
    [
      "Sistema",
      "¿Qué tipo de apertura me conviene?",
      "Las líneas de producto ayudan a distinguir soluciones según el espacio que queda libre al abrir.",
    ],
    [
      "Consulta",
      "El frente mide cuatro metros.",
      "Una medida aproximada, la zona y una foto del ambiente le dan al asesor un punto de partida.",
    ],
  ],
  redmix: [
    "Una obra, tres decisiones",
    [
      "Hormigón",
      "Necesito hormigón para una losa.",
      "El acceso al producto permite iniciar la consulta por la mezcla indicada en el proyecto.",
    ],
    [
      "Bombeo",
      "El camión no puede acercarse.",
      "Separar el alquiler de bomba permite consultar por la distancia y la altura antes de coordinar la entrega.",
    ],
    [
      "Entrega",
      "¿Pueden entregar el viernes?",
      "Volumen, dirección y horario ayudan a coordinar el viaje. La empresa confirma disponibilidad.",
    ],
  ],
  cylsa: [
    "El uso define la búsqueda",
    [
      "Transporte",
      "Busco cubiertas para el eje de dirección.",
      "La línea de transporte acota el catálogo. El dibujo y la ficha ayudan a revisar el modelo antes de confirmar la medida.",
    ],
    [
      "Agro y vial",
      "Trabajo sobre suelo blando.",
      "En la línea de maquinaria, la vista de la banda de rodamiento permite ver cómo están dispuestos los tacos.",
    ],
    [
      "Camioneta",
      "¿Hay stock de mi medida?",
      "Quien ya conoce la medida puede pasar de la línea de camionetas a consultar disponibilidad.",
    ],
  ],
  "mr-ingenieria-estructural": [
    "La obra detrás de la foto",
    [
      "Antecedente",
      "¿Ya calcularon una estructura así?",
      "La galería distingue obras en hormigón y estructuras metálicas para que el comitente pueda buscar un antecedente comparable.",
    ],
    [
      "Alcance",
      "¿Necesito cálculo o documentación ejecutiva?",
      "Describir cada entrega ayuda a pedir una propuesta que contemple lo que falta para construir.",
    ],
  ],
  "raisa-joyas": [
    "La escala de una joya",
    [
      "En uso",
      "¿Cómo queda puesto?",
      "En el retrato, el rostro da una referencia del tamaño del aro y de la caída del collar.",
    ],
    [
      "Colección",
      "Quiero ver otras piezas.",
      "El acceso junto al retrato permite seguir mirando la colección sin volver al menú.",
    ],
    [
      "Compra",
      "¿Qué tengo que revisar antes de comprar?",
      "La foto orienta. Para decidir conviene confirmar medidas, material y disponibilidad de la variante elegida.",
    ],
  ],
  "vanesa-klimaszewski": [
    "Antes de pedir turno",
    [
      "Especialidad",
      "¿Atiende mi motivo de consulta?",
      "Medicina familiar y diabetología aparecen junto al nombre de la médica. Se entiende en qué áreas trabaja antes de leer su trayectoria.",
    ],
    [
      "Trayectoria",
      "Me la recomendaron y quiero conocerla.",
      "El retrato y la presentación profesional ayudan a identificar a la persona que va a atenderte.",
    ],
    [
      "Turno",
      "Ya sé con quién quiero atenderme.",
      "El acceso al turno está en la primera pantalla. Se puede coordinar la consulta sin dejar información clínica en la web.",
    ],
  ],
  bogan: [
    "Una cocina en dos escalas",
    [
      "Ambiente",
      "¿Entra una isla en mi cocina?",
      "El plano general deja ver la circulación, la relación entre muebles y las distancias de trabajo.",
    ],
    [
      "Materiales",
      "Me gusta esa combinación de frentes y mesada.",
      "Una imagen de referencia permite hablar de texturas y terminaciones aunque el visitante desconozca sus nombres.",
    ],
    [
      "Proyecto",
      "Quiero adaptar esa idea a mi casa.",
      "Las medidas y una foto del espacio ayudan a pasar de una referencia visual a una conversación sobre el proyecto.",
    ],
  ],
  exelsia: [
    "Quién puede ver cada documento",
    [
      "Cliente",
      "Operación EX-408 · En revisión",
      "Tiene acceso al comprobante de su operación. Puede consultar el estado, pero la validación queda a cargo de administración.",
    ],
    [
      "Administración",
      "Operación EX-408 · Pendiente de validar",
      "El equipo autorizado contrasta el documento con la operación antes de darlo por aprobado.",
    ],
    [
      "Otra cuenta",
      "Acceso restringido",
      "La operación de otro cliente debe quedar fuera del listado y protegida incluso si alguien conoce el enlace.",
    ],
  ],
  "el-pampa-hogar": [
    "Del dormitorio al carrito",
    [
      "Espacio",
      "Tengo una cama de dos plazas.",
      "La foto ubica al producto en un dormitorio. El acceso a colchones permite explorar opciones por categoría.",
    ],
    [
      "Medidas",
      "La base mide 140 por 190 cm.",
      "Antes de decidir por marca o modelo, conviene comparar las medidas de la base con las de cada producto.",
    ],
    [
      "Entrega",
      "¿Cuánto me cuesta recibirlo en casa?",
      "Con el modelo elegido, el siguiente paso es confirmar condiciones de pago y entrega para el código postal del comprador.",
    ],
  ],
};
export default function CaseReading({ slug }: { slug: string }) {
  const [variant, choose] = useState(0),
    [basket, add] = useState(false);
  const options =
    slug === "raisa-joyas"
      ? ["Cadena de 40 cm", "Cadena de 45 cm"]
      : slug === "el-pampa-hogar"
        ? ["140 × 190 cm", "160 × 200 cm"]
        : null;
  const [n, set] = useState(0);
  const [title, ...items] = stories[slug];
  return (
    <div className={s.reading} data-reading={slug}>
      <div>
        <small>
          {slug === "exelsia" ? "Demostración ficticia de permisos" : "Desde la mirada del cliente · Ejemplo"}
        </small>
        <h2>{title}</h2>
        <div role="group" aria-label="Elegí una situación">
          {items.map(([label], i) => (
            <button
              key={label}
              aria-pressed={n === i}
              onClick={() => {
                set(i);
                if (navigator.doNotTrack !== "1")
                  window.dataLayer?.push({ event: "ideamos_caso", proyecto: slug, tema: label });
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        <div key={n}>
          <strong>{items[n][1]}</strong>
          <p>{items[n][2]}</p>
          {slug === "exelsia" && (
            <div className={s.sample}>
              <small>Área privada · Simulación</small>
              {n === 2 ? (
                "No hay documentos para esta cuenta."
              ) : (
                <>
                  <b>EX-408 / Comprobante.pdf</b>
                  <br />
                  {n === 0 ? "Solo lectura · Presentado" : "Administración · Requiere revisión"}
                </>
              )}
            </div>
          )}
          {options && (
            <div className={s.sample}>
              <small>Prueba de compra · Variantes ilustrativas</small>
              <label>
                Medida
                <select
                  value={variant}
                  onChange={(e) => {
                    choose(+e.target.value);
                    add(false);
                  }}
                >
                  {options.map((value, i) => (
                    <option key={value} value={i}>
                      {value}
                    </option>
                  ))}
                </select>
              </label>
              <button type="button" onClick={() => add(!basket)}>
                {basket ? "Quitar del carrito" : "Agregar al carrito de prueba"}
              </button>
              {basket && (
                <p>
                  {options[variant]} ·{" "}
                  {slug === "raisa-joyas"
                    ? "Falta elegir envío o retiro."
                    : "Confirmá la entrega con tu código postal."}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
