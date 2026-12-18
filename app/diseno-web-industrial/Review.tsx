"use client";
import {buttonContact,contactDestination} from "../../lib/measurement";
import {useRef,useState} from "react";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import Glyph from "./Glyph";
import {measure} from "./Journey";
import s from "./review.module.css";

const focus:Record<string,string>={
 industrial:"rodillos para cintas transportadoras",metalurgicas:"corte láser de inoxidable",
 constructoras:"ampliación de naves industriales",logistica:"distribución de pallets a Rosario",
 "empresas-de-ingenieria":"cálculo de estructuras metálicas","fabricantes-de-maquinaria":"cintas para cereal",
 "proveedores-industriales":"rodamientos 6204"
};
const areas=["Google","Búsquedas con IA","Uso en celular","Calidad de las consultas","Credibilidad"];
const icons=["search","ai","phone","chat","trust"] as const;
const problems=[
 ["Google muestra primero a mi competencia","Elegí una búsqueda concreta y mirá qué página de tu sitio aparece. Si aparece la página de inicio, revisemos si conviene crear una página para ese servicio con ejemplos y un botón para pedir presupuesto."],
 ["El catálogo queda perdido en un PDF","Pasemos las referencias a fichas web que se puedan buscar y compartir. El PDF queda disponible para quien necesita descargarlo."],
 ["Mi equipo responde siempre las mismas preguntas","Podemos responder las tres preguntas más frecuentes en la ficha de cada producto."],
 ["Me piden precio sin darme los datos","Probemos el formulario con un pedido real. Si ventas necesita volver a preguntar algo para cotizar, sumemos ese dato a la consulta."],
 ["La web muestra poco de lo que hacemos","Elijamos un trabajo difícil. Con fotos del proceso, el alcance y una decisión técnica podemos mostrar por qué confiaron en vos."]
];

type Props={slug?:string;title?:string;checks?:[string,string][]};
export default function Review({slug="industrial",title="empresas industriales",checks}:Props){
 const [answers,setAnswers]=useState<string[]>([]);
 const heading=useRef<HTMLDivElement>(null);
 const subject=focus[slug];
 const questions=[
   ["¿Aparecés en Google cuando buscan «"+subject+"»?","Revisá en Search Console qué página recibe esa búsqueda. Sumá aplicaciones y ejemplos concretos si solo aparece la portada."],
   ["Si una IA lee tu página, ¿explica bien qué vendés y a quién?","Publicá en texto qué ofrecés, dónde trabajás y qué límites tiene el servicio. Repetí la consulta y contrastá la respuesta con la ficha."],
   ["¿Podés pedir precio desde el celular sin copiar datos ni hacer zoom?","Probá el recorrido con una sola mano. Dejá el botón de consulta junto a la ficha y conservá la referencia al abrir WhatsApp."],
   checks?.[slug==="logistica"?3:slug==="proveedores-industriales"?2:4]??["¿Ventas puede cotizar con los datos que recibe en el primer mensaje?","Pedí modelo, cantidad, medidas y destino antes de abrir la conversación con ventas."],
   ["¿Mostrás trabajos reales con fotos y referencias comprobables?","Documentá un proyecto autorizado. Explicá qué pidió el cliente, qué resolviste y quién puede dar una referencia."]
 ];
 const step=answers.length;
 const done=step===areas.length;
 function go(next:string[]){
   setAnswers(next);
   if(next.length===1 && step===0)measure("audit_start",{sector:slug});
   if(next.length===areas.length){
     document.dispatchEvent(new Event("industrial-review"));
     measure("audit_complete",{sector:slug});
   }
   requestAnimationFrame(()=>{
     const node=heading.current;
     node?.focus({preventScroll:true});
     if(node && (node.getBoundingClientRect().top<86 || node.getBoundingClientRect().bottom>innerHeight-155))
       node.scrollIntoView({block:"start",behavior:"instant"});
   });
 }
 const report=["Revisión web para "+title,...answers.map((answer,i)=>areas[i]+" · "+answer+"\n"+questions[i][0]+(answer==="Sí"?"":"\n"+questions[i][1]))].join("\n\n");
 function download(){
   const a=document.createElement("a");
   a.href=URL.createObjectURL(new Blob([report,checks?"\n\nPara revisar con tu equipo\n"+checks.map(([question])=>question).join("\n"):""],{type:"text/plain;charset=utf-8"}));
   a.download="revision-"+slug+".txt";
   a.click();
   setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 }
 function share(){
   buttonContact("diagnostico");window.open(contactDestination("https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. ¿Qué cambiarían primero?\n"+report)),"_blank","noopener,noreferrer");
   if(navigator.doNotTrack!=="1") measure("contact_intent",{placement:"autoevaluacion",sector:slug});
 }
 const image=slug==="industrial"?"edicion/torno":slug==="proveedores-industriales"?"edicion/repuestos":"sectores/"+slug;
 return <div className={s.review} data-rubro={slug}>
   <div className={s.opportunities}>
     <div className={s.photo}>
       <img loading="lazy" decoding="async" src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/"+image+".webp"} alt=""/>
       <h2>¿Qué podrías mejorar en tu web<span>?</span></h2>
     </div>
     <div className={s.problems}>
       <strong>Elegí lo que te pasa hoy</strong>
       {problems.map(([issue,solution]) =><details key={issue} name="problema">
         <summary>{issue}</summary><p>{solution} <a className={s.tryIt} href="#revision" >Probar con mi web</a></p>
       </details>)}
     </div>
   </div>
   <div className={s.audit} id="revision">
     <div><strong>Diagnóstico en cinco preguntas</strong>
       <h2>¿Tu web ayuda a vender?</h2>
       <ol className={s.path} aria-label="Etapas del diagnóstico">
        {icons.map((icon,i)=><li key={icon} aria-current={step===i?"step":undefined} data-complete={i<step}>
          <div><Glyph icon={i<step?"check":icon}/></div>
          {["Google","IA","Celular","Pedidos","Confianza"][i]}
        </li>)}
       </ol>
       <p>Obtené tu diagnóstico sin dejar datos.</p>
     </div>
     <div className={s.quiz}>
       <div ref={heading} tabIndex={-1} aria-live="polite">
         {done?<><h3>Tu diagnóstico</h3>
           <p>Según tus respuestas · {answers.filter(a=>a==="Sí").length} de 5 puntos cubiertos.</p>
           <ul>{answers.map((answer,i)=><li key={areas[i]} data-answer={answer}>
             <div>{areas[i]}<b>{answer==="Sí"?"Cubierto":answer==="No"?"Mejorar":"Verificar"}</b></div>
             {answer!=="Sí"&&<p>{questions[i][1]}</p>}
           </li>)}</ul>
           {answers.every(a=>a==="Sí")&&<p>Ahora pedile a un comprador que repita el recorrido. Observá dónde duda y qué información recibe ventas.</p>}
         </>:<>
           <progress max={5} value={step+1} aria-label="Pregunta actual"/>
           <strong>{step+1} de 5 · {areas[step]}</strong>
           <h3>{questions[step][0]}</h3>
         </>}
       </div>
       {done?<><button className={s.send} onClick={share}>Revisar respuestas en WhatsApp</button>
         <button onClick={download}>Descargar revisión</button></>:
         <div className={s.choices}>{["Sí","No","No sé"].map(a=><button key={a} onClick={()=>go([...answers,a])}>{a}</button>)}</div>}
       {step>0&&<button onClick={()=>go(answers.slice(0,-1))}>Anterior</button>}
       {done&&<button onClick={()=>go([])}>Volver a empezar</button>}
     </div>
   </div>
 </div>;
}
