"use client";
import { useState } from "react";
import { Store, Property, Intelligence, Curve } from "./Scenes";
import s from "./showcase.module.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const flow = {
  ads: [
    [
      "Búsqueda",
      "Servicio técnico de calderas en Belgrano",
      "Un vecino necesita una reparación a domicilio.",
      "Ver anuncio",
    ],
    [
      "Patrocinado · Ejemplo",
      "Reparación de calderas en Belgrano",
      "Servicio técnico a domicilio. Consultá disponibilidad en tu barrio.",
      "Abrir anuncio",
    ],
    [
      "Página de destino",
      "¿Qué equipo necesitás reparar?",
      "Caldera mural · Belgrano · Pierde presión",
      "Preparar consulta",
    ],
    [
      "Consulta preparada",
      "¿Tienen turno esta semana?",
      "Mi caldera mural pierde presión. Estoy en Belgrano. ¿Cuánto cuesta la visita?",
      "Ver cierre de la venta",
    ],
    [
      "Venta simulada", "Visita contratada", "El técnico confirma la visita. Ventas registra el importe cobrado y el anuncio que originó la consulta.", "Repetir recorrido",
    ],
  ],
  seo: [
    [
      "Búsqueda · bombas para riego",
      "Inicio | Empresa",
      "Bienvenidos a nuestra empresa. Conocé nuestra trayectoria y servicios.",
      "Mejorar el texto",
    ],
    [
      "Misma búsqueda · Texto sugerido",
      "Bombas para riego por goteo",
      "Compará caudal, presión y superficie de riego. Pedí una selección para tu campo.",
      "Ver oportunidad",
    ],
    [
      "Contenido a desarrollar",
      "¿Qué bomba necesito para 5 hectáreas?",
      "Sumá una guía de caudal por sector y enlazala a las fichas con curvas de rendimiento.",
      "Ver la consulta",
    ],
    [
      "Consulta simulada",
      "¿Me cotizan el equipo?",
      "Necesito regar cinco hectáreas por goteo. ¿Les paso el plano y los datos del pozo para dimensionar la bomba?",
      "Comparar de nuevo",
    ],
  ],
};
function Stock() {
  const [qty, setQty] = useState(0);
  const [role,switchRole]=useState(0);
  const stock = 160 - qty * 40;
  return (
    <>
      <div className={s.stockRole}>{["Ventas","Depósito","Compras"].map((v,i)=><button aria-pressed={role===i} key={v} onClick={()=>switchRole(i)}>{v}</button>)}</div>
      <div className={s.slide} key={qty}>
        <small>Depósito central · Lote 024</small>
        <Curve
          values={[160, 160, 160, 160, 160]
            .slice(0, 5 - qty)
            .concat(Array.from({ length: qty }, (_, i) => 120 - i * 40))}
          label="Unidades disponibles"
        />
        <strong>{stock} unidades disponibles</strong>
        <div className={s.stock}>
          {Array.from({ length: 16 }, (_, i) => (
            <i key={i} data-on={i < stock / 10} />
          ))}
        </div>
        <span aria-live="polite">{[qty*40+" unidades reservadas por ventas",qty?"Preparar "+qty+" lotes de 40 para despacho.":"No hay lotes para preparar.",stock<=80?"Reponer "+(160-stock)+" unidades para recuperar el stock inicial.":"Sin compras pendientes."][role]}</span>
        <span>
          {stock === 0
            ? "Sin stock disponible"
            : stock <= 80
              ? "Alerta de reposición activa"
              : "Stock por encima del mínimo"}
        </span>
      </div>
      {role===0&&<button onClick={() => setQty((qty + 1) % 5)}>
        {qty === 4 ? "Liberar reservas" : "Reservar 40 unidades"}
      </button>}
    </>
  );
}
function Walk({ kind }: { kind: keyof typeof flow }) {
  const [i, set] = useState(0);
  const [ad,choose]=useState(0)
  const rows = kind==="ads"&&ad ? [
   ["Búsqueda","Rodillos industriales en Rosario","Compras necesita un repuesto para la línea de producción.","Ver anuncio"],
   ["Patrocinado · Ejemplo","Rodillos para cintas transportadoras","Fabricación según plano. Cotizá por largo y cantidad.","Abrir anuncio"],
   ["Página de destino","¿Qué medida y cantidad necesitás?","Acero · 600 mm · 12 unidades","Preparar consulta"],
   ["Consulta preparada","¿Entregan en Rosario?","Necesito 12 rodillos de acero de 600 mm. ¿Qué plazo de fabricación tienen?","Ver cierre de la venta"],
   ["Venta simulada","Orden de compra por 12 unidades","Ventas vincula la orden con la consulta inicial. Así puede medir qué búsquedas trajeron pedidos cobrados.","Repetir recorrido"]
  ]:flow[kind],
    [stage, title, copy, action] = rows[i];
  return (
    <>
      {kind==="ads"&&<label>Ejemplo de campaña<select className={s.industry} value={ad} onChange={e=>{choose(+e.target.value);set(0)}}><option value="0">Servicio a domicilio</option><option value="1">Venta industrial</option></select></label>}
      <div className={s.track}>
        {rows.map(([label], j) => (
          <i key={label} data-on={j <= i} />
        ))}
      </div>
      <div key={i} className={s.slide}>
        <small>{stage}</small>
        {kind==="ads"&&<div className={s.steps} aria-hidden="true">{["Búsqueda","Anuncio","Web","Consulta","Venta"].map((name,n)=><span key={name} data-active={n===i}>{name}</span>)}</div>}
        {i < 2 && (
          <div className={s.serp}>
            <i aria-hidden="true" />
            <span>{kind === "ads" ? ad?"rodillos industriales Rosario":"service de calderas Belgrano" : "bombas para riego"}</span>
          </div>
        )}
        {kind === "seo" && (
          <div className={s.rank}>
            Posición simulada <b>{[12,8,6][i]??6}</b>
            <svg width="74" height="26" viewBox="0 0 74 26" aria-hidden="true">
              <path
                d={["M1 24L17 16","M1 24L17 16L27 19L45 8"][i]??"M1 24L17 16L27 19L45 8L59 11L72 2"}
                stroke="#ff772d"
                strokeWidth="2"
                fill="none"
                pathLength="1"
              />
            </svg>
          </div>
        )}
        <strong>{title}</strong>
        {kind === "seo" && i === 2 && (
          <div className={s.aiAnswer}>
            Ejemplo de respuesta de IA · Para dimensionar la bomba, calculá el caudal de los goteros que
            operan a la vez y la altura de elevación.
          </div>
        )}
        <span>{copy}</span>
      </div>
      <button onClick={() => set((i + 1) % rows.length)}>
        {action}

      </button>
    </>
  );
}
export default function Showcase({ art }: { art: string }) {
  if (art === "inmobiliarias") return <Property />;
  if (art === "salud")
    return (
      <div className={s.photo} data-photo="1" style={{background:"url("+base+"/media/servicios/consulta.webp) center / cover"}}>
        <div>
          <small>Consultorio · Ejemplo</small>
          <strong>Medicina familiar</strong>
          <span>Belgrano · Atención presencial</span>
          <a href="#prueba">
            Ver horarios
          </a>
        </div>
      </div>
    );
  return (
    <div className={s.stage} data-scene={art}>
      <div className={s.screen}>
        <small>Demo interactiva</small>
        <div aria-live="polite">
          {art === "ia" ? (
            <Intelligence />
          ) : art === "woocommerce" ? (
            <Store />
          ) : art === "sistemas" ? (
            <Stock />
          ) : (
            <Walk kind={art as keyof typeof flow} />
          )}
        </div>
      </div>
    </div>
  );
}
