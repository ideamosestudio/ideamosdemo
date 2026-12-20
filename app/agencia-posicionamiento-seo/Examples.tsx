"use client";
import {useBusiness,measure,industries,brands} from "./Journey";
import {useState} from "react";
import a from "../[servicio]/ads.module.css";
import scan from "./scanner.module.css";
import {SectorArt} from "./SectorArt";
import x from "./organic.module.css";
import {Illustration} from "./Illustration";


const previews=[
 ["Google","El bloqueo impide que Google lea el producto.","Google ya puede leer la ficha y evaluar si la muestra."],
 ["Búsqueda","El título no aclara qué vende el negocio.","El cliente sabe qué material ofrecés y que trabajás a medida."],
 ["Google Maps","Sin dirección ni horarios. Hay que llamar para saber si abre.","Ajuste de frenos · Cerca del Parque Rivadavia, Caballito. Turnos por WhatsApp."],
 ["Producto","Faltan las medidas y la disponibilidad.","La medida elegida está en stock y lista para enviar."],
 ["Directorio","El cliente no tiene cómo confirmar la relación.","El cliente puede consultar tu ficha en el sitio del fabricante."],
 ["Asistentes","La web no aclara si el precio incluye el embalaje.","La web confirma qué incluye el servicio y en qué zona."]
];
export function Preview({visible,index,before,after}:{visible:boolean;index:number;before:string;after:string}){
 const [improved,set]=useState(true);
 const {sector}=useBusiness();
 const custom=index===5&&sector!==null?sectors[sector]:null;
 const [label,old,next]=previews[index];
 return <div className={x.preview} data-illuminate="">
  <div className={x.stage} data-active={improved}>
   <div className={x.compareBar}>
    <small>Ejemplo · {label}</small>
    <div className={x.toggle} role="group" aria-label={"Comparar ejemplo de "+label}>
     {["Antes","Después"].map((title,i)=><button key={title} aria-pressed={improved===!!i} onClick={()=>set(!!i)}>{title}</button>)}
    </div>
   </div>
   {index===2&&<div className={x.searchLocal}>Taller de bicis en Caballito abierto el sábado</div>}
   {visible&&(custom&&sector!==null?<div className={x.sectorResult} key={sector+String(improved)}>
    <SectorArt sector={sector}/><div><small>{brands[sector]}</small>{custom.question}</div>
   </div>:<Illustration key={String(improved)} index={index} active={improved}/>)}
  </div>
  <div className={x.sample} role="status" aria-atomic="true">
   {custom?<><strong>{improved?"Web detallada":"Web genérica"}</strong><span>{improved?custom.answer:custom.unknown}</span></>:<>
   <strong>{index===2&&improved?"Taller Rueda · ":index===3?"Casa Lino · ":index===0&&sector===2?"Casa Lino · ":""}{improved?after:before}</strong>
   <span>{improved?next:old}</span></>}
  </div>
 </div>
}

const sectors=[
 {
  question:"¿Instalan aires en Belgrano? ¿Qué incluye el precio?",
  generic:"Instalamos equipos de aire acondicionado. Consultanos.",title:"Instalación de aires en Belgrano",
  detail:"Incluye soportes y 3 metros de cañería. Cada metro extra se cobra aparte.",
  missing:"Me falta saber si llegan a mi barrio y qué cubre el precio.",clear:"Puedo pedir un presupuesto y avisar si necesito más de 3 metros.",
  query:"instalación de aire en Belgrano",answer:"Sí. Incluyen soportes y 3 metros de cañería. Si necesitás más, se cotiza aparte.",unknown:"La web ofrece instalación, pero no confirma si llega a Belgrano ni qué incluye."
 },
 {
  question:"¿Arreglan frenos de bici los sábados en Caballito?",
  generic:"Taller de bicicletas. Atención personalizada.",title:"Frenos de bici en Caballito",
  detail:"Sábados de 9 a 13. Reservá por WhatsApp.",
  missing:"Tengo que preguntar si trabajan los sábados y si arreglan frenos.",clear:"Ya sé cuándo abren y cómo reservar mi turno.",
  query:"taller de bicis en Caballito sábado",answer:"Sí. El taller ajusta frenos los sábados de 9 a 13 en Caballito. Pedí turno por WhatsApp.",unknown:"Es un taller de bicicletas. No publica el barrio, los arreglos ni los horarios."
 },
 {
  question:"¿Envían sábanas de 160 × 200 a Rosario?",
  generic:"Ropa de cama de primera calidad. Hacemos envíos.",title:"Sábanas de algodón de 160 × 200 cm",
  detail:"En stock. Entregamos en Rosario en 3 a 5 días hábiles.",
  missing:"No sé si hay de mi medida ni si llegan a Rosario.",clear:"Encontré la medida que busco y sé cuándo llegaría el pedido.",
  query:"sábanas 160 × 200 envío a Rosario",answer:"Sí. Hay stock de esa medida y la entrega en Rosario tarda de 3 a 5 días hábiles.",unknown:"La tienda ofrece envíos, pero no indica las medidas, el stock ni los destinos."
 },
 {
  question:"¿Hacen el alta del monotributo online?",
  generic:"Estudio contable. Soluciones para personas y empresas.",title:"Alta en el monotributo por videollamada",
  detail:"Atendemos en toda la Argentina. Pedí turno por email.",
  missing:"Tengo que preguntar si hacen ese trámite a distancia.",clear:"Puedo reservar por email sin tener que ir al estudio.",
  query:"contador online alta monotributo",answer:"Sí. El estudio ofrece el alta por videollamada en toda la Argentina. Los turnos se piden por email.",unknown:"La página no especifica si el estudio gestiona altas ni si atiende online."
 },
 {
  question:"¿Fabrican 500 cajas a medida?",
  generic:"Fabricamos embalajes para empresas. Pedí tu cotización.",title:"Cajas de cartón a medida desde 300 unidades",
  detail:"Mandá medidas y cantidad por email. Cotizamos en dos días hábiles.",
  missing:"No sé si fabrican mi medida ni cuál es el pedido mínimo.",clear:"Mi pedido supera el mínimo. Ya sé qué datos enviar para cotizar.",
  query:"fabricante de cajas a medida 500 unidades",answer:"Sí. Fabrican desde 300 unidades. Para cotizar las 500, enviá las medidas y la cantidad por email.",unknown:"La web habla de embalajes, pero no confirma medidas especiales ni cantidades mínimas."
 }
];

