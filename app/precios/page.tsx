"use client";
import "../house-style.css";

import Depth from "../../components/Depth";
import PlanIcon from "./PlanIcon";
import {useState,useEffect} from "react";
import {plans,shared} from "./catalog";
import {HomeClosingSections} from "../../components/SharedHomeSections";
import SiteHeader from "../../components/SiteHeader";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import s from "./plans.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const chat=(text:string)=>"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(text);

function Engraving({variant}:{variant:number}){
  return <svg className={s.engraving} viewBox="0 0 260 180" aria-hidden="true" fill="none" stroke="currentColor">
    {Array.from({length:38},(_,i)=><rect key={i} x="60" y="-42" width="190" height="164" rx={18+variant*11}
      transform={`translate(${i*1.45} ${i*1.9}) rotate(${-42+i*(1.8+variant*.42)} 155 40)`}/>)}
  </svg>;
}

export default function PricesPage(){
 const [choice,choose]=useState(0);
 const selected=plans[choice];
 const [amount,enter]=useState("");
 useEffect(()=>{
  const plan=new URLSearchParams(location.search).get("plan");
  const i=plans.findIndex(p=>p.art===plan);
  if(i<0)return;
  const frame=requestAnimationFrame(()=>choose(i));
  return ()=>cancelAnimationFrame(frame);
 },[]);
 const shop=choice>=2;
 const valid=Number.isInteger(+amount)&&+amount>0&&+amount<=100000;
 const recommended=shop?(+amount<=10?2:+amount<=40?3:-1):(+amount===1?0:+amount<=4?1:-1);
 const size=valid?amount+(shop?(+amount===1?" categoría":" categorías"):(+amount===1?" página":" páginas")):"";
 return <main className={s.page}>
   <SiteHeader solid/>
   <section id="inicio" className={s.hero}>
     <div className={s.wrap}>
       <div className={s.intro}>
         <div><p className={s.label}>Diseño web y tiendas online</p>
         <h1>¿Cuánto cuesta <em>una web?</em></h1></div>
         <p>Precios finales en pesos argentinos (ARS). Elegí un plan para ver qué incluye.</p>
       </div>
       <div className={s.lineup}><Depth/>
         {plans.map((plan,i)=><article data-parallax-zone="" id={plan.art} key={plan.art}>
           <div data-relief="" className={s.art}>
             <img src={base+"/media/precios/"+plan.art+".webp"} width="700" height="540" alt="" decoding="async"/>
           </div>
           <h2>{plan.name}</h2>
           <p>{plan.scope}</p>
           <div className={s.amount}><small>Desde</small> {plan.price}</div>
           <a className="site-cta site-cta-outline site-cta-card-link" href="#alcance" onClick={()=>{choose(i);enter("")}} aria-label={"Ver qué incluye el plan "+plan.name}>Ver <span>qué incluye</span><b>plan</b></a>
         </article>)}
       </div>
     </div>
   </section>
   <section id="planes" className={s.explore} tabIndex={-1}>
     <div className={s.wrap}>
       <div>
         <p className={s.label}>Compará los planes</p>
         <h2>¿Qué querés lograr?</h2>
         <div className={s.goals} role="group" aria-label="Elegí tu objetivo">
           {plans.map((plan,i)=><button key={plan.name} aria-pressed={choice===i} aria-controls="alcance" onClick={()=>{choose(i);enter("")}}>
             <PlanIcon art={plan.art}/>
             {plan.goal}
             <span aria-hidden="true"/>
           </button>)}
         </div>
         <details className={s.helper}>
           <summary>¿Qué plan me alcanza?</summary>
           <label>{shop?"Cantidad de categorías de productos":"Cantidad de páginas, incluida la portada"}
             <input type="number" inputMode="numeric" value={amount} min={1} max={100000} placeholder={shop?"Ej. 15":"Ej. 3"} onChange={e=>enter(e.target.value)}/>
           </label>
           <div aria-live="polite">{!amount?null:!valid?"Ingresá una cantidad entera entre 1 y 100.000.":recommended<0?
             <a className="site-cta site-cta-outline site-cta-outline-light" href={chat("Hola, Ideamos. Necesito cotizar un proyecto a medida con "+size+".")}>Pedir una propuesta a medida</a>:
             recommended===choice?"El plan seleccionado cubre esa cantidad.":<button type="button" onClick={()=>choose(recommended)}>Ver {plans[recommended].name} · Desde {plans[recommended].price}</button>}</div>
         </details>
       </div>
       <div id="alcance" className={s.target} tabIndex={-1} aria-live="polite" aria-atomic="true">
         <div className={s.sheet}>
           {plans.map((plan,i)=><div key={plan.art} data-selected={i===choice} className={s.content}>
           <div className={s.mast}>
             <Engraving variant={i}/>
             <h3>{plan.name}</h3>
             <div className={s.rate}>Desde <strong>{plan.price}</strong> ARS</div>
           </div>
           <p>{plan.pitch}</p>
           <ul>{plan.features.map(text=><li key={text}>{text}</li>)}</ul>
           </div>)}
           <details>
             <summary>Incluido en todos los planes</summary>
             <ul>{shared.map(text=><li key={text}>{text}</li>)}</ul>
           </details>
           <a className="site-cta" href={chat("Hola, Ideamos. Me interesa el plan "+selected.name+" para "+selected.goal.toLowerCase()+(size&&recommended===choice?". Necesito "+size:"")+". ¿Me pasan un presupuesto y el plazo de entrega?")}>Cotizar por WhatsApp</a>
         </div>
       </div>
     </div>
     <aside className={s.wrap}>
       <p>¿Tenés dudas o necesitás algo a medida?</p>
       <a className="site-cta site-cta-outline site-cta-outline-light" href={chat("Hola, Ideamos. Quiero coordinar una asesoría sin cargo para elegir el plan para mi proyecto.")}>Agendar una asesoría sin cargo</a>
     </aside>
   </section>
   <HomeClosingSections showAdvisory={false} darkGrid/>
 </main>;
}
