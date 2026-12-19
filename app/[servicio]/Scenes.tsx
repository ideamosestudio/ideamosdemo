"use client";
import a from "./comparison.module.css";
import Opportunity from "./Opportunity";
import ServiceIcon from "../../components/ServiceIcon";
import MedicalIcon from "../../components/MedicalIcon";
import ModelView from "../../components/ModelView";
import { useState, useEffect } from "react";
import s from "./scenes.module.css";
import agenda from "./agenda.module.css";
const propertyPhoto=(name:string)=>(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/seleccion/"+name+".webp";
const src = (file: string) => (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/media/servicios/" + file + ".webp";
export function Tabs({
  items,
  index,
  onPick,
  label,
}: {
  items: readonly string[];
  index: number;
  onPick: (i: number) => void;
  label: string;
}) {
  return (
    <div className={s.tabs} role="group" aria-label={label}>
      {items.map((item, i) => (
        <button key={item} aria-pressed={index === i} onClick={() => onPick(i)}>
          {item}
        </button>
      ))}
    </div>
  );
}
export function Store() {
  const [price,edit]=useState("85000"),[paid,credit]=useState(false);
  const [qty, quantity] = useState(1),
    [variant, v] = useState(0),
    [size, z] = useState(1),
    [step, go] = useState(0),
    [ship, h] = useState(0),
    [pay, p] = useState(0);
  const [promo,apply]=useState(false);
  const stock=[[4,8,5,3],[7,6,3,9]][variant][size];
  const ready=Number.isInteger(+price)&&+price>0&&+price<=100000000;
  return (
    <div className={s.store}>
      <ModelView color={variant} />
      <img
        key={variant}
        className={s.shoe}
        src={src(variant ? "running-coral" : "running-arena")}
        alt={variant ? "Zapatilla coral con suela negra" : "Zapatilla arena con detalles en naranja"}
        loading="lazy"
      />
      <strong>
        Running · {variant ? "Coral" : "Arena"} · {38 + size}
      </strong>
      {!step ? (
        <>
          <Tabs items={["Arena", "Coral"]} index={variant} onPick={v} label="Modelo" />
          <Tabs items={["38", "39", "40", "41"]} index={size} onPick={z} label="Talle" />
          <output>{stock} pares disponibles · Depósito central</output>
        </>
      ) : step === 1 ? (
        <>
          <Tabs
            items={["1 par", "2 pares", "3 pares"]}
            index={qty - 1}
            onPick={(i) => quantity(i + 1)}
            label="Cantidad"
          />
          <Tabs items={["Retiro", "Envío + $5.000"]} index={ship} onPick={h} label="Entrega" />
          <Tabs items={["Tarjeta", "Transferencia"]} index={pay} onPick={p} label="Pago" />
          <button type="button" aria-pressed={promo} onClick={()=>apply(!promo)}>{promo?"Quitar descuento":"Probar cupón del 10 %"}</button>
        </>
      ) : (
        <span>
          Pedido simulado · {qty} × {variant ? "Coral" : "Arena"} · Talle {38 + size} ·{" "}
          {ship ? "Envío" : "Retiro"} · {pay ? "Transferencia" : "Tarjeta"} · Sin cobro
        </span>
      )}
      {step===2&&<div className={s.inventory}>
      <span>{paid?(ship?"Preparar envío a domicilio":"Preparar para retirar en tienda"):"Esperar el pago antes de entregar"}</span>
      <b>Vista de administración · Demo</b>
      <output>{paid?"Pago acreditado · "+(stock-qty)+" pares en depósito":"Pago pendiente · "+stock+" pares en depósito"} · {paid?0:qty} reservados · {stock-qty} disponibles</output>
      <button onClick={()=>credit(!paid)}>{paid?"Volver a pendiente":"Simular pago acreditado"}</button></div>}
      {!step&&<details className={s.inventory}><summary>Probar un cambio de precio</summary><label>Precio por par ($)<input type="number" min="1" step="1" max="100000000" value={price} onChange={e=>edit(e.target.value)}/></label>
      {!ready&&<span>Ingresá un precio entero entre $1 y $100.000.000.</span>}</details>}
      {step>0&&<output aria-live="polite">{qty} × ${(+price).toLocaleString("es-AR")} · Descuento ${promo?Math.round(qty*(+price)/10).toLocaleString("es-AR"):0} · Envío ${ship?"5.000":"0"}</output>}
      <button disabled={!ready}
        onClick={() => {
          if(!ready)return;
          credit(false);
          go((step + 1) % 3);
          if (step === 2) {
            apply(false);
            quantity(1);
            h(0);
            p(0);
          }
        }}
      >
        {["Agregar al carrito", "Finalizar demo", "Volver a probar"][step]} · $
        {ready?(qty * +price + ship * 5000 - (promo?Math.round(qty*(+price)/10):0)).toLocaleString("es-AR"):"—"}
      </button>
    </div>
  );
}
function Plan() {
  return (
    <svg
      viewBox="0 0 380 260"
      className={s.plan}
      role="img"
      aria-label="Plano ilustrativo de una casa con tres dormitorios, cocina, estar y jardín"
    >
      <rect width="380" height="260" fill="#171718" />
      <g stroke="#eee" strokeWidth="3" fill="none">
        <path d="M24 22H356V235H24ZM24 96H62M84 96H168M192 96H276M299 96H356M130 22V96M240 22V96M238 96V138M238 158V184M24 184H142M178 184H356" />
      </g>
      <g stroke="#aaa" fill="none">
        <path d="M36 31h42v30H36zM144 31h42v30h-42zM251 31h42v30h-42zM46 116h72v12H46zM342 105v63h-14v-63z" />
      </g>
      <g fill="#fff" fontSize="12">
        <text x="37" y="81">
          Dormitorio 1
        </text>
        <text x="143" y="81">
          Dormitorio 2
        </text>
        <text x="251" y="81">
          Dormitorio 3
        </text>
        <text x="76" y="155">
          Estar comedor
        </text>
        <text x="259" y="147">
          Cocina
        </text>
        <text x="167" y="216" fill="#ff9054">
          Jardín
        </text>
      </g>
    </svg>
  );
}
export function Property() {
  const [pic, pick] = useState(0),
    [visit, set] = useState(false),
    [slot, time] = useState(0);
  const [listing,publish]=useState(0);
  const [owner,sell]=useState(false),[zone,area]=useState("Palermo"),[surface,measure]=useState("75");
  if(owner)return <div className={s.property}>
    <div className={s.frame}><img src={propertyPhoto("edificio")} alt="Fachada de un edificio de ejemplo" loading="lazy"/></div>
    <div className={s.listing}>
      <small>Ejemplo para propietarios</small><strong>Quiero tasar mi departamento</strong>
      <label>Barrio<select value={zone} onChange={e=>area(e.target.value)}><option>Palermo</option><option>Caballito</option><option>Belgrano</option></select></label>
      <label>Superficie cubierta (m²)<input type="number" min="1" max="9999" value={surface} onChange={e=>measure(e.target.value)}/></label>
      <output>{+surface>0&&+surface<=9999?"Quiero vender un departamento de "+surface+" m² en "+zone+". ¿Cuándo podrían venir a tasarlo?":"Ingresá una superficie entre 1 y 9999 m²."}</output>
      <small>Vista previa para el asesor. No se envía nada.</small>
      <button onClick={()=>sell(false)}>Volver a la ficha</button>
    </div></div>
  const names = ["Fachada", "Living", "Comedor", "Plano"];
  return (
    <div className={s.property} data-gallery={pic}>
      <div className={s.frame}>
        {pic === 3 ? (
          <Plan />
        ) : (
          <img
            key={pic}
            src={propertyPhoto(["frente", "sala", "comedor"][pic])}
            alt={names[pic] + " de referencia"}
            loading="lazy"
          />
        )}
      </div>
      <div className={s.listing}>
        <Tabs label="Galería ilustrativa" items={names} index={pic} onPick={pick} />
        <button onClick={()=>sell(true)}>Probar una solicitud de tasación</button>
        <small>Propiedad ficticia · Imágenes ilustrativas</small>
        <strong>Casa con jardín</strong>
        <span>Palermo · 4 ambientes · 186 m²</span>
        <span aria-live="polite">{["Venta · USD 295.000","Nuevo precio · USD 282.000","Reservada · Visitas suspendidas","Retirada del buscador · Enlace archivado"][listing]} · Ref. P–106</span>
        <details className={s.inventory}><summary>Simular una actualización desde el CRM</summary>
          <Tabs label="Estado en el CRM" items={["Publicada","Rebaja","Reserva","Baja"]} index={listing} onPick={i=>{publish(i);set(false)}}/>
          <p>Ejemplo de sincronización. Las opciones dependen de los permisos de tu cuenta.</p>
        </details>
        {visit && (
          <>
            <Tabs label="Horario de visita" items={["Mañana", "Tarde"]} index={slot} onPick={time} />
            <span aria-live="polite">
              “Quiero visitar la casa de Palermo, ref. P–106, por la {slot ? "tarde" : "mañana"}”. Simulación sin envío. El asesor recibe la referencia P–106 y la franja elegida junto al mensaje.
            </span>
          </>
        )}
        {listing<2?<button aria-expanded={visit} onClick={() => set(!visit)}>
          {visit ? "Volver a la ficha" : "Simular una visita"}
        </button>:<button onClick={()=>publish(0)}>Volver al ejemplo disponible</button>}
      </div>
    </div>
  );
}
const workflows = [
  [
    "Ventas",
    "Necesito 12 cajas de embalaje en Rosario para el lunes.",
    "WhatsApp",
    "12 cajas de embalaje · Rosario · Lunes. Tarifa de prueba por unidad $3.500.",
    "Borrador · Las 12 cajas suman $42.000. ¿Me pasás la dirección para cotizar el envío?",
    "Ventas · Validar stock y sumar el flete al presupuesto de $42.000. Sin enviar.",
  ],
  [
    "Administración",
    "Te adjunto la factura 148 por $86.000. Vence el 12 de mayo.",
    "Documento",
    "Factura 148 · $86.000",
    "Vencimiento 12/05. Falta validar el proveedor.",
    "Comparar con la orden de compra.",
  ],
  [
    "Pedido incompleto",
    "Mandame lo mismo del jueves.",
    "WhatsApp",
    "Faltan la referencia del pedido y la cantidad. La orden queda en espera.",
    "Borrador · ¿Me pasás el número de pedido y me confirmás cuántas unidades necesitás?",
    "Ventas comprueba la referencia con el cliente. Hasta entonces no se reserva mercadería.",
  ],
  [
    "Soporte",
    "No puedo seguir el envío 713. ¿Ya salió?",
    "Correo",
    "Pedido 713 · Seguimiento",
    "El estado requiere consultar el sistema.",
    "Derivar a logística antes de responder.",
  ],
  [
    "Operaciones",
    "Llegaron 48 unidades y el remito indica 50.",
    "Remito",
    "Entrega parcial · Diferencia de dos unidades. El ingreso queda en revisión.",
    "Borrador para compras · ¿Confirmás si queda un envío pendiente?",
    "Depósito · Contar de nuevo antes de actualizar el saldo. Sin cambios automáticos.",
  ],
];
function TypeLine({ text }: { text: string }) {
  const [n, set] = useState(text.length);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) return;
    let i = 0;
    const timer = setInterval(() => {
      set(++i);
      if (i >= text.length) clearInterval(timer);
    }, 36);
    return () => clearInterval(timer);
  }, [text]);
  return (
    <div className={s.type} aria-label={text}>
      <span aria-hidden="true">
        {text.slice(0, n)}
        <i />
      </span>
    </div>
  );
}
export function Intelligence() {
  const [area, pick] = useState(0),
    [step, go] = useState(0);
  const [quantity, adjust] = useState(12);
  const [, original, input, ...raw] = workflows[area];
  const format = (v: string) =>
    area
      ? v
      : v.replace("12 cajas", quantity + " cajas").replace("42.000", (quantity * 3500).toLocaleString("es-AR"));
  const message = format(original),
    results = raw.map(format);
  return (
    <div className={s.ai}>
      <progress className={s.flowProgress} max={4} value={step + 1} aria-label="Etapa de la simulación" />
      <Tabs
        label="Área"
        items={workflows.map((a) => a[0])}
        index={area}
        onPick={(i) => {
          pick(i);
          go(0);
        }}
      />
      <div aria-hidden="true">
        <TypeLine key={message} text={message} />
      </div>
      <span className={s.readable}>{message}</span>
      {area === 0 && step === 0 && (
        <label className={s.units}>
          Cantidad de cajas{" "}
          <select value={quantity} onChange={(e) => adjust(+e.target.value)}>
            {[6, 12, 24, 48].map((n) => (
              <option key={n}>{n}</option>
            ))}
          </select>
        </label>
      )}
      <div className={s.network}>
        {[input, "IA", "Revisión", "Sistema"].map((node, i) => (
          <div key={node} data-lit={i <= step}>
            <i>
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.7"
              >
                <path
                  d={
                    [
                      "M3 4h18v13H9l-6 4z M7 9h10 M7 13h6",
                      "M10 3Q10 11 2 12Q10 13 10 21Q11 13 19 12Q11 11 10 3Z M19 2v6 M16 5h6",
                      "M20 12a8 8 0 1 1-6-8 M8 11l4 4 9-11",
                      "M3 4h18v16H3z M3 9h18 M9 9v11",
                    ][i]
                  }
                />
              </svg>
            </i>
            {node}
          </div>
        ))}
      </div>
      <div aria-live="polite" key={area + "-" + step} className={s.result}>
        {step ? results[step - 1] : "Elegí un área y seguí el mensaje."}
      </div>
      <button onClick={() => go((step + 1) % 4)}>
        {["Ordenar el mensaje", "Revisar borrador", "Ver próxima tarea", "Volver al original"][step]}{" "}

      </button>
    </div>
  );
}
export function Curve({ values, label }: { values: number[]; label: string }) {
  const points = values
    .map((v, i) => [(i * 300) / (values.length - 1), 84 - (v * 76) / Math.max(1, ...values)].join(","))
    .join(" ");
  return (
    <svg
      className={s.curve}
      key={points}
      viewBox="-5 0 310 94"
      role="img"
      aria-label={label + " · " + values.join(", ")}
    >
      <path d="M0 8H300M0 46H300M0 84H300" stroke="currentColor" opacity=".14" />
      <polygon points={"0,84 " + points + " 300,84"} fill="#ff681d24" />
      <polyline points={points} stroke="#ff681d" strokeWidth="3" strokeLinejoin="round" fill="none" />
      {points.split(" ").map((xy, i) => (
        <circle key={i} cx={xy.split(",")[0]} cy={xy.split(",")[1]} r="4" fill="#ff681d" />
      ))}
    </svg>
  );
}
export function Calendar({single=false}:{single?:boolean}) {
  const [clinic,mode]=useState(single?0:1);
  const [type, pick] = useState(0),
    [day, date] = useState(0),
    [slot, set] = useState(""),
    [confirmed, confirm] = useState(false),
    [doctor, assign] = useState(0);
  const rows = [
    ["Medicina familiar", "Belgrano", "09:30", "11:00"],
    ["Cardiología", "Caballito", "14:00", "16:30"],
    ["Dermatología", "Belgrano", "10:15", "12:30"],
  ];
  const names=[["Dra. Acosta","Dr. Varela"],["Dr. Luna","Dra. Lagos"],["Dra. Sáenz","Dr. Palacio"]];
  const [coverage,filter]=useState(0);
  const [branch,chooseBranch]=useState(0)
  const [name, main, ...first] = rows[type];
  const zone=branch?"Recoleta":main;
  const slots = branch ? (doctor?["16:00","18:30"]:["08:30","13:45"]):doctor ? ["15:15", "17:45"] : first;
  return (
    <div className={agenda.book}>
      <div className={agenda.title}>
        <MedicalIcon name="appointment" size={44}/>
        <div><small>Agenda de ejemplo</small><strong>Elegí tu turno</strong></div>
      </div>
      <Tabs items={["Consultorio","Clínica"]} label="Tipo de atención" index={clinic} onPick={i=>{mode(i);pick(0);filter(0);assign(0);chooseBranch(0);confirm(false);set("")}}/>
      {clinic===1&&<div className={agenda.filters}>
      <label>
        Especialidad
        <select
          value={type}
          onChange={(e) => {
            assign(coverage===2?1:0);
            confirm(false);
            pick(+e.target.value);
            set("");
          }}
        >
          {rows.map(([n], i) => (
            <option key={n} value={i}>
              {n}
            </option>
          ))}
        </select>
      </label>
      <label>
        Atención
        <select value={coverage} onChange={e=>{filter(+e.target.value);assign(+e.target.value===2?1:0);set("");confirm(false)}}>
          <option value="0">Particular</option><option value="1">Plan A · Ejemplo</option><option value="2">Plan B · Ejemplo</option>
        </select></label><label>
        Profesional
        <select
          value={doctor}
          onChange={(e) => {
            assign(+e.target.value);
            set("");
            confirm(false);
          }}
        >
          {names[type].map((v, i) => coverage&&i!==coverage-1?null:(
            <option value={i} key={v}>
              {v}
            </option>
          ))}
        </select>
      </label>
      <label>Sede<select value={branch} onChange={e=>{chooseBranch(+e.target.value);set("");confirm(false)}}><option value="0">{main}</option><option value="1">Recoleta</option></select></label>
      </div>}
      <div className={agenda.profile}>
        <div aria-hidden="true">{names[type][doctor].split(" ")[1][0]}</div>
        <div><b>{names[type][doctor]}</b><span>{name} · {zone}</span></div>
      </div>
      <strong>Abril de 2027</strong>
      <div className={agenda.week} role="group" aria-label="Día disponible">
        {["Lun","Mar","Mié","Jue","Vie"].map((label,i)=>
          <button type="button" key={label} aria-pressed={day===i} onClick={()=>{confirm(false);date(i);set("")}}>
            {label}<b>{i+5}</b>
          </button>)}
      </div>
      <strong className={agenda.hour}><MedicalIcon name="time" size={28}/>Horarios disponibles</strong>
      <Tabs
        label="Horario"
        items={slots}
        index={slots.indexOf(slot)}
        onPick={(i) => {
          confirm(false);
          set(slots[i]);
        }}
      />
      <output className={agenda.ticket} data-ready={confirmed} aria-live="polite">
        {slot?<><small>{confirmed?"Confirmado en la demo":"Solicitud para recepción"}</small>
          <b>{day+5} de abril · {slot} h</b>
          <span>{names[type][doctor]} · {zone} · {["Particular","Plan A","Plan B"][coverage]}</span>
          {!confirmed&&<span>Recepción confirma la disponibilidad.</span>}</>:"Elegí un horario para ver qué recibe tu equipo."}
      </output>
      {slot && (
        <button
          onClick={() => {
            if (confirmed) set("");
            confirm(!confirmed);
          }}
        >
          {confirmed ? "Elegir otro turno" : "Confirmar turno de prueba"}
        </button>
      )}
      <p>Es una simulación. No se reserva un turno real.</p>
    </div>
  );
}
export function SeoCheck() {
  const [value, set] = useState(""),
    [mode, pick] = useState(0);
  let url: URL | undefined;
  try {
    const u = new URL(value.includes("://") ? value : "https://" + value);
    if (
      /^https?:$/.test(u.protocol) &&
      u.hostname.includes(".") &&
      !u.username &&
      !u.password &&
      !u.search &&
      !u.hash &&
      /[a-z]$/i.test(u.hostname)
    )
      url = u;
  } catch {}
  const data = [
    [120, 150, 170, 155, 210, 242],
    [120, 155, 182, 173, 134, 117],
  ][mode];
  return (
    <div className={s.seo}>
      <details>
        <summary>Probar la velocidad de mi web</summary>
      <label>
        Dirección pública de la página
        <input
          type="url"
          placeholder="https://tuempresa.com.ar"
          value={value}
          onChange={(e) => set(e.target.value.trim())}
        />
      </label>
      {value && !url && <p>Ingresá una URL pública sin parámetros ni credenciales.</p>}
      {url && (
        <>
          <p>
            {url.protocol === "https:"
              ? "Usa una dirección HTTPS."
              : "La dirección empieza con HTTP. Verificá si redirige a HTTPS."}{" "}
            {url.pathname === "/"
              ? "Estás evaluando la portada. Probá también una página de servicio."
              : "Revisá que el título responda a la búsqueda de esa página."}
          </p>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href={"https://pagespeed.web.dev/analysis?url=" + encodeURIComponent(url.href)}
          >
            Analizar en Google PageSpeed
          </a>
          <p>
            Al abrir el informe compartís esa URL con Google para evaluar rendimiento, accesibilidad y SEO
            técnico.
          </p>
        </>
      )}
      </details>
      <details>
        <summary>¿Qué pasa si cambian las visitas?</summary>
        <Tabs label="Tráfico orgánico" index={mode} onPick={pick} items={["Crecimiento", "Caída"]} />
        <Curve label="Clics por mes" values={data} />
        <p><b>Ejemplo de seis meses · {data[0]} a {data[5]} clics por mes</b></p>
        <p>{mode ? "Los clics bajaron desde el tercer mes. Revisá en Search Console qué búsquedas perdieron visitas y si Google muestra otra página." : "Los clics se duplicaron. Compará cuántos pedidos de presupuesto recibiste en esos meses para saber si el crecimiento te trajo clientes potenciales."}</p>
      </details>
    </div>
  );
}
const scenarios = {
 seo:[
  ["En mi zona","Cerrajero en Caballito","Coordinamos tu ficha de Google y tu web para que quien busca en tu barrio vea horarios, cobertura y cómo llamarte.","Búsqueda local"],
  ["Por servicio","Cambio de cerradura blindada","Creamos una página para cada servicio con demanda. El cliente llega a lo que necesita y puede pedir precio sin recorrer todo el sitio.","Búsqueda específica"],
  ["Ya recibo visitas","¿Qué búsqueda trae consultas?","Cruzamos las páginas que ganan clics en Search Console con los contactos registrados en Analytics. Priorizamos las que atraen posibles clientes.","Medición mensual"]
 ],
 woocommerce:[
  ["Vendo al público","Elegí cómo cobrar","WooCommerce no te cobra un porcentaje de la venta por elegir otra pasarela. Podés comparar medios de pago según sus tarifas y plazos de acreditación.","Venta directa"],
  ["Vendo al por mayor","Dos precios, una tienda","Con WooCommerce podemos combinar listas por cliente, mínimos por marca y pedidos por caja. Tu equipo evita recalcular cada presupuesto.","Venta mayorista"],
  ["Tengo local y tienda","Un solo inventario","Con WooCommerce podemos programar la conexión con tu sistema si permite intercambiar datos. Cuando vendés el último par en el local, deja de ofrecerse online.","Integración"]
 ],
 ia:[
  ["Leer pedidos","12 cajas para el viernes","El asistente identifica producto, cantidad y fecha en el mensaje. Si falta el destino, prepara una pregunta en vez de inventarlo.","Ejemplo de pedido"],
  ["Preparar respuestas","Falta la dirección","Tu equipo recibe un borrador para completar el pedido. Una persona valida precio y disponibilidad antes de enviarlo.","Revisión humana"],
  ["Cargar al sistema","Listo para registrar","Con los datos confirmados, conectamos el pedido con tu sistema si admite la integración. Los casos ambiguos quedan para revisión.","Registro del pedido"]
 ],
 sistemas:[
  ["Trabajo en planillas","¿Cuál es la última versión?","Reunimos el pedido, su precio y el estado de entrega en una ficha. Ventas y depósito consultan la misma información.","Orden de venta"],
  ["Ya tengo un sistema","Stock sin doble carga","Primero probamos si se puede consultar el stock desde tu sistema actual. Así evitás reemplazar lo que ya funciona.","Conexión con depósito"],
  ["Tengo varios equipos","Un pedido, tres responsables","Ventas confirma, depósito prepara y despacho registra la entrega. Cada persona ve qué tiene pendiente y quién hizo el último cambio.","Seguimiento"]
 ],
 inmobiliarias:[
  ["Solo uso portales","De la publicación a la visita","Armamos una ficha por propiedad con fotos, precio y ubicación aproximada. Cada consulta llega con la referencia del aviso.","Captación de compradores"],
  ["Tengo web propia","Una sola carga","Revisamos cómo actualizar precio, fotos y disponibilidad desde tu sistema para evitar que te consulten por propiedades ya reservadas.","Cartera actualizada"],
  ["Quiero captar dueños","La primera tasación","El propietario indica barrio, superficie y tipo de inmueble. Tu asesor coordina la visita sin publicar la dirección.","Captación de propietarios"]
 ],
 ads:[
  ["Sin filtrar","$50.000 por consulta útil","Con $400.000 de pauta recibís 20 mensajes, pero 12 llegan de zonas que no atendés. Solo 8 son oportunidades.","Simulación · 8 de 20"],
  ["Filtrar por zona","$25.000 por consulta útil","Si con la misma inversión conseguís 16 contactos útiles, el costo por oportunidad baja a la mitad. Verificamos la zona de cada pedido.","Simulación · 16 de 20"],
  ["Medir ventas","$100.000 por venta","Si 4 de esos 16 contactos compran, dividí los $400.000 de pauta por 4. Compará ese costo con tu margen y sumá los honorarios.","Simulación · 4 ventas"]
 ]
} as const;
function Appraisal() {
  const [zone, choose] = useState(0),
    [home, set] = useState(0);
  const zones = ["Palermo", "Caballito", "Belgrano"],
    homes = ["Departamento", "Casa", "PH"];
  return (
    <div className={s.appraise}>
      <b>Pedido de tasación · Demo</b>
      <Tabs items={zones} label="Barrio" index={zone} onPick={choose} />
      <Tabs items={homes} label="Tipo de inmueble" index={home} onPick={set} />
      <output>
        “Quiero tasar mi {homes[home] === "PH" ? "PH" : homes[home].toLowerCase()} en {zones[zone]}. ¿Cuándo
        podrían visitarme?”
      </output>
    </div>
  );
}
export function Compare({kind,scope,cost,compare,action,extra}:{kind:keyof typeof scenarios;scope:string;cost:string;compare:string;action:string;extra:React.ReactNode}) {
 const [i,pick]=useState(0);
 const options=scenarios[kind];
 const [,title,detail,caption]=options[i];
 const symbols={seo:"search",woocommerce:"shop",ia:"flow",sistemas:"layers",inmobiliarias:"home",ads:"chart"} as const;
 return <div className={a.layout} data-shop-compare={kind==="woocommerce"||undefined}>
   <div className={a.pick}>
    <small><ServiceIcon name={symbols[kind]}/>Antes de invertir</small>
    <h2>{scope}</h2>
    {kind==="woocommerce"&&<p className={a.position}>En Ideamos no trabajamos con Tiendanube. Elegimos WooCommerce porque podemos modificar el código de tu tienda y alojarla donde prefieras. Elegí cómo vendés para comparar.</p>}
    <div role="group" aria-label={scope}>
     {options.map(([label],j)=><button type="button" key={label} aria-controls="respuesta-inversion" aria-pressed={i===j} onClick={()=>pick(j)}>
       {kind==="woocommerce"&&<ServiceIcon name={(["shop","layers","flow"] as const)[j]} size={32}/>}
       {label}<span aria-hidden="true">{i===j&&<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m3 10 5 5 9-10"/></svg>}</span>
     </button>)}
    </div>
    {kind==="seo"&&<Opportunity/>}
   </div>
   <div className={a.panel} id="respuesta-inversion">
    <div className={a.visual} data-parallax-zone="">
      <button className={a.launch} type="button" aria-haspopup="dialog" onClick={()=>{
        const demo=document.querySelector<HTMLDialogElement>("header dialog[data-demo="+kind+"]");
        if(demo&&!demo.open)demo.showModal();
      }}>
        <svg width="17" height="17" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 7V2h5m6 0h5v5M2 13v5h5m6 0h5v-5"/></svg>
        {{seo:"Probar búsqueda",ia:"Simular pedido",sistemas:"Probar sistema",woocommerce:"Probar compra",inmobiliarias:"Recorrer propiedad",ads:"Explorar anuncio"}[kind]}
      </button>
      <img data-pan="" loading="lazy" alt="" width="554" height="458" src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+(kind==="ads"?"/media/portadas/escena-ads.webp":"/media/seleccion/"+kind+".webp")}/>
      <span>{caption}</span>
      <div className={a.meter} aria-hidden="true">{options.map(([label],j)=><i key={label} data-on={i===j}/>)}</div>
    </div>
    <div className={a.info}>
     <div aria-live="polite" aria-atomic="true"><div key={i} className={a.answer}>
       <h3>{title}</h3>
       {kind==="woocommerce"?<div className={a.wooBenefit}><strong>WooCommerce</strong><p>{detail}</p></div>:<p>{detail}</p>}
       {kind==="woocommerce"&&<div className={a.contrast}>
        <strong>En Tiendanube</strong>
        <p>{[
         "Con Pago Nube se bonifica el cargo por transacción de la plataforma. Con otros medios puede sumarse a la tarifa de cobro, según el plan.",
         "La cantidad de listas mayoristas depende del plan. Revisá si incluye todas las que usás y cómo aplica tus mínimos de compra.",
         "El alojamiento viene incluido. Para sincronizar tu local, verificá si hay una aplicación compatible o si su API permite la integración que necesitás."
        ][i]}</p>
       </div>}
       {kind==="ads"&&<div className={a.dots} aria-hidden="true">{Array.from({length:20},(_,j)=><i key={j} data-on={j<[8,16,4][i]}/>)}</div>}
     </div></div>
     {kind==="inmobiliarias"&&i===2&&<Appraisal/>}
     <details><summary>Inversión y plazos</summary><p>{compare}</p><p>{cost}</p>
      {kind==="woocommerce"&&<p>Ideamos no cobra comisión por venta. Para comparar el costo total, sumá alojamiento, mantenimiento y licencias en WooCommerce. En Tiendanube, sumá el plan, las aplicaciones y los cargos por operación que correspondan. Incluí las tarifas del medio de pago en ambos casos.</p>}
      {kind==="inmobiliarias"&&<p>Si usás Tokko Broker, verificamos el acceso y probamos cómo se refleja una baja antes de sincronizar tu cartera.</p>}
      {extra}
     </details>
     <a className={a.action} href="#propuesta-inicial">{action}</a>
    </div>
   </div>
 </div>
}