export function AssistantExample(){
 const {sector:chosen,choose}=useBusiness();
 const sector=chosen??2;
 const [full,set]=useState(false);
 const [view,inspect]=useState(0);
 const item=sectors[sector];
 const title=full?item.title:item.generic;
 const views=["Cliente","Google","IA"];
 return <div className={x.split} data-illuminate="">
  <div className={scan.intro}>
   <span className={a.tag}>SEO y respuestas de IA</span>
   <h2>¿Qué se entiende de tu web?</h2>
   <p>Elegí tu rubro y compará qué entienden un cliente, Google y una IA.</p>
   <p>Con SEO y GEO aclaramos tu oferta. Cada IA elige qué fuentes citar.</p>
   <a className={a.secondaryLink} href="https://developers.google.com/search/docs/appearance/ai-features?hl=es">Cómo lo explica Google</a>
   <label>Tu rubro
    <select value={sector} onChange={e=>{choose(Number(e.target.value));measure("simulador","rubro")}}>
     {industries.map((label,i)=><option key={label} value={i}>{label}</option>)}
    </select>
   </label>

  </div>
  <div className={scan.lab}>
   <div className={scan.question}><SectorArt sector={sector}/><small>Ejemplo · {brands[sector]}</small><h3>{item.question}</h3></div>
   <div className={scan.versions} role="group" aria-label="Información disponible en la web">
    <button aria-pressed={!full} onClick={()=>{set(false);measure("simulador","generica")}}>Web genérica</button>
    <button aria-pressed={full} onClick={()=>{set(true);measure("simulador","detallada")}}>Web detallada</button>
   </div>
   <div className={scan.source} key={sector+"-"+full+"-"+view}>
    <small>{["Servicio a domicilio","Ubicación y horarios","Ficha de producto","Turnos del estudio","Ficha técnica"][sector]}</small>
    <strong>{title}</strong>{full&&<span>{item.detail}</span>}
   </div>
   <div className={scan.views} role="group" aria-label="Ver la página desde la perspectiva de">
    {views.map((label,i)=><button key={label} aria-pressed={view===i} onClick={()=>{inspect(i);measure("simulador",label)}}>
     <svg width="19" height="19" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8">
      <path d={["M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21v-2a8 6 0 0 1 16 0v2Z","M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6","M5 4h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H9l-5 4v-4H3V6a2 2 0 0 1 2-2ZM8 9h8m-8 4h5"][i]}/>
     </svg>{label}</button>)}
   </div>
   <div className={scan.result} role="status" aria-atomic="true">
    <div key={sector+"-"+full+"-"+view}>
     {view===0?<><small>Lo que pienso como cliente</small>{full?item.clear:item.missing}</>:
      view===1?<><small>Búsqueda simulada</small>«{item.query}»<strong>{full?item.title:item.generic}</strong></>:
      <><small>Una posible respuesta de IA</small>{full?item.answer:item.unknown}</>}
    </div>
   </div>
  </div>
 </div>
}
