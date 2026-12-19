"use client";
import {useCampaign} from "./CampaignScope";
import Studio from "../../components/studio/Studio";
import {BreakEven} from "./Campaign";
import ctaStyle from "./campaign.module.css";
import ServiceIcon from "../../components/ServiceIcon";
import {signal} from "../../lib/measurement";
import {Resources} from "./CampaignPanels";
import panels from "./campaignPanels.module.css";
import Decision from "./Decision";
import type {Channel} from "../herramientas/Instrument";
import { useEffect, useMemo, useState } from "react";
import { WHATSAPP_NUMBER } from "../../lib/whatsapp";
import ContactLeadForm from "../../components/ContactLeadForm";
import { Calendar, SeoCheck } from "./Scenes";
import { editorial } from "./editorial";
import s from "./lab.module.css";
import "./demo-dock.css";
import p from "./page.module.css";

const money = (n: number) => "$ " + n.toLocaleString("es-AR", { maximumFractionDigits: 2 });
const num = (n: number) => n.toLocaleString("es-AR", { maximumFractionDigits: 1 });
function Options({
  label,
  items,
  value,
  set,
}: {
  label: string;
  items: string[];
  value: number;
  set: (v: number) => void;
}) {
  return (
    <label>
      {label}
      <select value={value} onChange={(e) => set(+e.target.value)}>
        {value < 0 && (
          <option disabled value="-1">
            Elegí una opción
          </option>
        )}
        {items.map((t, i) => (
          <option value={i} key={t}>
            {t}
          </option>
        ))}
      </select>
    </label>
  );
}

