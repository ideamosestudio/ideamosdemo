"use client";

import {useState} from "react";
import {planPrices} from "../../lib/plan-prices";
import {HomeClosingSections} from "../../components/SharedHomeSections";
import SiteHeader from "../../components/SiteHeader";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import s from "./plans.module.css";

const base=process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const plans=[
  {
    art:"cursor", goal:"Promocionar un servicio", scope:"Una sola página",
    pitch:"Si hacés una campaña, llevá a tus clientes a una página que explique la oferta y les permita pedir precio en el momento.",
    features:["Una página con diseño basado en una plantilla premium","Hasta 5 imágenes"]
  },
  {
    art:"capas", goal:"Presentar mi empresa", scope:"Hasta 4 páginas",
    pitch:"Dale a cada servicio su propio espacio. Así podés mostrar trabajos, responder dudas y recibir consultas más concretas.",
    features:["Hasta 4 páginas con diseño a medida","Hasta 20 imágenes"]
  },
  {
    art:"bolsa", goal:"Empezar a vender online", scope:"Hasta 10 categorías",
    pitch:"Si tu catálogo tiene pocas categorías, podés vender online sin limitar la cantidad de productos que cargás en cada una.",
    features:["Hasta 10 categorías con diseño a medida","Carrito y múltiples medios de pago","Administrá tu tienda y cargá productos sin límite"]
  },
  {
    art:"carrito", goal:"Organizar un catálogo amplio", scope:"Hasta 40 categorías",
    pitch:"Cuando vendés muchas líneas de productos, separarlas en categorías ayuda a tus clientes a encontrar lo que buscan y completar la compra.",
    features:["Hasta 40 categorías con diseño a medida","Carrito y múltiples medios de pago","Administrá tu tienda y cargá productos sin límite"]
  }
].map((item,i)=>({...item,...planPrices[i]}));

const shared=["Diseño adaptable a celulares y computadoras","Formulario de contacto y WhatsApp","Enlaces a redes sociales y Google Maps","Animaciones de textos e imágenes y optimización de velocidad"];
const chat=(text:string)=>"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent(text);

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
         <p>Precios finales en pesos argentinos. Elegí un plan para ver qué incluye.</p>
       </div>
       <div className={s.lineup}>
         {plans.map((plan,i)=><article key={plan.art}>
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
           {plans.map((plan,i)=><button key={plan.name} aria-pressed={choice===i} aria-controls="alcance" onClick={()=>choose(i)}>{plan.goal}</button>)}
         </div>
       </div>
       <div id="alcance" className={s.target} tabIndex={-1} aria-live="polite" aria-atomic="true">
         <div key={choice} className={s.sheet}>
           <div><h3>{selected.name}</h3><strong>Desde {selected.price}</strong></div>
           <p>{selected.pitch}</p>
           <ul>{[...selected.features,...shared].map(text=><li key={text}>{text}</li>)}</ul>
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
