"use client";
import { useState } from "react";
import { WHATSAPP_NUMBER } from "../lib/whatsapp";
import s from "./workshop.module.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
type Sample = [string, string, string, string[], string[], string[]];
const samples: Record<string, Sample> = {
  ia: [
    "¿Cuándo hace falta que alguien revise el pedido?",
    "Ventas",
    "¿Qué llegó por WhatsApp?",
    ["Pedido completo", "Sin destino", "Precio dudoso"],
    ["12 cajas a Rosario", "12 cajas para el viernes", "12 cajas al precio del año pasado"],
    [
      "El pedido suma $42.000 sin envío. Antes de mandar el presupuesto, el equipo confirma el stock y la fecha de entrega.",
      "Falta la localidad. El sistema pregunta dónde entregar y mantiene la cotización en espera.",
      "El precio es del año pasado. Alguien del equipo tiene que compararlo con la lista actual antes de responder.",
    ],
  ],
  sistemas: [
    "¿Qué pasa si dos vendedores reservan la última unidad?",
    "Depósito",
    "Acción de ventas",
    ["Ver disponibilidad", "Reservar para Ana", "Confirmar entrega"],
    ["Una unidad disponible", "Una unidad reservada", "Una unidad entregada"],
    [
      "Los dos vendedores ven que queda una unidad. El primero que confirma la reserva se la asigna a su cliente.",
      "La unidad sigue en el depósito, pero ya está reservada. El segundo vendedor puede ofrecer otra fecha de entrega.",
      "Cuando se entrega el producto, el sistema descuenta la unidad del stock y registra la entrega a nombre de Ana.",
    ],
  ],
  seo: [
    "¿Qué página le sirve a quien hace esta búsqueda?",
    "Contenido",
    "Qué escribe el comprador",
    ["Cómo dimensionar una bomba", "Bomba de riego de 2 HP", "Repuesto para bomba modelo R"],
    ["Guía de cálculo", "Ficha de producto", "Catálogo de repuestos"],
    [
      "Publicá el caudal, la altura y un ejemplo resuelto. Desde la guía enlazá a la familia de bombas que cumple esas condiciones.",
      "Mostrá la curva de rendimiento y la disponibilidad. Incluí el modelo y la potencia en el pedido de cotización.",
      "Pedí el número de serie y una foto de la placa. Enviá esos datos al equipo de posventa.",
    ],
  ],
  ads: [
    "¿En qué búsquedas te conviene mostrar tu anuncio?",
    "Campaña de reparaciones",
    "Qué busca la persona en Google",
    ["Reparación de caldera en Belgrano", "Curso de reparación de calderas", "Manual de caldera gratis"],
    ["Atender", "Revisar «curso»", "Revisar «manual gratis»"],
    [
      "Si reparás calderas en Belgrano, mostrá qué días atendés en el barrio y cómo pedir una visita.",
      "Si no ofrecés capacitación, evaluá excluir esta búsqueda. Revisá primero qué consultas útiles podrías perder.",
      "Quien busca un manual quizás quiera hacer la reparación por su cuenta. Revisá cuántas de esas búsquedas terminaron en una visita técnica.",
    ],
  ],
  pymes: [
    "¿Qué podés usar para armar tu primera web?",
    "Primera publicación",
    "Qué tenés a mano",
    ["Solo Instagram", "Un PDF de productos", "Fotos de trabajos"],
    ["Tres preguntas frecuentes", "Una familia de productos", "Una historia de cliente"],
    [
      "Elegí tres preguntas que contestás por audio. Usalas para explicar servicio, zona y condiciones. Después, sumá una vía de consulta.",
      "Elegí la línea más consultada. Pasá medidas y usos a fichas navegables y conservá el PDF como descarga.",
      "Seleccioná una obra con permiso de publicación. Mostrá el problema, una decisión y el resultado que se puede comprobar.",
    ],
  ],
  inmobiliarias: [
    "¿Qué datos pedir para tasar una propiedad?",
    "Captación de propietarios",
    "Qué quiere hacer el dueño",
    ["Vender", "Alquilar", "Comparar opciones"],
    ["Tasación para venta", "Valor locativo", "Entrevista inicial"],
    [
      "Preguntá en qué barrio está, qué tipo de propiedad es y cuántos metros tiene. Registrá la consulta en el CRM y coordiná una visita antes de sugerir un precio.",
      "Relevá expensas, disponibilidad y estado. Derivá el contacto a alquileres con esos datos.",
      "Mostrá qué incluye una tasación. Ofrecé una llamada sin exigir la dirección exacta de entrada.",
    ],
  ],
  salud: [
    "¿Cómo organizás los turnos?",
    "Atención médica",
    "Tipo de centro",
    ["Consultorio", "Centro médico", "Clínica"],
    ["Consulta directa", "Agenda por profesional", "Derivación por sede"],
    [
      "Mostrá especialidad, matrícula, modalidad y coberturas antes de abrir la agenda. Para reservar, pedí solo datos de contacto.",
      "Filtrá por especialidad, sede y cobertura. Si no hay turnos, ofrecé otro profesional o una lista de espera.",
      "Separá turnos, estudios y guardia. Los datos clínicos corresponden a un canal seguro con permisos específicos.",
    ],
  ],
  woocommerce: [
    "¿Qué hacés cuando entra un pedido?",
    "Administración",
    "Estado del pedido",
    ["Pago pendiente", "Pago acreditado", "Pedido mayorista", "Devolución"],
    ["Reserva temporal", "Preparar despacho", "Validar la cuenta", "Conciliar reintegro"],
    [
      "Reservá las unidades por un plazo definido. Si el pago expira, liberá el stock.",
      "La confirmación del medio de pago habilita la preparación. Al generar la guía, enviá el seguimiento al comprador.",
      "Verificá el acceso a la lista, el mínimo por caja y la tarifa de envío antes de confirmar.",
      "Verificá el estado de la mercadería antes de reponer stock. Registrá el reintegro contra la venta original.",
    ],
  ],
  rediseno: [
    "Qué conservar al cambiar de web.",
    "Migración",
    "Situación de una página",
    ["Trae pedidos", "Cambió de dirección", "Dejamos de ofrecerlo"],
    ["Mantener la dirección", "Redirigir al equivalente", "Revisar enlaces"],
    [
      "Anotá cuántos clics y consultas recibe la página hoy. Cuando publiques la nueva versión, probá el formulario y compará los resultados.",
      "Configurá una redirección permanente directa. Actualizá enlaces internos, URL canónica y sitemap. Probá la dirección anterior.",
      "Si no hay reemplazo real, devolvé 404 o 410 y quitá la URL del sitemap. Evitá mandar todo a la portada.",
    ],
  ],
  constructoras: [
    "Una misma obra para dos lectores.",
    "Antecedente de obra",
    "Quién evalúa",
    ["Comitente", "Equipo de licitaciones"],
    ["Una planta sin detener la producción", "Ampliación de nave en operación"],
    [
      "Mostrá cómo se separó el tránsito de obra y qué sectores siguieron activos. Sumá una imagen general y una del acceso.",
      "Documentá superficie, plazo, alcance propio, responsable y evidencia verificable. Identificá qué ejecutaron terceros.",
    ],
  ],
  "empresas-de-ingenieria": [
    "Lo que no se ve en la foto.",
    "Nave industrial",
    "Abrir el expediente",
    ["Restricción", "Decisión", "Entregables"],
    ["Mantener libre el paso", "Comparar alternativas", "Documentar el alcance"],
    [
      "El cliente necesita circular sin apoyos intermedios. Marcá el corredor en la planta.",
      "Mostrá cómo se evaluaron apoyos y luces. Aclará quién validó el cálculo y qué parte diseñó el estudio.",
      "Separá memoria de cálculo, planos y revisión en obra. Atribuí ejecución y dirección a sus responsables.",
    ],
  ],
  industrial: [
    "¿Qué datos necesitás para cotizar un pedido de rodillos?",
    "Catálogo técnico",
    "Qué incluye el pedido",
    ["Rodillos", "Rodillos y soportes", "Con repuestos"],
    ["12 rodillos · RT-600", "12 RT-600 y 24 soportes", "12 RT-600, 24 soportes y 2 kits"],
    [
      "Acero galvanizado · Largo de referencia 600 mm. Confirmar diámetro de eje y carga antes de fabricar.",
      "Verificar distancia entre centros, fijación y compatibilidad con el eje antes de confirmar el conjunto.",
      "Solicitar serie y foto de la placa. Verificar compatibilidad de los kits antes de ofrecer una entrega parcial.",
    ],
  ],
};
const sectors: Record<string, string> = {
  metalurgicas: "Corte bajo plano",
  logistica: "Peso de una carga",
  "proveedores-industriales": "Pedido por referencia",
  "fabricantes-de-maquinaria": "Repuesto por serie",
  tiendas: "Costo de la tienda",
  tiempo: "Recupero de la inversión",
  sistema: "Decisión de software",
  presupuesto: "Inversión industrial",
  pauta: "Escenarios de pauta",
  automatizar: "Costo de automatizar",
  b2b: "Pedido recurrente",
};
const inputs: Record<string, [string, string, string[]?][]> = {
  metalurgicas: [
    ["Material", "Acero", ["Acero", "Inoxidable", "Aluminio"]],
    ["Espesor en mm", "3"],
    ["Piezas", "80"],
    ["Terminación", "Plegada", ["Plana", "Plegada", "Pintada"]],
  ],
  logistica: [
    ["Largo en cm", "100"],
    ["Ancho en cm", "60"],
    ["Alto en cm", "50"],
    ["Bultos iguales", "4"],
    ["Peso por bulto en kg", "20"],
    ["Divisor en cm³/kg", "5000"],
  ],
  "fabricantes-de-maquinaria": [
    ["Serie de la placa", "R-210", ["R-210", "R-211", "Sin placa"]],
    ["Componente", "Correa", ["Correa", "Filtro"]],
  ],
  "proveedores-industriales": [
    ["Código o alias", "AB-12"],
    ["Cajas de 10", "2"],
    ["También pedir", "Sin extras", ["Sin extras", "4 sellos S4", "6 arandelas T8"]],
  ],
  tiendas: [
    ["WooCommerce · Inicio ($)", "600000"],
    ["Hosting y soporte al mes ($)", "35000"],
    ["Tiendanube · Inicio ($)", "350000"],
    ["Plan y aplicaciones al mes ($)", "60000"],
    ["Comisiones extra al mes ($)", "0"],
  ],
  sistema: [
    ["Usuarios", "4"],
    ["¿Hay reglas propias?", "Sí", ["Sí", "No"]],
    ["¿Se duplican datos?", "Sí", ["Sí", "No"]],
  ],
  presupuesto: [
    ["Desarrollo ($)", "900000"],
    ["Fichas", "40"],
    ["Costo por ficha ($)", "7500"],
    ["Mantenimiento al mes ($)", "30000"],
  ],
  pauta: [
    ["Pauta ($)", "400000"],
    ["Clic ($)", "2000"],
    ["Clics que compran (%)", "1"],
    ["Margen por venta ($)", "80000"],
  ],
  automatizar: [
    ["Horas al mes", "30"],
    ["Costo por hora ($)", "8000"],
    ["Horas de revisión", "6"],
    ["Consumo mensual ($)", "45000"],
    ["Implementación ($)", "600000"],
  ],
  b2b: [
    ["Pedido", "Nuevo", ["Nuevo", "Reposición"]],
    ["Unidades", "60"],
    ["Destino", "Rosario", ["Rosario", "Córdoba", "Retiro"]],
  ],
};
const fmt = (n: number) => n.toLocaleString("es-AR", { maximumFractionDigits: 2 });
function calculate(kind: string, v: string[]) {
  const [a, b, c, d, e, f] = v.map(Number);
  const code = v[0].replace(/[ .-]/g, "").toUpperCase();
  if (
    v.some(
      (val, i) =>
        !(inputs[kind][i][2] || (kind === "proveedores-industriales" && !i)) &&
        (!val.trim() || !Number.isFinite(+val) || +val < 0 || +val > 1e9),
    )
  )
    return ["Revisá las cantidades", "Usá valores de cero o más."];
  switch (kind) {
    case "metalurgicas":
      return b && c && Number.isInteger(c)
        ? [
            c + " piezas de " + v[0].toLowerCase(),
            fmt(b) +
              " mm · Terminación " +
              v[3].toLowerCase() +
              ". Falta validar tolerancia, geometría y disponibilidad. Coordiná el envío del plano por un canal privado.",
          ]
        : ["Revisá el lote", "Ingresá un espesor positivo y una cantidad entera mayor a cero."];
    case "logistica":
      return a * b * c * d * e * f > 0 && Number.isInteger(d)
        ? [
            fmt(Math.max((a * b * c) / f, e) * d) + " kg tarifables",
            "Peso real " +
              fmt(e * d) +
              " kg · Volumétrico " +
              fmt((a * b * c * d) / f) +
              " kg. Se toma el mayor. Confirmá divisor y redondeo con el transporte.",
          ]
        : ["Faltan datos", "Usá medidas positivas y bultos enteros."];
    case "fabricantes-de-maquinaria":
      return v[0] === "Sin placa"
        ? [
            "Derivar a posventa",
            "Pedí foto del equipo y medidas. No sugieras equivalencias sin verificar la versión.",
          ]
        : [
            v[1] + " · " + v[1][0] + (v[0] === "R-210" ? "40" : "42"),
            "Uso exclusivo en " + v[0] + ". Confirmar tensión o conexión antes del despacho.",
          ];
    case "proveedores-industriales":
      return ["AB12", "X90", "AB12A"].includes(code) && b > 0 && Number.isInteger(b)
        ? [
            "AB-12 · " + fmt(10 * b) + " unidades",
            (code === "AB12" ? "Referencia exacta. " : "Equivalente propuesto. Validar medidas. ") +
              (v[2] === "Sin extras" ? "" : v[2] + ". ") +
              "Consultar disponibilidad del conjunto.",
          ]
        : [
            "Revisar referencia o cantidad",
            "Probá AB 12, X-90 o AB12A con cajas enteras mayores a cero. No hay sustitución automática.",
          ];
    case "tiendas":
      return [
        "Costo total estimado",
        "A 12 meses · WooCommerce $" +
          fmt(a + 12 * b) +
          " / Tiendanube $" +
          fmt(c + 12 * (d + e)) +
          ". A 24 meses · WooCommerce $" +
          fmt(a + 24 * b) +
          " / Tiendanube $" +
          fmt(c + 24 * (d + e)) +
          ". Usá cotizaciones actuales en la misma moneda y sumá las comisiones diferenciales al plan alojado.",
      ];
    case "sistema":
      return [
        !a || !Number.isInteger(a)
          ? "Revisá los usuarios"
          : v[1] === "Sí" && v[2] === "Sí"
            ? "Prototipo a medida"
            : a > 2 || v[2] === "Sí"
              ? "Probar software existente"
              : "Ordenar la planilla",
        "Probá la recomendación con un pedido que tenga excepciones. Compará permisos, costo y tiempo de carga.",
      ];
    case "presupuesto":
      return [
        Number.isInteger(b) ? "Primer año · $" + fmt(a + b * c + d * 12) : "Usá fichas enteras",
        "Carga inicial $" +
          fmt(b * c) +
          " · Servicio anual $" +
          fmt(d * 12) +
          ". Valores ilustrativos, sin impuestos.",
      ];
    case "pauta":
      return b && c <= 100
        ? [
            "Saldo tras la pauta",
            "Con la misma conversión y costo por clic, al invertir la mitad, el total y el doble quedarían respectivamente " +
              [0.5, 1, 2].map((n) => "$" + fmt(n * ((((a / b) * c) / 100) * d - a))).join(" / ") +
              ". Antes de impuestos y gestión.",
          ]
        : ["Revisá los datos", "Ingresá un costo por clic mayor que cero y una tasa de conversión entre 0 y 100 %."];
    case "automatizar": {
      const net = (a - c) * b - d;
      return [
        "$" + fmt(net) + " netos al mes",
        net > 0
          ? "Si aprovechás todo el tiempo que ahorrás, recuperarías la inversión en " +
            (Math.ceil(e / net) === 1 ? "un mes." : Math.ceil(e / net) + " meses.")
          : "Con estos valores, el ahorro mensual no alcanza para recuperar la inversión.",
      ];
    }
    default:
      return [
        b && Number.isInteger(b) ? v[0] + " · " + b + " unidades" : "Revisá las unidades",
        v[2] +
          " · " +
          (v[0] === "Nuevo"
            ? "Validar alta y condición de pago."
            : "Recuperar el último pedido y verificar precios y stock actuales."),
      ];
  }
}
const articles: Record<string, string> = {
  "cuanto-cuesta-woocommerce-argentina": "tiendas",
  "cuanto-invertir-google-ads": "pauta",
  "woocommerce-vs-tiendanube": "tiendas",
  "como-aparecer-en-chatgpt": "seo",
  "cuando-desarrollar-sistema-a-medida": "sistema",
  "cuanto-cuesta-automatizar-con-ia": "automatizar",
  "integrar-tokko-broker-con-tu-web": "tokko",
  "como-conseguir-clientes-industriales": "industrial",
  "cuanto-cuesta-una-web-industrial-en-argentina": "presupuesto",
  "como-aparecer-en-chatgpt-proveedores-industriales": "ficha",
  "catalogo-tecnico-web-o-pdf": "pdf",
  "digitalizar-ventas-industriales-b2b": "b2b",
  "cotizar-corte-laser-bajo-plano": "metalurgicas",
  "ficha-de-obra-para-licitaciones": "constructoras",
  "catalogo-de-repuestos-por-serie": "fabricantes-de-maquinaria",
  "portfolio-de-calculo-estructural": "empresas-de-ingenieria",
  "buscador-por-codigo-industrial": "proveedores-industriales",
  "cotizador-de-fletes-por-corredor": "logistica",
};
samples.tokko = [
  "De Tokko al buscador.",
  "Sincronización",
  "Cambio en el CRM",
  ["Precio nuevo", "Propiedad reservada", "Error de conexión"],
  ["Actualizar ficha y filtros", "Retirar de disponibles", "Verificar vigencia"],
  [
    "Sincronizar importe y moneda por referencia. Comprobar la ficha, el listado y el mapa.",
    "Conservar la dirección, indicar reserva y sugerir otras opciones en la misma zona.",
    "Conservar la última lectura válida con fecha. Avisar a administración y reintentar antes de publicar bajas.",
  ],
];
samples.ficha = [
  "Lo que se puede comprobar.",
  "Rodillo RT-600",
  "Pregunta del comprador",
  ["¿Qué largo tiene?", "¿Cuánto soporta?"],
  ["600 mm", "Dato sin verificar"],
  [
    "La ficha RT-600 especifica el largo útil en milímetros. Vinculá la versión vigente del plano.",
    "La ficha no informa la carga admisible. La respuesta debe pedir validación técnica, sin inferirla del diámetro.",
  ],
];
samples.pdf = [
  "La misma pieza en dos formatos.",
  "RT-600",
  "Abrir versión",
  ["Web", "PDF"],
  ["Encontrar y pedir", "Guardar y verificar"],
  [
    "Rodillo galvanizado de 600 mm. Permite filtrar por largo y consultar por el código sin copiarlo.",
    "Plano acotado, revisión y tolerancias aprobadas. Agregá un enlace a la ficha para verificar vigencia.",
  ],
];
const art: Record<string, string> = {
  tiendas: "woocommerce",
  pauta: "ads",
  sistema: "sistemas",
  automatizar: "ia",
  tokko: "inmobiliarias",
};
const titles: Record<string, string> = {
  metalurgicas: "Del plano al lote.",
  logistica: "Una caja liviana también ocupa lugar.",
  "fabricantes-de-maquinaria": "Dos máquinas casi iguales.",
  "proveedores-industriales": "Probá buscar X-90.",
  tiendas: "Dos años de operación.",
  sistema: "Dónde empezar.",
  presupuesto: "La carga también cuesta.",
  pauta: "Tres niveles de inversión.",
  automatizar: "Cuándo se paga solo.",
  b2b: "Volver a pedir.",
};
export default function Workshop({ id, compact = false, layout="" }: { id: string; layout?:string; compact?: boolean }) {
  const kind = articles[id] ?? id,
    sample = samples[kind],
    fields = inputs[kind];
  const [pick, set] = useState(0),
    [values, update] = useState(() => fields?.map((f) => f[1]) ?? []);
  if (!sample && !fields) return null;
  const [title, tag] = sample ?? [titles[kind], sectors[kind]];
  const [result, note] = sample ? [sample[4][pick], sample[5][pick]] : calculate(kind, values);
  const context = sample ? sample[3][pick] : fields.map(([label], n) => label + " · " + values[n]).join("\n");
  const report = [tag + " · Ejemplo ilustrativo", context, result, note].join("\n\n");
  const image = art[kind] ?? kind;
  const src = kind==="salud"?"/media/servicios/consultorio.webp":kind==="inmobiliarias"?"/media/servicios/living.webp":["woocommerce", "ads", "sistemas", "salud", "seo", "ia", "pymes", "inmobiliarias"].includes(image)
    ? "/media/servicios/" + image + ".webp"
    : "/media/" +
      ((
        {
          metalurgicas: "industrial-cnc-960",
          logistica: "industrial-store",
          "proveedores-industriales": "industrial-catalog",
          rediseno: "rediseno/monitor-640",
          constructoras: "industrial/redmix",
          "empresas-de-ingenieria": "industrial/mr",
        } as Record<string, string>
      )[image] ?? "industrial-rodamiento") +
      ".webp";
  const controls = (
    <div className={s.console}>
      {sample ? (
        <fieldset>
          <legend>{sample[2]}</legend>
          {sample[3].map((v, n) => (
            <button key={v} type="button" aria-pressed={n === pick} onClick={() => set(n)}>
              {v}
            </button>
          ))}
        </fieldset>
      ) : (
        <div className={s.grid}>
          {fields.map(([label, , choices], n) => {
            const change = (newValue: string) => update(values.map((v, j) => (j === n ? newValue : v)));
            const code = kind === "proveedores-industriales" && !n;
            return (
              <label key={label}>
                {label}
                {choices ? (
                  <select value={values[n]} onChange={(e) => change(e.target.value)}>
                    {choices.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={code ? "text" : "number"}
                    min={0}
                    step="any"
                    maxLength={24}
                    value={values[n]}
                    onChange={(e) => change(e.target.value.slice(0, 24))}
                  />
                )}
              </label>
            );
          })}
        </div>
      )}
      <div aria-live="polite" className={s.result}>
        <div key={pick}>
          <strong>{result}</strong>
          <p>{note}</p>
        </div>
      </div>
      <div className={s.actions}>
        <button
          onClick={async () => {
            const { saveSheet } = await import("./worksheet");
            await saveSheet(
              tag,
              report +
                (kind === "constructoras"
                  ? "\n\nObra y ubicación\n________________________\n\nAlcance y autoría\n________________________\n\nSuperficie y plazo\n________________________\n\nReferencias\n________________________"
                  : ""),
            );
          }}
        >
          Guardar PDF
        </button>
        {!compact && (
          <a
            target="_blank"
            rel="noreferrer"
            href={
              "https://wa.me/" +
              WHATSAPP_NUMBER +
              "?text=" +
              encodeURIComponent("Hola, Ideamos. Me interesa contratar "+(({ia:"una automatización",ads:"gestión de Google Ads",seo:"una auditoría SEO",sistemas:"un sistema a medida",woocommerce:"una tienda online",rediseno:"un rediseño web"} as Record<string,string>)[kind]??"el diseño de mi web")+". Probé esta simulación y quisiera hablar de mi caso.\n" + report)
            }
          >
            {({ia:"Evaluar mi proceso",seo:"Pedir una auditoría",ads:"Revisar mi campaña",pymes:"Planear mi web",sistemas:"Evaluar mi sistema",salud:"Consultar por mi agenda",inmobiliarias:"Cotizar mi sitio",woocommerce:"Cotizar mi tienda",rediseno:"Revisar mi migración",industrial:"Cotizar mi catálogo"} as Record<string,string>)[kind]??"Consultar por mi web"}
          </a>
        )}
      </div>
    </div>
  );
  if (compact)
    return (
      <details className={s.short}>
        <summary>{title} · Simular</summary>
        {controls}
      </details>
    );
  return (
    <section className={s.work+" "+layout} id="simulacion" data-focus={kind} data-dark={["ads","ia","sistemas","industrial","metalurgicas","seo","pymes","woocommerce","rediseno","fabricantes-de-maquinaria"].includes(kind)} data-tool-panel>
      <div>
        <div>
          <small>{tag} · Simulación</small>
          <h2>{title}</h2>
          <img loading="lazy" src={base + src} width="480" height="300" alt="" />
        </div>
        {controls}
      </div>
    </section>
  );
}