const scenarios = {
  woocommerce: {
    title: "¿Cuánto te queda de cada carrito?",
    tag: "Margen por pedido",
    body: "Simulá una venta en pesos. Si absorbés el envío o cambiás la comisión del medio de pago, el resultado también cambia.",
    fields: ["Precio de lista ($)", "Costo del producto ($)", "Comisión (%)", "Envío a tu cargo ($)"],
    initial: [85000, 48000, 6, 5000],
    note: "Margen estimado. Incluí impuestos, devoluciones y gastos proporcionales en otros costos. La comisión se calcula sobre el precio cobrado.",
  },
  ads: {
    title: "¿Qué datos uso para calcularlo?",
    tag: "Simulador de Google Ads",
    body: "Usá el costo promedio por clic de Google Ads. De todas las consultas, ¿qué porcentaje corresponde a clientes que podés atender? Ese es el porcentaje de consultas útiles. El cierre indica cuántas de ellas terminan en una venta.",
    fields: ["Inversión en Google ($)", "Costo por clic ($)", "Clics con consulta (%)", "Consultas útiles (%)"],
    initial: [400000, 2000, 5, 60],
    note: "Escenario ilustrativo en pesos, sin impuestos. Ingresá los honorarios si corresponden. Los resultados son promedios estimados. Una consulta útil todavía no es una venta.",
  },
  ia: {
    title: "¿Cuánto tiempo vuelve a tu equipo?",
    tag: "Prueba de viabilidad",
    body: "Elegí una tarea repetitiva. Contá los minutos que lleva hoy y los que seguirías dedicando a revisar cada resultado, incluidas las correcciones.",
    fields: ["Tareas por semana", "Minutos por tarea hoy", "Minutos con revisión", "Horas de ajuste semanal"],
    initial: [100, 12, 4, 2],
    note: "Estimación semanal. Incluí el tiempo de espera en el que el equipo queda ocupado. Para decidir la inversión también hay que sumar implementación, licencias y consumo.",
  },
};
export function Calculator({ kind,send,initial, campaign=false,onEstimate }: { onEstimate?:(estimate:string)=>void; campaign?:boolean; kind: keyof typeof scenarios } & Channel) {
  const config = scenarios[kind];
  const scope=useCampaign();
  const [raw, saveValues] = useState(() => initial?.slice(0,4)??config.initial.map(String));
  const values=useMemo(()=>campaign&&scope?[scope.spend.replace(",","."),...raw.slice(1)]:raw,[campaign,scope,raw]);
  function set(next:string[]){
    saveValues(next);
    if(campaign)scope?.setSpend(next[0]);
  }
  const [list,b,c,d]=values.map(Number);
  const [cut,discount]=useState("0")
  const a=kind==="woocommerce"?list*(1-Number(cut)/100):list
  const [costs, saveCosts] = useState(initial?.slice(4,6)??(kind === "ads" ? ["80000", "25"] : ["0", "0"]));
  const extra=useMemo(()=>campaign&&scope?[scope.margin.replace(",","."),costs[1]]:costs,[campaign,scope,costs]);
  function change(next:string[]){
    saveCosts(next);
    if(campaign)scope?.setMargin(next[0]);
  }
  const [fees,setFees]=useState(initial?.[6]??"0");
  const management=kind==="ads"?Number(fees):0;
  const [x, y] = extra.map(Number);
  const extraOk =
    extra.every((v) => v.trim() !== "" && Number.isFinite(+v) && +v >= 0 && +v <= 999999999) &&
    (kind !== "ads" || (x >= 0.01 && y <= 100 && fees!=="" && management>=0 && management<=999999999));
  const more =
    kind === "ads"
      ? ["Margen por venta ($)", "Cierre de ventas (%)"]
      : ["Publicidad por venta ($)", "Otros costos por venta ($)"];
  const valid =cut!==""&&+cut>=0&&+cut<=100&&
    values.every(
      (v, i) =>
        v.trim() !== "" &&
        Number.isFinite(+v) &&
        +v >= 0 &&
        +v <= ((kind === "ads" && i >= 2) || (kind === "woocommerce" && i === 2) ? 100 : 999999999) &&
        (!(kind === "ia" && i === 0) || Number.isInteger(+v)),
    ) &&
    (kind !== "ads" || b >= 0.01);
  const clicks = b ? a / b : 0,
    contacts = (clicks * c) / 100,
    qualified = (contacts * d) / 100;
  useEffect(()=>{if(!send)return
  const ok=valid&&extraOk
  const summary=ok?num(qualified)+" consultas útiles · "+num(qualified*y/100)+" ventas estimadas":"Revisá los importes"
  send({values:[...values,...extra,fees],label:"Consultas útiles",value:ok?num(qualified):"—",fraction:ok?c*d/10000:0,detail:ok?num(clicks)+" clics · "+num(contacts)+" consultas · "+num(qualified*y/100)+" ventas":summary,report:ok?[...config.fields.map((q,i)=>q+" · "+values[i]),"Margen por venta · "+money(x),"Cierre · "+y+"%",summary,"Honorarios · "+money(management),"Margen tras pauta y honorarios · "+money(qualified*y*x/100-a-management)].join("\n"):undefined})
  },[send,values,extra,valid,extraOk,qualified,clicks,contacts,c,d,y,x,a,config,fees,management])
  const sales = qualified*y/100;
  const balance=sales*x-a-management;
  useEffect(()=>{
    onEstimate?.(valid&&extraOk&&a>0?
      money(a)+" de pauta mensual, "+money(x)+" de margen por venta. "+(management?"Honorarios estimados de "+money(management)+". ":"Sin incluir honorarios. ")+"Proyección de "+num(sales)+(sales===1?" venta":" ventas")+" al mes.":"");
  },[valid,extraOk,a,x,management,sales,onEstimate]);
  const coverage = valid && extraOk && a+management>0 ? sales*x/(a+management) : 0;
  const coverageLabel = a+management>0 && valid && extraOk
    ? (coverage>=1 ? "100%" : Math.floor(coverage*100)+"%") : "—";
  const profit = a - b - (a * c) / 100 - d - x - y;
  const saved = (a * (b - c)) / 60 - d;
  return (
    <div className={s.card} data-valid={valid&&extraOk}>
      {campaign && <div className={s.readout} role="status">
        <div>
          <span>Costo por venta estimado</span>
          <b>{valid && extraOk && sales>0 ? money(Math.round((a+management)/sales)) : "—"}</b>
          <p>{!valid || !extraOk ? "Revisá los valores ingresados." : !sales ? "Sin ventas para calcular el costo." :
            <>Con <strong>{Math.ceil((a+management)/x)} {Math.ceil((a+management)/x)===1?"venta":"ventas"}</strong> cubrís {management ? "la pauta y los honorarios" : "la pauta"}.</>}</p>
        </div>
        <svg viewBox="0 0 120 120" aria-hidden="true">
          {Array.from({length:48},(_,i)=>{
            const filled=i<Math.round(48*Math.min(1,coverage));
            return <path key={i} transform={"rotate("+(225+i*270/47)+" 60 60)"} d={i%4===0?"M60 4V21":"M60 4V15"} stroke={filled?"#ff792e":"#ffffff45"} strokeWidth="2.8"/>;
          })}
          <text x="60" y="65" textAnchor="middle">{coverageLabel}</text>
          <text x="60" y="83" textAnchor="middle">de la inversión</text>
        </svg>
      </div>}
      <div className={s.parameters}>
      {campaign&&<div className={s.entryTitle}><h3>Tu campaña</h3><button type="button" onClick={()=>{set(initial?.slice(0,4)??config.initial.map(String));change(initial?.slice(4,6)??["80000","25"]);setFees(initial?.[6]??"0")}}>Restablecer</button></div>}
      <small>{campaign?"Ejemplo editable · ARS":kind === "ads" ? "Inversión y consultas" : "Ejemplo editable"}</small>
      <div className={s.fields}>
        {config.fields.map((label, i) => (
          <label key={label}>
            {campaign?["Pauta mensual","Costo por clic","Clics que consultan","Consultas útiles"][i]:label}
            <span className={campaign?s.amount:undefined} data-percent={campaign&&i>=2||undefined}>
            {campaign&&<i>{i<2?"$":"%"}</i>}
            <input
              type="number"
              max={campaign&&i>=2?100:undefined}
              step="any"
              min={kind === "ads" && i === 1 ? "0.01" : "0"}
              value={values[i]}
              inputMode="decimal"
              onChange={(e) => {
                const next = values.slice();
                next[i] = e.target.value;
                set(next);
              }}
            /></span>
          </label>
        ))}
      </div>
      {kind!=="ia"&&<details className={s.costs} open={kind!=="ads" || !extraOk}>
        <summary>{kind==="ads"?"Ajustar costos y cierre":"Costos adicionales y descuentos"}</summary>
      {campaign?<div className={panels.adjust}>
        {[
          ["Honorarios", "Honorarios del mes analizado", fees],
          ["Margen por venta", "Antes de pagar publicidad", extra[0]],
          ["Cierre de ventas", "Consultas útiles que terminan en venta", extra[1]]
        ].map(([name,hint,value],i)=><label key={name}>
          <span>{name}<small>{hint}</small></span>
          <span className={s.amount} data-percent={i===2||undefined}>
            <i>{i===2?"%":"$"}</i>
            <input type="number" min={i===1 ? 0.01 : 0} max={i===2?100:999999999} step="any" value={value} inputMode="decimal"
              onChange={ev=>i===0?setFees(ev.target.value):change(extra.map((v,j)=>i===j+1?ev.target.value:v))}/>
          </span>
        </label>)}
        <div><span>Inversión mensual</span><b>{valid&&extraOk?money(a+management):"—"}</b></div>
      </div>:<>
      {kind==="ads"&&<><label>Honorarios mensuales ($)<input type="number" inputMode="decimal" min="0" step="any" value={fees} onChange={ev=>setFees(ev.target.value)}/></label></>}
      {kind==="woocommerce"&&<label>Descuento sobre el precio de lista (%)<input type="number" min="0" max="100" value={cut} onChange={e=>discount(e.target.value)}/></label>}
        <div className={s.fields}>
          {more.map((label, i) => (
            <label key={label}>
              {label}
              <input
                type="number"
                min="0"
                inputMode="decimal"
                step="any"
                value={extra[i]}
                onChange={(e) => change(extra.map((v, j) => (i === j ? e.target.value : v)))}
              />
            </label>
          ))}
        </div>
      </>}
      </details>}
      {kind==="ads"&&extraOk&&<small>Margen por venta {money(x)} · Cierre {y}% · Honorarios {money(management)}</small>}
      </div>
      <div className={s.balance}>
      <output aria-live="polite">
        {!extraOk ? (
          kind === "ads" ? (
            "Revisá que el margen sea positivo, los honorarios no sean negativos y el cierre esté entre 0 y 100%."
          ) : (
            "Ingresá importes iguales o mayores a cero."
          )
        ) : !valid ? (
          kind === "ia" ? (
            "Usá cantidades enteras de tareas y tiempos de cero o más."
          ) : kind === "ads" ? (
            "Revisá la pauta, los porcentajes de 0 a 100 y el costo por clic mayor a cero."
          ) : (
            "Ingresá importes de cero o más y una comisión entre 0 y 100%."
          )
        ) : kind === "woocommerce" ? (
          <>
            <div className={s.bar} aria-hidden="true">
              {[b, (a * c) / 100, d + x + y, Math.max(0, profit)].map((n, i) => (
                <i key={i} style={{ flex: n }} />
              ))}
            </div>
            <span>
              Cobrado {money(a)} · Producto {money(b)} · Comisión {money((a * c) / 100)} · Envío {money(d)} · Extras {money(x + y)}
            </span>
            <strong>{money(profit)}</strong>
            {profit < 0
              ? "Pérdida por pedido"
              : a
                ? num((profit / a) * 100) + "% de margen por pedido"
                : "Sin ingresos"}
          </>
        ) : campaign ? (
          <div className={s.statement}>
            <div className={s.net}>
              <span>{balance<0?"Te faltarían para cubrir la campaña":balance>0?"Te quedarían al mes":"Cubrís justo la inversión"}</span>
              <b>{money(Math.abs(balance))}</b>
              <span>{num(qualified)} {qualified===1?"consulta útil":"consultas útiles"} · {num(sales)} {sales===1?"venta estimada":"ventas estimadas"}</span>
            </div>
            <div>
              <div className={s.line}><span>{num(sales)} {sales===1?"venta":"ventas"} × {money(x)} de margen</span><b>{money(sales*x)}</b></div>
              <div className={s.line}><span>Anuncios en Google</span><b>− {money(a)}</b></div>
              <div className={s.line}><span>Honorarios</span><b>{management?"− "+money(management):"Sin incluir"}</b></div>
            </div>
          </div>
        ) : kind === "ads" ? (
          <>
            <div className={s.metrics}>
              <div><span>Pauta por consulta útil</span><strong>{qualified > 0 ? money(a / qualified) : "Sin consultas"}</strong></div>
              <div><span>Margen tras pauta y honorarios</span><strong>{money(qualified * y * x / 100 - a - management)}</strong></div>
            </div>
            <div className={s.flow}>
            {[
              [clicks, "Clics"],
              [contacts, "Consultas"],
              [qualified, "Consultas útiles"],
              [(qualified * y) / 100, "Ventas al mes"],
            ].map(([n, label]) => (
              <div
                className={s.funnel}
                key={label}
                style={{ backgroundSize: (clicks ? (Number(n) / clicks) * 100 : 0) + "% 100%" }}
              >
                {label}
                <b>{Number(n).toLocaleString("es-AR", { maximumFractionDigits: 2 })}</b>
              </div>
            ))}
            </div>
            <div className={s.explanation}>
            <span>{sales>0?"Costo por venta con honorarios · "+money((a+management)/sales):"Sin ventas estimadas para calcular el costo por venta"}</span>
            {sales>0&&!Number.isInteger(sales)&&<small>Es un promedio. En dos meses equivaldría a unas {Math.round(sales*2)} ventas si se mantienen las condiciones.</small>}
            <p>Para cubrir {money(a)} de pauta y {money(management)} de honorarios necesitás {Math.ceil((a+management)/x)} ventas con ese margen. {balance<0?"Antes de ampliar la campaña, revisá qué búsquedas traen consultas que podés atender.":""}</p>
            <details className={s.forecast}>
              <summary>¿Qué pasa si cambia la inversión?</summary>
              <p>Estimación con el mismo costo por clic, margen y tasa de cierre. Los honorarios se mantienen fijos.</p>
              <svg className={s.chart} viewBox="0 0 320 116" role="img" aria-label="Saldo mensual estimado para cinco niveles de inversión">
                {(()=>{
                  const balances=[0,.5,1,1.5,2].map(f=>(sales*x-a)*f-management);
                  const min=Math.min(0,...balances),max=Math.max(0,...balances);
                  const height=(v:number)=>100-(v-min)*84/(max-min||1);
                  return <>
                    <path stroke="currentColor" strokeDasharray="4 6" opacity=".65" d={"M12 "+height(0)+"H308"}/>
                    <polyline fill="none" stroke="#ff8038" strokeWidth="3" points={balances.map((v,i)=>(16+i*72)+","+height(v)).join(" ")}/>
                    {balances.map((v,i)=><circle key={i} cx={16+i*72} cy={height(v)} r={i===2?6:4} fill={i===2?"#ff8038":"currentColor"}/>)}
                  </>
                })()}
              </svg>
              {[0,.5,1,1.5,2].map(f=><div key={f}><span>Pauta {money(a*f)}</span><b>{money((sales*x-a)*f-management)}</b></div>)}
              <p>{sales*x>a?"Para cubrir también los honorarios necesitás una pauta de al menos "+money(management*a/(sales*x-a))+" con estos supuestos.":"Con este rendimiento, subir la pauta no mejora el saldo. Revisá el costo por clic y cuántas consultas se convierten en ventas."}</p>
            </details>
            <details className={s.forecast}>
              <summary>Comparar escenarios de cierre</summary>
              <p>
                Variamos tu cierre un 25% hacia arriba y hacia abajo, con la misma inversión. Saldo tras
                descontar pauta y honorarios.
              </p>
              {[0.75, 1, 1.25].map((factor, i) => {
                const close = Math.min(100, y * factor);
                return (
                  <div key={i}>
                    <b>
                      {["Conservador", "Base", "Optimista"][i]} · {num(close)}%
                    </b>
                    <meter min="0" max="100" value={close} aria-label="Cierre" />
                    {money(((qualified * close) / 100) * x - a - management)}
                  </div>
                );
              })}
              <p>
                Con esas tasas, el costo máximo por clic para cubrir pauta y honorarios es {money((x * c * d * y * a) / (1000000 * Math.max(a + management, 0.01)))}.
              </p>
            </details>
            </div>
          </>
        ) : (
          <>
            <span>
              Hoy {num((a * b) / 60)} h · Con asistencia {num((a * c) / 60 + d)} h
            </span>
            <strong>{num(Math.abs(saved))} h</strong>
            {saved < 0
              ? "extra por semana. Conviene revisar el proceso."
              : saved === 0
                ? "Sin ahorro de tiempo"
                : "de ahorro semanal estimado"}
            <p>
              {saved < 0 ? "Tiempo adicional" : "Ahorro estimado"} · {num((Math.abs(saved) * 52) / 12)} h por
              mes · {num(Math.abs(saved) * 52)} h por año, con 52 semanas de actividad.
            </p>
          </>
        )}
      </output>
      <p>{campaign?"Estimación en pesos, sin impuestos.":config.note}</p>
      {valid && extraOk && (
        <a
          className={s.send}
          href={
            "https://wa.me/" +
            WHATSAPP_NUMBER +
            "?text=" +
            encodeURIComponent(
              "Hola, Ideamos. Quisiera evaluar este escenario de " +
                config.tag.toLowerCase() + (campaign?scope?.note??"":"") +
                ". " +
                config.fields.map((label, i) => label + " " + values[i]).join(" · ") +
                (kind==="woocommerce"?" · Descuento "+cut+"%":kind==="ads"?" · Honorarios "+money(management)+" · Ventas estimadas "+num(sales)+" · Saldo estimado "+money(sales*x-a-management):"") + (kind === "ia" ? "" : " · " + more.map((label, i) => label + " " + extra[i]).join(" · ")),
            )
          }
          target="_blank"
          rel="noreferrer"
        >
          {campaign?"Revisar estos números con Ideamos":kind==="ads"?"Compartir el cálculo por WhatsApp":"Consultar con estos valores"}
        </a>
      )}
      </div>
      {campaign&&<Resources/>}
    </div>
  );
}

