"use client";
import {useEffect,useState,useRef,type ReactNode} from "react";
import ContactLeadForm from "../../components/ContactLeadForm";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import {signal} from "../../lib/measurement";
import a from "../[servicio]/ads.module.css";
import c from "../[servicio]/campaign.module.css";
import x from "../posicionamiento-web/overview.module.css";
import m from "./marketing.module.css";

const media=(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/";
const scenes=[
 ["Redes sociales","Que conozcan tu marca"],
 ["Google","Que encuentren tu negocio"],
 ["Tu web","Que te pidan presupuesto"]
];
const examples=[
 {label:"Servicios",photo:"servicios/recepcion",steps:[
 ["Google","Estudio de arquitectura","Una búsqueda con intención","Alguien quiere reformar su casa y busca estudios de arquitectura en su zona.","Elegimos las búsquedas y las zonas donde vale la pena aparecer."],
 ["Sitio web","Reformas integrales","La experiencia genera confianza","En la web encuentra obras parecidas a la que imagina y revisa qué incluye el servicio.","Organizamos proyectos, fotos y preguntas frecuentes para facilitar la decisión."],
 ["WhatsApp","¿Trabajan en mi barrio?","Una consulta concreta","Cuenta dónde vive, qué quiere cambiar y cuándo le gustaría empezar.","Preparamos un contacto que reúne los datos necesarios para cotizar."],
 ["Agenda","Reunión confirmada","Del mensaje a la reunión","El estudio acuerda una primera visita para evaluar la obra.","Registramos qué consultas llegaron a una reunión y cuáles se convirtieron en contratos."]
 ]},
 {label:"Tienda online",photo:"servicios/coral",steps:[
 ["Instagram","Nueva colección","Un producto llama la atención","Una corredora guarda una publicación de zapatillas para entrenar.","Creamos piezas que muestran el producto en uso y llevan a su ficha."],
 ["Tienda","Guía de talles","Las dudas se resuelven en la web","Compara talles, revisa el precio y confirma que hay stock.","Ordenamos la información para que sea fácil elegir desde el celular."],
 ["Envíos","¿Llega antes del sábado?","Una respuesta a tiempo","Antes de pagar, consulta cuándo recibiría su compra.","Facilitamos la consulta sin perder el producto que eligió."],
 ["Tienda","Compra confirmada","La compra se completa","Elige el envío y paga desde el celular.","Medimos pedidos pagados y revisamos cuánto costó conseguir cada venta."]
 ]},
 {label:"Empresas",photo:"sectores/metalurgicas",steps:[
 ["Google","Corte láser de chapa","Una empresa busca proveedor","El responsable de compras necesita fabricar una serie de piezas.","Trabajamos términos técnicos que usa el comprador para buscar proveedores."],
 ["Catálogo","Materiales y espesores","¿Pueden hacer el trabajo?","Comprueba qué espesores admite el taller y si realiza entregas en su planta.","Publicamos capacidades y condiciones para atraer pedidos que puedas atender."],
 ["Presupuesto","¿Les paso el plano?","El pedido llega con datos","Envía el plano, las cantidades y el plazo que necesita.","Simplificamos el envío de especificaciones para tu equipo comercial."],
 ["Ventas","Cotización enviada","Una oportunidad para seguir","El proveedor cotiza el trabajo y acuerda una fecha de seguimiento.","Relacionamos el origen de la consulta con la cotización y la orden de compra si se concreta."]
 ]},
 {label:"Comercio local",photo:"floreria/ramo-mini",steps:[
 ["Instagram","Ramos de temporada","Una foto le da una idea","Sofía guarda una publicación de una florería para el cumpleaños de su mamá.","Mostramos los productos disponibles y cómo encargarlos."],
 ["Google","Flores en Palermo","Una búsqueda cerca de casa","Busca una entrega para hoy y reconoce la florería que vio en Instagram.","Trabajamos el SEO local y los anuncios en las zonas donde hacés entregas."],
 ["WhatsApp","¿Me lo entregan hoy?","Una consulta por WhatsApp","Sofía confirma el precio y coordina el horario de entrega.","Conectamos la ficha del producto con el canal de atención."],
 ["Pedido","Entrega confirmada","El regalo llega a destino","Sofía paga el pedido y su mamá recibe el ramo.","Verificamos cuántos mensajes terminaron en ventas cobradas."]
 ]}
];
export function Showcase(){
 const [i,set]=useState(0),[paused,pause]=useState(true);
 useEffect(()=>{
  const mq=matchMedia("(prefers-reduced-motion: reduce)");
  const update=()=>pause(mq.matches);
  update();mq.addEventListener("change",update);
  return ()=>mq.removeEventListener("change",update)
 },[]);
 useEffect(()=>{
  if(paused)return;
  const id=setInterval(()=>{if(!document.hidden&&scrollY<innerHeight)set(n=>(n+1)%3)},4800);
  return ()=>clearInterval(id)
 },[paused]);
 return <div className={a.window+" "+x.window}>
  <div className={x.dock}>
   <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
    {i===0?<><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.2"/></>:i===1?<><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></>:<path d="M4 17A9 9 0 1 1 9 21L3 22Z M8 10h8m-8 4h5"/>}
   </svg>
   <div key={i}><small>{scenes[i][0]} · Ejemplo</small>{scenes[i][1]}</div>
   <button aria-label={paused?"Reproducir ejemplos":"Pausar ejemplos"} onClick={()=>pause(!paused)}><svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={paused?"M4 2v12l10-6Z":"M3 2h4v12H3zM9 2h4v12H9z"}/></svg></button>
  </div>
 </div>
}
function Journey(){
 const [sector,pick]=useState(0),[i,set]=useState(0);
 const example=examples[sector];
 const [channel,phrase,heading,story,action]=example.steps[i];
 return <section className={x.paths+" "+m.journey} id="ejemplo"><div className={x.wrap+" "+x.split}>
  <div><span className={a.tag}>Ejemplos por rubro</span>
   <h2>¿Cómo llega un cliente a tu negocio?</h2>
   <label className={m.sector}>Elegí un ejemplo<select value={sector} onChange={e=>{pick(Number(e.target.value));set(0)}}>
    {examples.map((item,j)=><option key={item.label} value={j}>{item.label}</option>)}</select></label>
   <div className={m.tabs} role="group" aria-label="Etapas del recorrido">{["Descubre","Evalúa","Consulta","Resultado"].map((item,j)=><button key={item} aria-pressed={j===i} onClick={()=>{set(j);signal("marketing_ejemplo",{etapa:item,rubro:example.label})}}>{item}</button>)}</div>
   <div aria-live="polite" className={m.step}><h3>{heading}</h3><p>{story}</p></div>
  </div>
  <div className={m.preview}>
   <div className={m.picture}>
    <img key={sector} src={media+example.photo+".webp"} width="608" height="411" alt="" loading="lazy" fetchPriority="low"/>
    <div key={sector+"-"+i} data-step={i}><small>{channel} · {i+1} de 4</small>
     <strong>{phrase}</strong>
     {i===2&&<span>Te respondemos por acá</span>}
     {i===3&&<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m7 12 3 3 7-7"/></svg>}
    </div>
   </div>
   <div className={m.progress}><i style={{width:(i+1)*25+"%"}}/></div>
   <div className={m.caption}><span className={a.tag}>Qué hacemos en Ideamos</span><p>{action}</p></div>
  </div>
 </div></section>
}
const fmt=new Intl.NumberFormat("es-AR");
const goals=[
 ["Quiero delegar el marketing","Coordinamos estrategia, contenidos, diseño y seguimiento con un solo equipo."],
 ["Necesito ordenar mi estrategia","Revisamos tu web y tus canales para detectar dónde se pierden oportunidades."],
 ["Quiero más consultas y ventas","Revisamos tus campañas, la oferta y el camino que recorre el cliente para comprar."],
 ["Quiero aparecer en Google","Analizamos qué busca tu cliente y si te conviene empezar con SEO, Google Ads o ambos."],
 ["Quiero mejorar mis redes","Revisamos tus publicaciones y definimos qué contenido y campañas probar en Meta."]
];
function Balance({amount,unit,sales}:{amount:number;unit:number;sales:number}){
 const [count,change]=useState(sales);
 const maximum=Math.max(10,2*sales);
 const difference=count*unit-amount;
 const state=difference<0?"Faltan $"+fmt.format(-difference)+" para cubrir la inversión":difference===0?"Cubriste la inversión":"Superaste la inversión por $"+fmt.format(difference);
 return <div className={m.balance}>
  <label htmlFor="ventas">Probá con otra cantidad <b>{fmt.format(count)} {count===1?"venta":"ventas"}</b></label>
  <div className={m.track}>
   <i style={{width:(count/maximum*100)+"%"}}/>
   <em style={{left:(sales/maximum*100)+"%"}}/>
   <input id="ventas" type="range" min="0" max={maximum} value={count} aria-valuetext={fmt.format(count)+" ventas"} onChange={e=>change(Number(e.target.value))}/>
  </div>
  <output htmlFor="ventas">{state}</output>
  <small>Después de marketing, antes de gastos fijos e impuestos.</small>
 </div>
}
const sources=["Recomendaciones","Google","Redes sociales","Mi web o tienda","Varios canales","Estoy empezando"];
function suggest(offer:string,source:string,goal:string){
 if(!goal&&!source&&!offer)return "";
 const product=offer==="Productos"||offer==="Productos y servicios";
 const current=source==="Google"||source==="Mi web o tienda";
 const next=goal===goals[4][0]?"Redes y Meta Ads. Probemos qué contenidos generan consultas.":
 goal===goals[3][0]?"SEO y Google Ads. Revisemos las búsquedas de tu rubro y el presupuesto disponible.":
 goal===goals[0][0]||goal===goals[1][0]?goals.find(([name])=>name===goal)?.[1]:
 current?(product?"Tienda online. Revisemos dónde se frena la compra.":"Diseño web. Revisemos si es fácil pedir una propuesta desde el celular."):
 source==="Redes sociales"&&product?"Tienda online y redes. Conectemos cada publicación con su producto.":
 product?"Tienda online y Google Ads. Empecemos por los productos con mejor margen.":
 offer==="Soluciones para empresas"?"SEO y catálogo técnico. Prioricemos las búsquedas de quienes piden cotización.":
 "SEO local y Google Ads. Revisemos qué buscan en tu zona y cómo te contactan.";
 return next;
}
export function Campaign({children,questions}:{children:ReactNode;questions:ReactNode}){
 const [version,reset]=useState(0);
 const [cost,spend]=useState("100000"),[margin,earn]=useState("20000"),[include,toggle]=useState(false);
 const [kind,category]=useState(""),[source,channel]=useState("");
 const [goal,choose]=useState(""),[offer,describe]=useState("");
 useEffect(()=>{
  const link=document.querySelector("[data-redes]");
  const selectSocial=()=>choose(goals[4][0]);
  link?.addEventListener("click",selectSocial);
  return ()=>link?.removeEventListener("click",selectSocial)
 },[]);
 const dialog=useRef<HTMLDialogElement>(null);
 const amount=Number(cost),unit=Number(margin),sales=Math.ceil(amount/unit);
 const valid=amount>0&&unit>0;
 const estimate=valid?"Inversión mensual de $"+fmt.format(amount)+" y margen por venta de $"+fmt.format(unit)+".":"";
 const recommendation=suggest(kind,source,goal);
 const message=["Hola, Ideamos. Quisiera coordinar una asesoría sin cargo de marketing digital.",kind,source&&"Mis clientes llegan por "+source.toLowerCase()+".",goal,offer.trim(),(goal||(kind&&source))&&recommendation&&"Sugerencia de la web: "+recommendation,include&&estimate].filter(Boolean).join("\n");
 return <>
  {children}
  <Journey/>
  <section className={m.calc} id="inversion"><div className={x.wrap+" "+x.split}>
   <div><span className={a.tag}>Calculadora · Ejemplo en pesos argentinos</span>
    <h2>¿Cuántas ventas cubren tu inversión?</h2>
    <p>Sumá publicidad y honorarios. Para calcular el margen de cada venta, restale al precio lo que te cuesta entregar el producto o prestar el servicio.</p>
    {([["Inversión mensual",cost,spend],["Margen por venta",margin,earn]] as const).map(([label,value,update])=>
     <label key={label}>{label}<span>$<input inputMode="numeric" maxLength={15} value={value?fmt.format(Number(value)):""} onChange={e=>update(e.target.value.split(",")[0].replace(/\D/g,"").slice(0,11))}/></span></label>)}
    <button className={x.link} onClick={()=>{spend("100000");earn("20000");toggle(false);reset(v=>v+1)}}>Restablecer ejemplo</button>
   </div>
   <div className={m.result}>
    <span className={a.tag}>Para cubrir el costo mensual</span>
    <div aria-live="polite">{valid?<><strong key={sales}>{fmt.format(sales)} {sales===1?"venta":"ventas"}</strong>
     <p>{fmt.format(sales)} × ${fmt.format(unit)} de margen = ${fmt.format(sales*unit)}.</p>
     </>:<p>Ingresá dos importes mayores que cero.</p>}</div>
    {valid&&<Balance key={amount+"-"+unit+"-"+version} amount={amount} unit={unit} sales={sales}/>}
    <label><input type="checkbox" disabled={!valid} checked={include&&valid} onChange={e=>toggle(e.target.checked)}/>Incluir los importes en mi consulta</label>
    <a className={x.cta+" site-cta"} href="#contacto-servicio">Revisar mi inversión</a>
   </div>
  </div></section>
  {questions}
  <section className={x.end} id="contacto-servicio">
   <img className={x.backdrop} src={media+"organico/equipo.webp"} width="1254" height="411" loading="lazy" alt="Dos personas revisan una estrategia en una computadora"/>
   <div className={x.wrap+" "+x.split}>
    <div className={x.invite}><h2>Tu próximo cliente <em>puede estar buscándote</em></h2>
     <p>Contanos qué hacés y qué querés conseguir. Te orientamos en una asesoría sin cargo y te preparamos una propuesta en menos de 48 horas.</p></div>
    <div id="propuesta" className={c.contact+" "+x.form}>
     <h3>¿Por dónde empezar?</h3>
     <div className={m.pair}>
      <label>¿Qué ofrecés?<select value={kind} onChange={e=>category(e.target.value)}><option value="">Elegí una opción</option>{["Productos","Servicios","Soluciones para empresas","Productos y servicios"].map(v=><option key={v}>{v}</option>)}</select></label>
      <label>¿Cómo te conocen?<select value={source} onChange={e=>channel(e.target.value)}><option value="">Elegí un canal</option>{sources.map(v=><option key={v}>{v}</option>)}</select></label>
     </div>
     <label>¿Qué querés mejorar?<select value={goal} onChange={e=>choose(e.target.value)}><option value="">Quiero asesoramiento</option>{goals.map(([name])=><option key={name}>{name}</option>)}</select></label>
     {(goal||(kind&&source))&&<p className={m.suggestion} aria-live="polite"><b>Para empezar</b> {recommendation}</p>}
     <label>Rubro y zona <small>(opcional)</small><input value={offer} maxLength={220} onChange={e=>describe(e.target.value)} placeholder="Ej. Estudio contable en Córdoba"/></label>
     {include&&valid&&<p>{estimate} <button className={x.link} onClick={()=>toggle(false)}>Quitar</button></p>}
     <div className={c.channels}><a className={x.cta+" site-cta"} onClick={()=>signal("marketing_whatsapp_clic",{ubicacion:"propuesta"})} href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(message)}>Consultar por WhatsApp</a>
      <button className={c.emailLink+" site-cta site-cta-outline"} aria-haspopup="dialog" onClick={()=>dialog.current?.showModal()}>Consultar por email</button></div>
     <dialog className={c.emailBox} ref={dialog} aria-labelledby="email-title" data-lenis-prevent="">
      <button className={c.closeEmail} aria-label="Cerrar" onClick={()=>dialog.current?.close()}>×</button>
      <h3 id="email-title">Consultar por email</h3><p>{message}</p><ContactLeadForm service="marketing-digital" context={message}/>
     </dialog>
    </div>
   </div>
  </section>
 </>
}
