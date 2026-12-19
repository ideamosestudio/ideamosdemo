import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import s from "./adsProposal.module.css";

type Props = {
 step:number; total:number; ready:boolean; choices:string[]; picked?:string;
 scope:number; answers:Record<string,string>; estimate:string; attach:boolean;
 message:string; modified:boolean; onEdit:(text:string)=>void; onRestore:()=>void; onAttach:(value:boolean)=>void;
 onPick:(i:number)=>void; onBack:()=>void; onNext:()=>void; onClose:()=>void; onSend:()=>void;
};
const stages=[
 ["¿Qué querés conseguir?","Objetivo","publicamos"],
 ["¿Ya hiciste campañas en Google?","Campaña","configuramos"],
 ["¿Qué medís hoy?","Medición","chart"],
 ["¿Cuándo te gustaría empezar?","Plazo","brief"]
];

export function proposalText(scope:number,answers:Record<string,string>,estimate:string){
 const goal=["Quiero recibir más consultas","Quiero vender más en mi tienda online"][scope]??"Quiero saber si me conviene anunciarme";
 const campaign:Record<string,string>={"Primera campaña":"Sería mi primera campaña.","Cuenta activa":"Ya tengo una campaña activa.","Cuenta pausada":"Tengo una campaña pausada."};
 const tracking:Record<string,string>={"Sin configurar":"Todavía no configuré la medición.",Consultas:"Hoy registro las consultas.","Ventas confirmadas":"Hoy registro las ventas confirmadas."};
 const when=answers["Plazo deseado"];
 return [
  "Hola, Ideamos. "+goal+" con Google Ads.",
  [campaign[answers.Campañas],tracking[answers["Medición actual"]],when&&when!=="A definir"?"Me gustaría empezar "+when.toLowerCase()+".":""].filter(Boolean).join(" "),
  estimate?"Mi cálculo orientativo en ARS · "+estimate.replace(/\.$/, "")+".":"",
  "¿Me pasan una propuesta con la pauta sugerida y los honorarios por separado?"
 ].filter(Boolean).join("\n\n");
}

export default function AdsProposal(p:Props){
 const [title,stage,icon]=stages[p.step];
 const last=p.step===p.total-1;
 const heading=["Más consultas","Ventas online"][p.scope]??"Tu campaña de Google Ads";
 const recommendation=p.scope===0?"Empecemos por las búsquedas en tu zona. Midamos qué contactos se convierten en clientes.":p.scope===1?"Revisemos tu catálogo y el registro de compras para medir cuánto cuesta cada venta.":"Definamos qué querés vender, en qué zona y cuánto margen te deja cada venta.";
 return <>
  <div className={s.top}>
   <span>Google Ads</span>
   <button type="button" aria-label="Cerrar" onClick={p.onClose}><svg aria-hidden="true" width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4l12 12M16 4 4 16"/></svg></button>
  </div>
  <div className={s.content} key={p.ready?"result":p.step}>
   {!p.ready&&<progress aria-label="Avance de tu consulta" value={p.step+1} max={p.total} className={s.sr}/>}
   {!p.ready&&<div className={s.progress} aria-hidden="true">{stages.map(([,name],i)=><i key={name} data-on={i<=p.step}/>)}</div>}
   <div className={s.heading}>
    <div>
     <span>{p.ready?"Nuestra recomendación":stage+" · "+(p.step+1)+" de "+p.total}</span>
     <h2 tabIndex={-1} id="propuesta-titulo">{p.ready?heading:title}</h2>
    </div>
    <img loading="lazy" decoding="async" alt="" width="84" height="84" src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/edicion/ads-"+(p.ready?"consulta":icon)+".webp"}/>
   </div>
   {p.ready?<>
    <p>{recommendation}</p>
    <div className={s.editor}>
     <div><label htmlFor="mensaje-ads">Tu mensaje de WhatsApp</label>
      {p.modified&&<button type="button" onClick={p.onRestore}>Restaurar</button>}
     </div>
     <textarea id="mensaje-ads" rows={6} value={p.message} maxLength={1500} onChange={e=>p.onEdit(e.target.value)}/>
     <small>Podés editarlo acá. Vos lo enviás desde WhatsApp.</small>
    </div>
   </>:<>
    <div className={s.options} role="group" aria-labelledby="propuesta-titulo">
     {p.choices.map((choice,i)=><button type="button" key={choice} aria-pressed={p.picked===choice} onClick={()=>p.onPick(i)}>{choice}<i aria-hidden="true"/></button>)}
    </div>
    {p.estimate&&p.step===0&&<label className={s.include}>
      <input type="checkbox" checked={p.attach} onChange={e=>p.onAttach(e.target.checked)}/>
      <span><b>Incluir mi cálculo en la consulta</b>{p.estimate}</span>
    </label>}
   </>}
  </div>
  <div className={s.bottom}>
   {(p.ready||p.step>0)&&<button className={s.back} type="button" onClick={p.onBack}>{p.ready?"Cambiar respuestas":"Volver"}</button>}
   {p.ready?p.message.trim()?<a className="orange-cta" target="_blank" rel="noreferrer" onClick={p.onSend}
    href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(p.message.trim())}>Abrir WhatsApp
    <svg width="12" height="12" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.8" fill="none" aria-hidden="true"><path d="M2 14 14 2M3 2h11v11"/></svg></a>
    :<button disabled type="button">Abrir WhatsApp</button>
    :<button type="button" className={p.picked?"orange-cta":undefined} disabled={!p.picked} onClick={p.onNext}>{last?"Ver recomendación":"Continuar"}</button>}
  </div>
 </>
}