const listings = [
  ["Venta", "Palermo", "3 ambientes", "USD 158.000", "P–304"],
  ["Venta", "Caballito", "2 ambientes", "USD 105.000", "C–205"],
  ["Alquiler", "Caballito", "3 ambientes", "$ 890.000 por mes", "C–316"],
  ["Alquiler", "Palermo", "2 ambientes", "$ 790.000 por mes", "P–203"],
];
function Search() {
  const [saved,save]=useState<string[]>([]);
  const picks=listings.filter(row=>saved.includes(row[4]));
  const [limit, setLimit] = useState("");
  const [op, setOp] = useState(0),
    [zone, setZone] = useState(0),
    [rooms, setRooms] = useState(0);
  const [off, hide] = useState(false),
    [ref, select] = useState("");
  const matches = listings.filter(
    (row) =>
      (!limit || Number(row[3].replace(/\D/g, "")) <= Number(limit)) &&
      (!off || row[4] !== "P–304") &&
      [op, zone, rooms].every(
        (v, i) =>
          !v ||
          row[i] ===
            [
              ["Venta", "Alquiler"],
              ["Palermo", "Caballito"],
              ["2 ambientes", "3 ambientes"],
            ][i][v - 1],
      ),
  );
  const chosen = matches.find(row => row[4] === ref);
  return (
    <div className={s.card}>
      <small>Cartera ficticia · Buenos Aires</small>
      <div className={s.fields}>
        <Options
          label="Operación"
          items={["Todas", "Venta", "Alquiler"]}
          value={op}
          set={(n) => {
            setOp(n);
            setLimit("");
          }}
        />
        <Options label="Barrio" items={["Todos", "Palermo", "Caballito"]} value={zone} set={setZone} />
      </div>
      <Options label="Ambientes" items={["Todos", "2 ambientes", "3 ambientes"]} value={rooms} set={setRooms} />
      {op !== 0 && (
        <label>
          Hasta {op === 1 ? "USD" : "pesos por mes"}
          <input type="number" min="0" value={limit} onChange={(e) => setLimit(e.target.value)} />
        </label>
      )}
      <div className={s.map}>
        <svg viewBox="0 0 350 135" width="100%" aria-hidden="true">
          <defs>
            <pattern
              id="barrio"
              width="30"
              height="24"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(-25)"
            >
              <rect width="30" height="24" fill="#ebe8e1" stroke="#fff" strokeWidth="3" />
            </pattern>
          </defs>
          <rect width="350" height="135" fill="url(#barrio)" />
          <path d="M90 140L280 -10M-20 60L360 105" stroke="#fff" strokeWidth="8" />
          <path d="M310 0L350 45V0" fill="#c1d6d5" />
        </svg>
        {matches.map((row) => {
          const i = listings.indexOf(row);
          return (
            <button
              key={i}
              style={{ left: [47, 4, 32, 73][i] + "%", top: [8, 43, 60, 32][i] + "%" }}
              aria-pressed={row[4] === ref}
              onClick={() => select(row[4])}
            >
              {row[4]}
            </button>
          );
        })}
      </div>
      <p role="status">{chosen ? `Ejemplo de consulta para el asesor · “Hola, me interesa el departamento de ${chosen[2]} en ${chosen[1]} (ref. ${chosen[4]}). ¿Podemos coordinar una visita?”` : "Elegí una propiedad en el mapa para ver cómo llega la consulta al asesor."} Guardá dos propiedades para compararlas.</p>
      <button
        aria-pressed={off}
        onClick={() => {
          hide(!off);
          if(!off)save(saved.filter(k=>k!=="P–304"));
          select("");
        }}
      >
        {off ? "Republicar P–304" : "Simular baja de P–304"}
      </button>
      <p aria-live="polite">
        Tokko · Simulación local. {off ? "P–304 ya no aparece en la web." : "P–304 publicada."}
      </p>
      <output>
        {matches.length
          ? matches.map((r) => (
              <div className={s.row} data-current={ref === r[4]} key={r[4]}>
                <b>
                  {r[1]} · {r[2]}
                </b>
                <span>
                  {r[0]} · {r[3]}
                </span>
                <small>Ref. {r[4]}</small>
                <button className={s.favorite} aria-label={"Guardar "+r[4]} aria-pressed={saved.includes(r[4])} disabled={!saved.includes(r[4])&&saved.length===2} onClick={()=>save(saved.includes(r[4])?saved.filter(k=>k!==r[4]):[...saved,r[4]])}>{saved.includes(r[4])?"Quitar":"Guardar"}</button>
              </div>
            ))
          : "Sin coincidencias. Probá con otro barrio o cambiá los ambientes."}
      </output>
      {picks.length>0&&<div className={s.saved} aria-live="polite">
      <strong>{picks.length===1?"Tu selección":"Compará las propiedades"}</strong>
      <div>{picks.map(([operation,city,rooms,price,key])=><div key={key}><b>{key}</b><br/>{operation}<br/>{city}<br/>{rooms}<br/>{price}
      <button className={s.favorite} onClick={()=>save(saved.filter(x=>x!==key))}>Quitar {key}</button></div>)}</div>
      <p>Así le llega al asesor</p>
      <p>Hola, me interesa {picks.length===1?"la propiedad":"comparar las propiedades"} {picks.map(r=>r[4]+" en "+r[1]).join(" y ")}. ¿Podemos coordinar una visita?</p></div>}
      <button
        onClick={() => {
          setOp(0);
          setZone(0);
          setRooms(0);
          select("");
          hide(false);
        }}
      >
        Limpiar filtros
      </button>
    </div>
  );
}
const checks = [
  ["¿Aparece tu página al buscar tu marca y el servicio?", "Buscá tu marca junto con el servicio. Si la página no aparece, revisá en Google Search Console si Google la conoce.", "Visibilidad", "search"],
  ["¿El título dice qué ofrecés y en qué zona?", "Usá las palabras de tu cliente en el título. Si atendés en una zona, nombrala. Por ejemplo, «Reparación de bombas en Pilar».", "Título", "brief"],
  ["¿Se entiende qué incluye el servicio sin abrir un PDF?", "Explicá en la página qué incluye el servicio y cómo pedir precio. Dejá el PDF para los detalles.", "Contenido", "layers"],
  ["¿Sabés qué consultas terminan en un presupuesto?", "Anotá de qué página llegó cada consulta y si enviaste un presupuesto. Así podés ver qué servicios generan oportunidades.", "Consultas", "chart"],
] as const;
export function Audit({send,initial}:Channel={}) {
  const [marked, set] = useState<boolean[]>(checks.map((_,i) => initial?.[i]==="1"));
  const count = marked.filter(Boolean).length;
  useEffect(()=>send?.({values:marked.map(v=>v?"1":"0"),label:"Comprobaciones",value:count+" de 4",fraction:count/4,detail:"Verificadas por vos",report:checks.map(([q,action],i)=>q+" · "+(marked[i]?"Verificado":action)).join("\n")}),[marked,count,send])
  const next = checks.find((_,i)=>!marked[i]);
  return (
    <div className={s.audit}>
      <div className={s.score}>
        <div><span>Autoevaluación SEO</span><b aria-live="polite">{count} de {checks.length}</b></div>
        <div aria-hidden="true">{checks.map(([q],i)=><i key={q} data-on={i<count}/>)}</div>
        <p>Marcá lo que ya comprobaste en tu web.</p>
      </div>
      <div className={s.auditBody}>
        {checks.map(([q,,name,icon],i)=>(
          <label key={q}>
            <ServiceIcon name={icon} size={31}/>
            <span><b>{name}</b>{q}</span>
            <input type="checkbox" checked={marked[i]}
              onChange={()=>set(prev=>prev.map((v,n)=>n===i?!v:v))}/>
          </label>
        ))}
        <div className={s.priority} role="status">
          <b>{next ? "Por dónde empezar" : "Completaste la revisión"}</b>
          <p>{next?.[1] ?? "Compará los clics desde Google con los presupuestos del mes. Si subieron las visitas y no las consultas, probá pedir precio desde tu celular."}</p>
        </div>
        {!send && <a className={p.cta} href="#propuesta">Quiero que revisen mi web</a>}
        <SeoCheck />
      </div>
    </div>
  );
}
const states = [
  ["Ventas", "Presupuesto pendiente", "Revisá la versión enviada al cliente.", "Aprobar presupuesto"],
  [
    "Taller",
    "En producción",
    "La orden ya tiene precio aprobado. Falta validar la impresión.",
    "Confirmar impresión",
  ],
  ["Depósito", "Lista para retirar", "El taller terminó el trabajo. Registrá la entrega.", "Registrar entrega"],
  ["Administración", "Entregada", "El pedido está listo para conciliar con la factura.", "Reiniciar demo"],
];
  const labels=[
        "Pedidos por mes",
        "Minutos extra por pedido",
        "Costo por hora ($)",
        "Inversión inicial ($)",
        "Licencias por mes ($)",
        "Tiempo recuperable (%)",
      ]
