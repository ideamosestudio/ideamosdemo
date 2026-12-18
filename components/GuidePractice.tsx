"use client";
import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import s from "./practice.module.css";
import { planPrices } from "../lib/plan-prices";
const GuideKit = dynamic(() => import("./GuideKit"), { ssr: false });
const Demo = dynamic(() => import("../app/diseno-web-industrial/[sector]/Demo"), {
  loading: () => <p role="status">Cargando ejemplo…</p>,
});
const sector = {
  "cotizar-corte-laser-bajo-plano": ["metalurgicas", "Probá el corte y adjuntá un plano de ejemplo"],
  "ficha-de-obra-para-licitaciones": ["constructoras", "Elegí una obra y descargá su ficha"],
  "catalogo-de-repuestos-por-serie": ["fabricantes-de-maquinaria", "Identificá el repuesto por serie"],
  "portfolio-de-calculo-estructural": ["empresas-de-ingenieria", "Explorá la estructura por capas"],
  "buscador-por-codigo-industrial": ["proveedores-industriales", "Buscá AR300 o pegá tu lista de ejemplo"],
  "cotizador-de-fletes-por-corredor": ["logistica", "Compará rutas, peso y volumen"],
} as const;
const examples: Record<string, string[][]> = {
  "como-aparecer-en-chatgpt": [
    ["Pregunta", "¿Qué empresas reparan bombas en Pilar?"],
    ["Fuente", "Contrastá cada empresa citada con su página de servicio y su cobertura vigente."],
    [
      "Comprobación",
      "Guardá la pregunta y la fecha. Probá otra vez y anotá si cambió la fuente. Una mención aislada no garantiza visibilidad.",
    ],
  ],
  "cuando-desarrollar-sistema-a-medida": [
    ["Una persona", "Si hay un solo responsable y pocas excepciones, probá validar los campos de la planilla."],
    [
      "Proceso estándar",
      "Si necesitás stock y facturación, probá primero importar diez pedidos a un sistema existente.",
    ],
    [
      "Reglas propias",
      "Si dos áreas aprueban precios por cliente con excepciones, probá ese circuito en un prototipo antes de contratar todo.",
    ],
  ],
  "integrar-tokko-broker-con-tu-web": [
    ["En Tokko", "Ejemplo P-304 · Venta en Palermo. Confirmá que la cuenta permita leer propiedades y fotos."],
    [
      "En la ficha",
      "P-304 · 3 ambientes · Palermo. Al quitar la propiedad de publicación verificá que se retire también de los resultados.",
    ],
    [
      "En ventas",
      "Quiero visitar P-304. Enviá referencia y URL. Confirmá con el CRM si admite el alta de contactos y cómo evita duplicados.",
    ],
  ],
  "como-conseguir-clientes-industriales": [
    ["Búsqueda", "Rodillos de acero de 600 mm en Rosario."],
    ["Consulta", "Necesito 20 unidades. ¿Pueden entregar en Rosario el viernes?"],
    [
      "Presupuesto",
      "Ventas confirma diámetro, eje y fecha. Registrá el origen y el valor de la oferta para evaluar esa búsqueda.",
    ],
  ],
  "como-aparecer-en-chatgpt-proveedores-industriales": [
    ["Ficha ambigua", "Rodillo reforzado de gran resistencia. Falta saber si sirve para la cinta."],
    [
      "Ficha comprobable",
      "Ejemplo R600 · Acero · Largo 600 mm · Diámetro 76 mm. Adjuntá la revisión vigente del plano y la carga admisible verificada.",
    ],
    [
      "Verificación",
      "Pedí al asistente el diámetro y la fuente. Si confunde diámetro con largo, corregí las etiquetas de la tabla.",
    ],
  ],
  "catalogo-tecnico-web-o-pdf": [
    [
      "En la web",
      "R600 · 600 mm · Acero. Filtrá por largo y consultá disponibilidad con la referencia incluida.",
    ],
    [
      "En el PDF",
      "R600 · Revisión B. El plano acotado viaja al taller con fecha, tolerancias y enlace a la ficha vigente.",
    ],
  ],
  "digitalizar-ventas-industriales-b2b": [
    ["Por correo", "Ventas copia 12 referencias a mano y espera que depósito indique qué falta."],
    [
      "En el portal",
      "El comprador recupera el pedido anterior. El sistema valida precios y reserva 11 referencias.",
    ],
    ["Excepción", "Falta una pieza. Consultá si acepta un envío parcial antes de confirmar la entrega."],
  ],
};
const money = (value: number) => "$ " + value.toLocaleString("es-AR", { maximumFractionDigits: 0 });
function Estimate({ id }: { id: string }) {
  const ads = id === "cuanto-invertir-google-ads",
    ai = id === "cuanto-cuesta-automatizar-con-ia",
    industrial = id === "cuanto-cuesta-una-web-industrial-en-argentina",
    compare = id === "woocommerce-vs-tiendanube";
  const [pick, select] = useState(0);
  const [inputs, change] = useState<string[]>([]);
  const [priority,selectPriority]=useState(0);
  const [amount, save] = useState("500000");
  const base = Number(planPrices[2].price.replace(/\D/g, ""));
  const presets = ai
    ? [
        [300, 240, 45, 700],
        [600, 300, 100, 900],
        [1200, 600, 160, 1350],
      ]
    : ads
      ? [
          [80000, 25, 10],
          [25000, 20, 8],
          [140000, 15, 5],
        ]
      : [[0]];
  const [units, benefit, fixed, setup] = presets[pick];
  const fields: [string, number][] = ai
    ? [
        ["Tareas al mes", units],
        ["Valor recuperable por tarea ($)", (benefit * 1000) / units],
        ["Operación mensual ($)", fixed * 1000],
        ["Implementación ($)", setup * 1000],
        ["Supervisión al mes ($)", 48000],
      ]
    : ads
      ? [
          ["Margen por venta ($)", units],
          ["Consultas que compran (%)", benefit],
          ["Visitas que consultan (%)", fixed],
          ["Honorarios mensuales ($)", 0],
          ["Ventas objetivo por mes", 5],
          ["Ganancia mensual deseada ($)", 0],
        ]
      : industrial
        ? [
            ["Productos", 100],
            ["Minutos por ficha", 30],
            ["Costo por hora ($)", 15000],
            ["Desarrollo según tu propuesta ($)", 0],
          ]
        : compare
          ? [
              ["WooCommerce · Inicio ($)", base],
              ["Gastos mensuales ($)", 30000],
              ["Tiendanube · Inicio ($)", 250000],
              ["Gastos mensuales ($)", 55000],
            ]
          : [
              ["Desarrollo ($)", base],
              ["Gastos mensuales ($)", 30000],
              ["Comisiones mensuales ($)", 0],
            ];
  const values = fields.map(([, def], i) => inputs[i] ?? String(def));
  const [a, b, c, d, e, goal = 0] = values.map(Number),
    ok = values.every(
      (v, i) => v !== "" && Number.isFinite(+v) && +v >= 0 && +v <= (ads && (i === 1 || i === 2) ? 100 : 1e10),
    );
  const net = a * b - c - (ai ? e : 0),
    limit = Math.max(0, ((a * e - d - goal) * b) / 100);
  const breakdown: [string, number][] = compare
    ? [
        ["WooCommerce · 12 meses", a + 12 * b],
        ["Tiendanube · 12 meses", c + 12 * d],
        ["WooCommerce · 24 meses", a + 24 * b],
        ["Tiendanube · 24 meses", c + 24 * d],
      ]
    : ads
      ? [
          ["Margen mensual", a * e],
          ["Honorarios", d],
          ["Ganancia objetivo", goal],
          ["Disponible para anuncios", Math.max(0, a * e - d - goal)],
        ]
      : ai
        ? [
            ["Tiempo recuperado en pesos", a * b],
            ["Operación y supervisión", c + e],
            ["Ahorro neto mensual", net],
              ["Saldo del primer año tras implementar", net*12-d],
          ]
        : industrial
          ? [
              ["Carga interna", (a * b * c) / 60],
              ["Desarrollo", d],
            ]
          : [
              ["Puesta en marcha", a],
              ["Gastos fijos por año", 12 * b],
              ["Comisiones por año", 12 * c],
              ["Total del primer año",a+12*(b+c)],
            ];
  const largest = Math.max(1, ...breakdown.map(([, v]) => Math.abs(v)));
  const result = ai
    ? net > 0
      ? money(net) + " por mes · Recupero en " + Math.ceil(d / net) + " meses"
      : "El ahorro no cubre la operación"
    : ads
      ? e > 0
        ? a * e <= d + goal
          ? "El margen no alcanza para cubrir honorarios, ganancia deseada y anuncios. Probá con más ventas o un margen mayor."
          : "Pauta máxima para " +
            e +
            " ventas · " +
            money(Math.max(0, a * e - d - goal)) +
            " · Tope por clic " +
            money((limit * c) / 100 / e)
        : "Ingresá al menos una venta"
      : industrial
        ? money((a * b * c) / 60) +
          " de carga interna · " +
          ((a * b) / 60).toLocaleString("es-AR", { maximumFractionDigits: 1 }) +
          " h" +
          (d > 0 ? " · Total con desarrollo " + money(d + (a * b * c) / 60) : " · Falta sumar el desarrollo")
        : compare
          ? "WooCommerce " +
            money(a + 12 * b) +
            " · Tiendanube " +
            money(c + 12 * d) +
            (a + 12 * b === c + 12 * d
              ? " · Mismo costo anual"
              : " · Diferencia anual " + money(Math.abs(a + 12 * b - c - 12 * d)))
          : money(a + 12 * (b + c)) + " el primer año";
  return (
    <>
      {ai || ads ? (
        <div>
          {(ai
            ? ["Poco volumen", "Volumen medio", "Alto volumen"]
            : ["Instalaciones", "Reparaciones", "Proyectos"]
          ).map((t, i) => (
            <button
              type="button"
              key={t}
              aria-pressed={pick === i}
              onClick={() => {
                select(i);
                change([]);
              }}
            >
              {t}
            </button>
          ))}
        </div>
      ) : null}
      {compare && (
        <p>
          Ejemplo ficticio en pesos, no son tarifas de las plataformas. Reemplazá los valores con tus
          propuestas, incluyendo comisiones y soporte.
        </p>
      )}
      <div className={s.fields}>
        {fields.map(([label], i) => (
          <label key={i}>
            {compare && i === 1
              ? "WooCommerce · Mensual ($)"
              : compare && i === 3
                ? "Tiendanube · Mensual ($)"
                : label}
            <input
              type="number"
              min={0}
              step="any"
              value={values[i]}
              onChange={(event) => change(values.map((v, n) => (i === n ? event.target.value : v)))}
            />
          </label>
        ))}
      </div>
      <output>
        {!ok
          ? "Revisá los importes y porcentajes."
          : ads && (!b || !c)
            ? "Con una tasa de cero no hay ventas."
            : result}
      </output>
      {ok && (!ads || (b > 0 && c > 0)) && (
        <figure style={{ margin: "24px 0" }} aria-label="Comparación en pesos">
          {breakdown.map(([name, v]) => (
            <div key={name} style={{ marginTop: 14, fontSize: 15 }}>
              {name} · <b>{money(v)}</b>
              <div style={{ marginTop: 5, height: 6, background: "#8884" }}>
                <div
                  className="guide-volume" style={{
                    height: 6,
                    width: (Math.abs(v) / largest) * 100 + "%",
                    background: v < 0 ? "#d33918" : "#f76a20",
                  }}
                />
              </div>
            </div>
          ))}
        </figure>
      )}
      {compare && ok && <label>¿Qué pesa más en tu decisión?
        <select value={priority} onChange={ev=>selectPriority(+ev.target.value)}>
         <option value="0">Costo del primer año</option>
         <option value="1">Reglas comerciales a medida</option>
         <option value="2">Delegar el mantenimiento</option>
        </select>
        <output>{priority===0?(a+12*b===c+12*d?"El costo anual coincide. Compará soporte e integraciones.":(a+12*b<c+12*d?"WooCommerce":"Tiendanube")+" cuesta menos el primer año con tus importes. Revisá también el segundo año."):priority===1?"Evaluá WooCommerce y probá tus reglas de precio con un pedido real antes de elegir.":"Pedí una propuesta de mantenimiento de WooCommerce que detalle actualizaciones, copias y pruebas de pago."}</output>
      </label>}
      {ads&&ok&&b>0&&e>0&&<figure className="guide-rates">
        <figcaption>Cuánto podrías pagar por clic si cambia la tasa de consulta</figcaption>
        {[.5,1,1.5].map(n=><div key={n}>{Number(Math.min(100,c*n).toFixed(2))}%<meter min="0" max={Math.max(1,Math.min(100,c*1.5))} value={Math.min(100,c*n)} aria-label="Visitas que consultan"/><b>{money(limit*Math.min(100,c*n)/100/e)}</b></div>)}
      </figure>}
      {industrial&&<details><summary>Qué comparar en cada presupuesto</summary><p>Institucional · Servicios, trabajos y contacto.</p><p>Catálogo · Sumá las horas de preparación de fichas, filtros y planos.</p><p>Portal integrado · Incluí sincronización de stock, accesos por cliente y mantenimiento.</p></details>}
      {industrial && (
        <label>
          Extra por contratar la carga ($)
          <input type="number" min="0" value={amount} onChange={(ev) => save(ev.target.value)} />
          {ok && amount !== "" && +amount >= 0 && (
            <span>
              {(a * b * c) / 60 === +amount
                ? "Ambas opciones cuestan lo mismo."
                : "Diferencia a favor de " +
                  ((a * b * c) / 60 > +amount ? "tercerizar" : "hacerlo internamente") +
                  " · " +
                  money(Math.abs((a * b * c) / 60 - Number(amount)))}
            </span>
          )}
        </label>
      )}
      {ads && (
        <small>
          El tope reserva la ganancia que indicaste antes de impuestos y otros gastos. Si elegís cero, muestra
          el punto de equilibrio.
        </small>
      )}
    </>
  );
}
export default function GuidePractice({ id }: { id: string }) {
  const [open, toggle] = useState(false),
    [pick, set] = useState(0);
  const demo = sector[id as keyof typeof sector],
    steps = examples[id];
  useEffect(() => {
    const show = () => {
      const el = document.querySelector<HTMLDetailsElement>("details#practica");
      if (location.hash === "#practica" && el) el.open = true;
    };
    show();
    window.addEventListener("hashchange", show);
    const link = document.querySelector('.guide-lead a[href="#practica"]');
    link?.addEventListener("click", show);
    return () => {
      window.removeEventListener("hashchange", show);
      link?.removeEventListener("click", show);
    };
  }, []);
  return (
    <details id="practica" style={{scrollMarginTop:100}} data-practice="" className={s.practice} onToggle={(e) => toggle(e.currentTarget.open)}>
      <link rel="stylesheet" precedence="guide" href={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/guide-practice.css"}/>
      <summary>{demo?.[1] ?? (steps ? "Ver un ejemplo paso a paso" : "Hacé la cuenta con tus datos")}</summary>
      <small>Ejemplo ilustrativo · Los datos quedan en tu navegador</small>
      {demo ? (
        open && (
          <div className={s.lab}>
            <Demo slug={demo[0]} />
          </div>
        )
      ) : steps ? (
        <>
          <div className="guide-timeline" data-count={steps.length}>
            {steps.map(([label], i) => (
              <button key={label} type="button" aria-pressed={i === pick} onClick={() => set(i)}>
                {label}
              </button>
            ))}
          </div>
          <output className="guide-readout" aria-live="polite">{steps[pick][1]}</output>
          {id==="catalogo-tecnico-web-o-pdf"&&<details><summary>Comparar ambas versiones</summary>{steps.map(([label,copy])=><p key={label}><b>{label}</b> · {copy}</p>)}</details>}
        </>
      ) : (
        <Estimate id={id} />
      )}
      {open && <GuideKit id={id} />}
    </details>
  );
}
