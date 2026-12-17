import {planPrices} from "../../lib/plan-prices";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import s from "./page.module.css";

const management = ["Si cambiás las fotos o los textos seguido, pedí que esas secciones sean editables.", "Si sumás trabajos con frecuencia, pedí un panel para publicar proyectos y editar servicios.", "Podés gestionar precios, stock y pedidos desde la tienda."];
const formats = [
  {label:"Ofrezco un servicio", text:"Una página con fotos, zona de atención y un formulario para pedir presupuesto."},
  {label:"Ofrezco varios servicios", text:"Hasta cuatro páginas a medida. Cada servicio tiene espacio para explicar qué incluye y mostrar trabajos."},
  {label:"Quiero cobrar online", text:"Una tienda con hasta diez categorías, carrito y medios de pago. Podés actualizar los productos desde el panel."}
];

function SiteSketch({index}:{index:number}){
 return <svg className={s.sketch} viewBox="0 0 240 130" fill="none" aria-hidden="true">
  <rect x="17" y="9" width="206" height="115" rx="8" stroke="#888" fill="#151515"/>
  <path d="M17 29H223" stroke="#666"/>
  {[29,36,43].map(x=><circle key={x} cx={x} cy="19" r="1.8" fill="#ff681d"/>)}
  <path d="M68 19H171" stroke="#494949" strokeWidth="4" strokeLinecap="round"/>
  {index===0?<><path d="M33 52H106M33 65H84" stroke="#fff" strokeWidth="7"/>
   <path d="M33 79H96" stroke="#777" strokeWidth="3"/><rect x="33" y="92" width="42" height="10" rx="5" fill="#ff681d"/>
   <rect x="123" y="42" width="85" height="69" fill="#393939" rx="4"/><circle cx="166" cy="76" r="24" fill="#ff681d"/>
   <path d="M123 103L151 69L189 111H123Z" fill="#eee"/></>:
  index===1?<><path d="M32 49H101" stroke="#fff" strokeWidth="7"/><path d="M140 49H158M165 49H183M190 49H208" stroke="#ff681d" strokeWidth="3"/>
   {[32,93,154].map(x=><g key={x} transform={`translate(${x} 65)`}><rect width="54" height="27" fill="#414141" rx="3"/><path d="M0 35H41M0 42H26" stroke="#aaa" strokeWidth="3"/></g>)}</>:
   [32,93,154].map((x,i)=><g key={x} transform={`translate(${x} 42)`}><rect width="54" height="46" fill="#353535" rx="4"/>
    <path d="M16 16H38L40 35H14Z" fill={i===1?"#ff681d":"#eee"}/><path d="M22 18V14a5 5 0 0 1 10 0V18" stroke="white" strokeWidth="2"/>
    <path d="M0 57H26" stroke="#fff" strokeWidth="4"/><circle cx="47" cy="57" r="7" fill="#ff681d"/><path d="M44 57H50M47 54V60" stroke="#111" strokeWidth="1.5"/></g>)}
 </svg>
}

export default function PymePlans(){
 return <section className={s.plans} id="presupuesto"><div className={s.wrap}>
  <p className={s.label}>Diseño web para empresas · Precios en pesos</p>
  <h2>¿Qué web te conviene?</h2>
  <div className={s.formats}>
   {formats.map(({label,text},index)=>{
    const plan=planPrices[index];
    const message="Hola, Ideamos. "+label+". Me interesa el plan "+plan.name+" para mi pyme. ¿Incluye panel de administración y capacitación? ¿Qué gastos tendría después?";
    return <article key={plan.name}>
     <SiteSketch index={index}/>
     <h3>{label}</h3><p>{text}</p>
     <div className={s.cost}>{plan.name}<strong>Desde {plan.price}</strong></div>
     <details className={s.ownership}><summary>¿Qué puedo administrar?</summary><p>{management[index]} Consultanos qué incluye la capacitación.</p></details>
     <a href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)}>Cotizar por WhatsApp</a>
    </article>;
   })}
  </div>
  <div className={s.terms}><p>Precios iniciales en pesos argentinos. Para calcular el primer año, sumá la renovación del dominio, el alojamiento y el soporte que elijas. En una tienda también cuentan las comisiones por cobro. Antes de publicar, acordamos qué podés editar desde el panel y para qué cambios necesitás soporte.</p>
   <a href={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/precios/"}>Comparar todos los planes</a></div>
 </div></section>
}