export function Manual({send,initial}:Channel={}) {
  const [data, set] = useState(initial??["150", "8", "7000", "350000", "10000", "60"]);
  const [orders, minutes, cost, setup, monthly, rate] = data.map(Number);
  const hours = (orders * minutes) / 60;
  const net = (hours * cost * rate) / 100 - monthly;
  useEffect(()=>{if(!send)return
  const ok=data.every(v=>v.trim()&&+v>=0&&+v<=9999999)&&Number.isInteger(orders)&&rate<=100
  const detail=ok?num(hours*rate/100)+" h recuperables al mes":"Revisá los valores"
  send({values:data,label:"Carga duplicada al mes",value:ok?num(hours)+" h":"—",detail,fraction:ok?rate/100:0,report:ok?[...labels.map((q,i)=>q+" · "+data[i]),detail,"Ahorro neto mensual · "+money(net),"Saldo estimado del primer año · "+money(net*12-setup),net>0?"Recupero en "+Math.ceil(setup/net)+" meses":"Sin recupero estimado"].join("\n"):undefined})
  },[send,data,hours,rate,orders,net,setup])

  return (
    <div className={s.manual} data-hours={send?"lab":undefined}>
      <h3>{send?"Tu operación mensual":"¿Cuánto cuesta la doble carga?"}</h3>
      {labels.map((t, i) => (
        <label key={t}>
          {t}
          <input
            type="number"
            min="0"
            value={data[i]}
            onChange={(e) => set(data.map((v, j) => (i === j ? e.target.value : v)))}
          />
        </label>
      ))}
      <output>
        {data.every((v) => v.trim() && +v >= 0 && +v <= 9999999) && Number.isInteger(orders) && rate <= 100 ? (
          <>
            {num(hours)} h · {money(hours * cost)} por mes de trabajo duplicado.
            <p>
              {num((hours * 12) / 52)} h semanales · {num(hours * 12)} h anuales.
            </p>
            <b>{money(net * 12 - setup)} de saldo estimado el primer año</b><small>El tiempo liberado tiene valor, pero solo se convierte en ahorro de dinero si reducís gastos o aprovechás esas horas en trabajo facturable.</small>
            <p>
              {net > 0
                ? "Recupero estimado en " + Math.ceil(setup / net) + " meses."
                : "No hay recupero en este escenario."}{" "}
              Supone que podés aprovechar el tiempo liberado.
            </p>
          </>
        ) : (
          "Usá pedidos enteros, importes positivos o cero y porcentajes de 0 a 100."
        )}
      </output>
    </div>
  );
}
function Board() {
  const [step, set] = useState(0);
  const [area, status, note, action] = states[step];
  const [view, show] = useState(0);
  const [role,changeRole]=useState("Responsable")
  const [connection,link]=useState("Depósito")
  const allowed=role==="Responsable" ||role===area

  const ledger = [
    "Venta · " + status,
    "Stock libre · " + (step ? "0" : "500") + " unidades",
    "Cliente de prueba · Imprenta Sur · " + (step === 3 ? "retiró el pedido" : "retiro en planta"),
    "Reporte · " +
      (step === 3 ? "500 entregadas" : "500 pendientes") +
      " · " +
      (step ? "1 orden aprobada" : "sin aprobación"),
  ];
  return (
    <div className={s.card}>
      <small>Panel de prueba · Orden 184</small>
      <h3>500 etiquetas adhesivas</h3>
      <div className={s.dashboard}>
        {["Ventas", "Stock", "Clientes", "Reportes"].map((t, i) => (
          <button type="button" key={t} aria-pressed={i === view} onClick={() => show(i)}>
            {t}
          </button>
        ))}
      </div>
      <p aria-live="polite">{ledger[view]}</p>
      <details className={s.costs}><summary>¿Qué cambia si hoy usás planillas?</summary>
      <p>{["Ventas registra el pedido una sola vez. El depósito ve la misma orden cuando se aprueba.","Al aprobar la orden se reservan las unidades. El equipo evita ofrecerlas dos veces.","Cada persona puede consultar el historial sin buscar en cadenas de correos.","El informe se actualiza con cada entrega. No hace falta unir archivos al cierre."][view]}</p></details>
      <div className={s.steps}>
        {states.map(([name], i) => (
          <span key={name} data-active={i <= step}>
            {name}
          </span>
        ))}
      </div>
      <output>
        <b>
          {area} · {status}
        </b>
        <br />
        {note}
      </output>
      <p aria-live="polite">
        Inventario ·{" "}
        {step === 0
          ? "500 etiquetas sin reservar"
          : step === 1
            ? "500 reservadas para imprimir"
            : step === 2
              ? "500 en depósito"
              : "500 entregadas · 0 pendientes"}
      </p>
      <details><summary>Probar permisos e integraciones</summary>
        <label>Perfil<select value={role} onChange={e=>changeRole(e.target.value)}>{["Responsable","Ventas","Taller","Depósito","Administración"].map(r=><option key={r}>{r}</option>)}</select></label>
        <label>Sistema conectado<select value={connection} onChange={e=>link(e.target.value)}><option>Depósito</option><option>Facturación</option></select></label>
        <p>{connection==="Depósito"?ledger[1]:step===3?"Orden entregada. Se puede conciliar la factura.":"Facturación espera la confirmación de entrega."} · Simulación local</p></details>
        {!allowed&&<p role="status">Esta acción requiere el perfil de {area} o Responsable.</p>}
      <button disabled={!allowed} onClick={() => set((step + 1) % states.length)}>
        {action}
      </button>
    </div>
  );
}

