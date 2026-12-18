"use client";

import {useState} from "react";
import {plans,shared} from "./catalog";
import {HomeClosingSections} from "../../components/SharedHomeSections";
import SiteHeader from "../../components/SiteHeader";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import s from "./plans.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const chat=(text:string)=>"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(text);

const symbols=[
  <path key="service" d="M5 13h5L24 6v19l-14-6H5a3 3 0 0 1 0-6ZM10 13v6m-4 0 3 8h5l-3-7M27 12q4 3 0 7"/>,
  <path key="company" d="M3 28h26M6 28V8l13-4v24m0-16 7 2v14M10 12h1m3 0h1m-5 5h1m3 0h1m-5 5h1m3 0h1"/>,
  <path key="store" d="M6 11h20l2 17H4Zm5 3V9a5 5 0 0 1 10 0v5M13 21l2 2 5-5"/>,
  <path key="catalog" d="m3 10 13-6 13 6-13 6Zm0 6 13 6 13-6M3 22l13 6 13-6"/>
];

function Engraving({variant}:{variant:number}){
  return <svg className={s.engraving} viewBox="0 0 260 180" aria-hidden="true" fill="none" stroke="currentColor">
    {Array.from({length:38},(_,i)=><rect key={i} x="60" y="-42" width="190" height="164" rx={18+variant*11}
      transform={`translate(${i*1.45} ${i*1.9}) rotate(${-42+i*(1.8+variant*.42)} 155 40)`}/>)}
  </svg>;
}

export default function PricesPage(){
 const [choice,choose]=useState(0);
 const selected=plans[choice];
 return <main className={s.page}>
   <SiteHeader solid/>
   <section id="inicio" className={s.hero}>
     <div className={s.wrap}>
       <div className={s.intro}>
         <div><p className={s.label}>Diseño web y tiendas online</p>
         <h1>¿Cuánto cuesta <em>una web?</em></h1></div>
         <p>Precios finales en pesos argentinos (ARS). Elegí un plan para ver qué incluye.</p>
       </div>
       <div className={s.lineup}>
         {plans.map((plan,i)=><article id={plan.art} key={plan.art}>
           <div className={s.art}>
             <img src={base+"/media/precios/"+plan.art+".webp"} width="700" height="540" alt="" decoding="async"/>
           </div>
           <h2>{plan.name}</h2>
           <p>{plan.scope}</p>
           <div className={s.amount}><small>Desde</small> {plan.price}</div>
           <a href="#alcance" onClick={()=>choose(i)} aria-label={"Ver qué incluye el plan "+plan.name}>Ver <span>qué incluye</span><b>plan</b></a>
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
           {plans.map((plan,i)=><button key={plan.name} aria-pressed={choice===i} aria-controls="alcance" onClick={()=>choose(i)}>
             <svg width="31" height="31" viewBox="0 0 32 32" aria-hidden="true" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" fill="none">{symbols[i]}</svg>
             {plan.goal}
             <span aria-hidden="true"/>
           </button>)}
         </div>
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
           <a href={chat("Hola, Ideamos. Me interesa el plan "+selected.name+" para "+selected.goal.toLowerCase()+". ¿Me pasan un presupuesto y el plazo de entrega?")}>Cotizar por WhatsApp</a>
         </div>
       </div>
     </div>
     <aside className={s.wrap}>
       <p>¿Tenés dudas o necesitás algo a medida?</p>
       <a href={chat("Hola, Ideamos. Quiero coordinar una asesoría sin cargo para elegir el plan para mi proyecto.")}>Agendar una asesoría sin cargo</a>
     </aside>
   </section>
   <HomeClosingSections showAdvisory={false} darkGrid/>
 </main>;
}