const tools = {
  ...scenarios,
  inmobiliarias: {
    tag: "Buscador de propiedades",
    title: "Un barrio, dos ambientes y una visita.",
    body: "Filtrá la cartera de muestra. En un sitio conectado a Tokko Broker, primero comprobamos que operación, moneda, disponibilidad y referencia coincidan con el CRM.",
  },
  salud: {
    tag: "Reserva desde el celular",
    title: "De elegir profesional a pedir turno.",
    body: "Una agenda útil muestra dónde atiende cada especialista y distingue un horario solicitado de uno confirmado. Probá el recorrido que haría un paciente.",
  },
  seo: {
    tag: "Diagnóstico SEO",
    title: "¿Cómo hago la revisión?",
    body: "Abrí la página que debería traerte más consultas y marcá solo lo que puedas comprobar. Vas a ver por dónde empezar. Es una guía manual, sin rastreo automático.",
  },
  sistemas: {
    tag: "Demo de gestión",
    title: "Un pedido cambia de manos. Los datos viajan con él.",
    body: "Seguí una orden de impresión desde la aprobación hasta la entrega. Cada paso habilita la siguiente tarea sin copiar otra vez los datos del cliente.",
  },
};
const briefs = {
  woocommerce: [
    "¿Qué querés lograr con tu tienda?",
    "Contanos qué necesitás. Te proponemos qué incluir en tu tienda WooCommerce, cuánto cuesta y cuándo podría estar lista.",
    "Combinar talles y colores",
    "Cobrar con Mercado Pago",
    "Calcular envíos y retiros",
    "Migrar mi catálogo",
  ],
  inmobiliarias: [
    "¿Cómo llega una propiedad a tu web?",
    "Con esa respuesta definimos si conviene sincronizar el inventario o preparar un panel de carga.",
    "Uso Tokko Broker",
    "Trabajo con otro CRM",
    "Publico a mano",
    "Quiero captar propietarios",
  ],
  salud: [
    "¿Quién confirma los turnos?",
    "Para armar la propuesta alcanza con conocer el circuito de recepción. Evitá compartir datos clínicos.",
    "Recepción por WhatsApp",
    "Una agenda externa",
    "Cada consultorio",
    "Necesito definirlo",
  ],
  ia: [
    "¿Qué le delegarías a un asistente?",
    "Empezamos con ejemplos anonimizados y una persona que valida cada salida antes de usarla.",
    "Clasificar mensajes",
    "Extraer datos de archivos",
    "Preparar respuestas",
    "Detectar pedidos incompletos",
  ],
  seo: [
    "¿Cómo te encuentran en Google?",
    "Contanos si tu web aparece en las búsquedas y si te llegan consultas. Con tus respuestas te sugerimos por dónde empezar.",
    "Google no muestra mi web",
    "Aparezco pero no recibo clics",
    "Tengo visitas sin consultas",
    "Quiero mejorar mi presencia en IA",
  ],
  ads: [
    "¿Qué querés lograr con tus anuncios?",
    "Contanos si buscás pedidos de precio, reservas o ventas. Con tus respuestas armamos un mensaje que podés editar antes de enviarlo.",
    "Recibir pedidos de precio",
    "Conseguir reservas",
    "Vender en mi tienda",
    "Revisar conversiones duplicadas",
  ],
  sistemas: [
    "¿Qué necesitás conectar primero?",
    "Elegimos un circuito acotado y acordamos quién puede consultar, cambiar y aprobar cada registro.",
    "Ventas y producción",
    "Depósito y administración",
    "Mi sistema y una API",
    "Los pedidos de mis clientes",
  ],
};
type Kind = keyof typeof tools;
export function Lab({ art }: { art: string }) {
  const [mode,setMode]=useState(0);
  const advanced=mode===2,goal=mode===1;
  const [basicEstimate,setBasicEstimate]=useState("");
  const [advancedEstimate,setAdvancedEstimate]=useState("");
  const [edited,setEdited]=useState<Record<number,boolean>>({});
  const kind = art as Kind;
  const tool = tools[kind];
  const story = editorial[kind];
  useEffect(()=>{
    if(!window.IntersectionObserver) return;
    const lab=document.getElementById("prueba");
    if(!lab) return;
    const visible=new Set<Element>();
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.isIntersecting)visible.add(entry.target);
        else visible.delete(entry.target);
      }
      document.body.toggleAttribute("data-service-demo",visible.size>0);
    });
    observer.observe(lab);
    if(kind==="ads")document.querySelectorAll("#formatos,#gestion,#cuadra,#preguntas,#propuesta-inicial").forEach(el=>observer.observe(el));
    document.querySelectorAll("main[data-service] :is(#inversion,details[data-deeper])").forEach(el=>observer.observe(el));
    return ()=>{observer.disconnect();document.body.removeAttribute("data-service-demo")};
  },[kind]);
  if (!tool) return null;
  if(kind==="ads") return (
    <section id="prueba" className={s.lab} data-kind="ads" data-simple={!advanced}>
      <div className={p.wrap} onChangeCapture={()=>setEdited(prev=>({...prev,[mode]:true}))}>
        <div className={s.introAds}>
          <p id="campana" className={p.label}>Calculadora de inversión · ARS</p>
          <h2>{advanced?"¿Te conviene":goal?"¿Cuánto podés":"¿Cuántas ventas"} <em>{advanced?"la inversión?":goal?"invertir?":"necesitás?"}</em></h2>
          <div data-ads-switch="" className={ctaStyle.modes} role="group" aria-label="Tipo de cálculo">
            {["Tengo presupuesto","No sé cuánto invertir","Ya hago publicidad"].map((label,i)=>
              <button type="button" key={label} aria-pressed={mode===i} onClick={()=>setMode(i)}>{label}</button>)}
          </div>
          <p hidden={!advanced}>Si invertís $90.000 en anuncios y conseguís 6 ventas, gastás $15.000 en publicidad por venta. Probá con tus números.</p>
        </div>
        {!advanced&&<div className={ctaStyle.mode}><BreakEven goal={goal} onEstimate={setBasicEstimate}/></div>}
        <div className={ctaStyle.mode} hidden={!advanced}>
         <Calculator kind="ads" campaign onEstimate={setAdvancedEstimate} initial={["90000","750","20","50","60000","50","0"]}/>
        </div>
      </div>
      <Studio topic="ads" editorial compact estimate={edited[mode]?(advanced?advancedEstimate:basicEstimate):""}/>
    </section>
  );
  return (
    <section id="prueba" className={s.lab} data-kind={kind}>
      <div className={p.wrap}>
        <div>
          <p className={p.label}>{tool.tag}</p>
          <h2>{story.hook}</h2>
          <p>{story.copy}</p>
          <details className={s.help}>
            <summary>{tool.title}</summary>
            <p>{tool.body}</p>
          </details>
          <Decision kind={kind}/>
          {kind === "sistemas" && <Manual />}
          {kind!=="seo" && <a href="#propuesta">Preparar mi consulta</a>}
        </div>
        {kind === "inmobiliarias" ? (
          <Search />
        ) : kind === "salud" ? (
          <Calendar />
        ) : kind === "sistemas" ? (
          <Board />
        ) : kind === "seo" ? (
          <Audit />
        ) : (
          <Calculator kind={kind} />
        )}
      </div>
    </section>
  );
}
export function Brief({ art, name }: { art: string; name: string }) {
  const [choice, pick] = useState(0),
    [today, current] = useState(0),
    [goal, target] = useState(0),
    [time, when] = useState(0);
  const [title, body, ...items] = briefs[art as Kind];
  const story = editorial[art as Kind];
  const dates = [
    "Estoy explorando opciones",
    "En el próximo mes",
    "Este trimestre",
    "Tengo una fecha definida",
  ];
  const profile=useCampaign();
  const [editedBusiness, setBusiness] = useState<string>(),
    [budget, setBudget] = useState("");
  const business=editedBusiness??profile?.business??"";
  const [done, mark] = useState<number[]>([]);
  function answer(i: number, set: (v: number) => void) {
    return (value: number) => {
      set(value);
      mark((prev) => (prev.includes(i) ? prev : [...prev, i]));
    };
  }
  const advice = story.advice[goal];
  const proof: Record<Kind, [string, string]> = {
    woocommerce: ["raisa-joyas", "Raisa Joyas"],
    salud: ["vanesa-klimaszewski", "Dra. Vanesa Klimaszewski"],
    sistemas: ["exelsia", "Exelsia"],
    ads: ["", "Páginas de destino"],
    seo: ["krk-latinoamericana", "KRK · Navegación"],
    ia: ["", "Formularios para automatizar"],
    inmobiliarias: ["", "Demos inmobiliarias"],
  };
  const focus: Record<Kind, string[]> = {
    woocommerce: [
      "Probemos el stock por variante.",
      "Validemos pago aprobado, rechazado y pendiente.",
      "El total tiene que incluir el costo de entrega.",
      "Importemos una categoría y revisemos sus URLs.",
    ],
    salud: [
      "Definamos un mensaje sin información clínica.",
      "Verifiquemos qué datos acepta tu agenda.",
      "Separemos disponibilidad por sede.",
      "Acordemos quién confirma y cómo reprogramar.",
    ],
    sistemas: [
      "Empecemos por la orden aprobada.",
      "Revisemos reservas y entregas parciales.",
      "Probemos permisos y reintentos.",
      "Definamos qué estados puede ver cada cliente.",
    ],
    ia: [
      "Probemos con mensajes de distintas áreas.",
      "Validemos los campos contra el original.",
      "Definamos quién aprueba el texto.",
      "Identifiquemos los datos que frenan la cotización.",
    ],
    seo: [
      "Comprobemos si Google puede leer la página.",
      "Comparemos el título con las búsquedas reales.",
      "Recorramos el contacto en celular.",
      "Verifiquemos que la información se pueda citar.",
    ],
    ads: [
      "Midamos pedidos que ventas pueda cotizar.",
      "Distingamos intención de turno y reserva confirmada.",
      "Midamos pedidos pagados por ID.",
      "Revisemos si dos etiquetas registran lo mismo.",
    ],
    inmobiliarias: [
      "Probemos altas y bajas desde Tokko.",
      "Revisemos el acceso al CRM.",
      "Definamos los campos para publicar.",
      "Diseñemos el pedido de tasación.",
    ],
  };
  const [extraInfo,setInfo]=useState("");
  const context:Record<string,[string,string]>={
   inmobiliarias:["Cartera y sistema actual","Ej. 80 propiedades en Tokko"],
   salud:["Consultorios y agenda","Ej. Dos sedes, agenda propia"],
   woocommerce:["Productos y plataforma","Ej. 300 artículos en Tiendanube"],
   ads:["Servicio y zona","Ej. Instalaciones en CABA"],
   seo:["¿Con qué búsqueda querés que aparezca tu web?","Ej. Repuestos agrícolas en Rosario"],
   ia:["Tarea y frecuencia","Ej. 40 facturas por semana"],
   sistemas:["Proceso que querés mejorar","Ej. Reservar stock entre sucursales"]
  };
  const [draft,editDraft]=useState<{source:string;text:string}>();
  const [caseSlug, caseName] = proof[art as Kind];
  const original = [
    "Hola, Ideamos. Me interesa una propuesta de " + name + ".",
    extraInfo.trim() && context[art][0]+" · "+extraInfo.trim(),
    business.trim() && "Rubro · " + business.trim(),
    done.includes(0) && story.today[today] + ".",
    done.includes(1) && items[choice] + ".",
    done.includes(2) && "Mi objetivo es " + story.goals[goal].toLowerCase() + ".",
    done.includes(3) && "Plazo previsto · " + dates[time] + ".",
    budget.trim() && "Inversión estimada · " + budget.trim(),
    "¿Podemos ver cómo empezar?",
  ]
    .filter(Boolean)
    .join("\n");
  const message=draft?.source===original ? draft.text : original;
  const shop = art === "woocommerce";
  const questions = <>
          <Options
            label="Punto de partida"
            items={story.today}
            value={done.includes(0) ? today : -1}
            set={answer(0, current)}
          />
          <Options
            label="Mi prioridad"
            items={items}
            value={done.includes(1) ? choice : -1}
            set={answer(1, pick)}
          />
          {!shop && <Options
            label="Objetivo"
            items={story.goals}
            value={done.includes(2) ? goal : -1}
            set={answer(2, target)}
          />}
          <Options
            label="¿Para cuándo?"
            items={dates}
            value={done.includes(3) ? time : -1}
            set={answer(3, when)}
          />

  </>;
  const quickEdit = <a className={s.resume} href="#revisar-consulta" onClick={()=>{const panel=document.querySelector<HTMLDetailsElement>("#revisar-consulta");if(panel)panel.open=true}}>{done.length?"Revisar mi consulta":"Prefiero escribir mi consulta"}</a>;
  return (
    <section id="propuesta" className={s.brief} data-shop={shop||undefined}>
      <div className={p.wrap}>
        <div>
          <p className={p.label}>Armá tu consulta</p>
          <h2>{title}</h2>
          <p>{body}</p>
          {shop && quickEdit}
          {!shop && done.length>0 && <aside className={s.recap} aria-label="Resumen de tu consulta">
            <span>Tu consulta</span>
            <ul>{[story.today[today],items[choice],story.goals[goal],dates[time]].map((text,i)=>done.includes(i)&&<li key={i}>{text}</li>)}</ul>
            <a className={p.cta} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)}>Consultar con estos datos</a>
          </aside>}
        </div>
        <div>
          {shop ? <div className={s.shopGoals} role="group" aria-label={title}>
            {story.goals.map((text,index)=>{
              const selected=done.includes(2)&&goal===index;
              return <button type="button" key={text} aria-pressed={selected}
                onClick={()=>selected?mark(prev=>prev.filter(n=>n!==2)):answer(2,target)(index)}>
                <ServiceIcon name={([ "shop","flow","layers" ] as const)[index]} size={36}/>
                <span>{["Abrir mi tienda","Mejorar la compra","Vender al por mayor"][index]}
                  <small>{["Catálogo, pagos y envíos","Resolver pedidos fallidos","Listas de precios y mínimos"][index]}</small>
                </span>
                <i aria-hidden="true">{selected?"✓":"+"}</i>
              </button>
            })}
            <div role="status">{done.includes(2)&&<p>{advice}</p>}</div>
          </div> : <>
          <div className={s.progress}>
            {art==="ads"&&<span aria-live="polite">{done.length} de 4 respuestas</span>}
            {done.length===0?"Elegí lo que ya sabés. Podés consultar en cualquier momento.":done.length===4?"Tu consulta está lista.":"Podés consultar ahora o sumar más detalles."}{" "}
            <progress value={done.length} max="4" aria-label="Respuestas elegidas" />
          </div>
          {quickEdit}</>}
          {!shop && questions}
          <details className={s.optional}><summary>{shop?"Sumar detalles de mi tienda":"Agregar datos del proyecto (opcional)"}</summary>{shop && questions}<fieldset className={s.context}>
            <legend>Datos opcionales</legend>
            <div className={s.fields}>
              <label>
                Rubro
                <input
                  maxLength={60}
                  placeholder={art==="salud"?"Ej. Odontología":art==="inmobiliarias"?"Ej. Desarrolladora":"Actividad de tu empresa"}
                  value={business}
                  onChange={(e) => setBusiness(e.target.value)}
                />
              </label>
              <label>
                Inversión
                <input
                  maxLength={45}
                  placeholder="Monto y moneda"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                />
              </label>
            </div>
            <label>{context[art][0]}<input value={extraInfo} maxLength={130} placeholder={context[art][1]} onChange={e=>setInfo(e.target.value)}/></label>
          </fieldset></details>
          {!shop && <div className={s.advice} aria-live="polite">
            {art==="ads"&&done.includes(0)&&<p>{["Definamos una zona, el servicio a promocionar y cuánto te queda por cada trabajo.","Revisemos qué búsquedas consumen presupuesto y cuáles terminan en ventas.","Antes de reactivar la campaña, veamos qué resultados dejó y si sigue funcionando la medición."][today]}</p>}
            <b>Por dónde empezar</b>
            <br />
            {done.includes(2) ? advice : done.includes(1) ? "" : "Elegí un objetivo para recibir una recomendación."}{" "}
            {done.includes(1) && focus[art as Kind][choice]}{" "}
            {budget.trim() && "Separemos lo imprescindible de lo que puede esperar a una segunda etapa."}{" "}
            {time === 1
              ? "Para arrancar en el próximo mes, definamos una primera entrega acotada."
              : time === 3
                ? "Contanos la fecha para revisar la viabilidad antes de comprometernos."
                : ""}
          </div>}
          <details id="revisar-consulta" className={s.message}>
            <summary>{shop?"Editar mi mensaje":"Ver mensaje antes de abrir WhatsApp"}</summary>
            <label>Mensaje para Ideamos<textarea rows={6} maxLength={1400} value={message} onChange={e=>editDraft({source:original,text:e.target.value})}/></label>
            {shop && <p className={s.preview}>Si cambiás tus respuestas, se vuelve a preparar el mensaje.</p>}
            <button type="button" onClick={()=>editDraft(undefined)}>Restaurar sugerencia</button>
          </details>
          {!shop && <p className={s.preview}>Si cambiás tus respuestas, se vuelve a preparar el mensaje.</p>}
          <a
            className={p.cta}
            href={"https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message)}
          >
            {shop?"Cotizar por WhatsApp":"Consultar por WhatsApp"}
          </a>
          <details className={s.email}>
            <summary>Prefiero consultar por email</summary>
            <p>{done.length?"Incluimos las opciones que elegiste.":"Contanos qué querés resolver."}</p>
            <ContactLeadForm service={art} context={done.length||business.trim()||extraInfo.trim()||budget.trim()?original:undefined} />
          </details>
          {art!=="seo" && done.length === 4 && (
            <a
              className={s.reference}
              href={
                caseSlug
                  ? (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/casos-de-exito/" + caseSlug + "/"
                  : "#proyectos"
              }
            >
              Referencia de diseño · {caseName}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
export function ServiceEvents({ art }: { art: string }) {
  useEffect(() => {
    if (navigator.doNotTrack === "1") return;
    const main = document.querySelector("main[data-service]");
    if (!main) return;
    const used = new Set<string>();
    const answered = new Set<Element>();
    let editing = false;
    function track(event: string) {
      signal(event,{servicio:art,ubicacion:"propuesta"});
    }
    function abandon() {
      if (editing) track("servicio_formulario_abandono");
      editing = false;
    }
    function submitted() {
      editing = false;
    }
    function report(e: Event) {
      if (!(e.target instanceof Element)) return;
      const source = e.target.closest(".floating-whatsapp")
        ? "flotante"
        : e.target.closest("section,header")?.id || "portada";
      const link = e.target.closest("a");
      if (source === "propuesta") {
        if (e.type === "input" && e.target.closest("form") && !editing) {
          editing = true;
          track("servicio_formulario_inicio");
        }
        if (e.type === "change" && e.target.matches("select") && !answered.has(e.target)) {
          answered.add(e.target);
          if (answered.size === 1) track("servicio_asesor_inicio");
          if (answered.size === 4) track("servicio_asesor_completo");
        }
      }
      if (e.type === "click" && link?.hostname === "wa.me") {
        window.dataLayer?.push({ event: "servicio_whatsapp_click", servicio: art, ubicacion: source });
      } else if (
        !used.has(source) &&
        ["prueba", "portada"].includes(source) &&
        (e.type === "change" || e.target.closest("button"))
      ) {
        used.add(source);
        window.dataLayer?.push({
          event: source === "prueba" ? "servicio_prueba" : "servicio_demo_portada",
          servicio: art,
        });
      }
    }
    const floating = document.querySelector(".floating-whatsapp");
    floating?.addEventListener("click", report);
    main.addEventListener("click", report);
    main.addEventListener("change", report);
    main.addEventListener("input", report);
    main.addEventListener("lead-finished", submitted);
    window.addEventListener("pagehide", abandon);
    return () => {
      window.removeEventListener("pagehide", abandon);
      main.removeEventListener("input", report);
      main.removeEventListener("lead-finished", submitted);
      floating?.removeEventListener("click", report);
      main.removeEventListener("click", report);
      main.removeEventListener("change", report);
    };
  }, [art]);
  return null;
}
