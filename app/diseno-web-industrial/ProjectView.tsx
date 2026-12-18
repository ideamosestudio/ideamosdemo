"use client";
import {useEffect,useRef,useState} from "react";
import {projects} from "../../lib/industrial-cases";
import Tour from "./Tour";
import DesignNotes from "./DesignNotes";
import {measure} from "./Journey";
import s from "./projectView.module.css";

const base=(process.env.NEXT_PUBLIC_BASE_PATH??"");
const assets=base+"/portfolio/assets/";
const truck={
 name:"Calltruck",category:"Logística",url:"https://calltruck.com.ar/",
 problem:"Una mudanza familiar y un contrato de distribución requieren datos distintos. ¿Cómo orientar a cada visitante desde el primer clic?",
 decision:"Separamos mudanzas, logística para empresas y almacenamiento. El menú lleva al visitante directamente a la operación que necesita consultar."
};

export default function ProjectView({id,onClose}:{id:string;onClose:()=>void}){
 const project=projects.find(p=>p.image===id)??truck;
 const [split,setSplit]=useState(0);
 const [view,setView]=useState("desktop");
 const dialog=useRef<HTMLDialogElement>(null);
 const phone=id+(["krk-latinoamericana","mr-ingenieria-estructural"].includes(id)?"-centered":"");
 const real=id==="redmix";
 useEffect(()=>{
   const node=dialog.current!;
   node.showModal();
   measure("project_open",{project:id});
   return ()=>node.close();
 },[id]);
 return <dialog className={s.view} ref={dialog} onClose={onClose} aria-label={"Proyecto "+project.name}>
   <div className={s.top}>
     <span>Ideamos / Portfolio</span>
     <button onClick={()=>dialog.current?.close()}>Cerrar ×</button>
   </div>
   <div className={s.layout}>
     <div className={s.media}>
       <div className={s.tabs}>
         <button aria-pressed={view==="desktop"} onClick={()=>setView("desktop")}>Escritorio</button>
         <button aria-pressed={view==="mobile"} onClick={()=>{setView("mobile");measure("project_mobile",{project:id})}}>Celular</button>
         <button aria-pressed={view==="tour"} onClick={()=>setView("tour")}>Recorrido</button>
         <button aria-pressed={view==="design"} onClick={()=>setView("design")}>Diseño</button>
       </div>
       {view==="tour"?<Tour id={id} image={assets+"thumbLarge-"+id+".webp"}/>:view==="design"?<DesignNotes id={id}/>:view==="mobile"?<img className={s.phone} src={assets+"mobile-"+phone+".webp"} alt={project.name+" en celular"}/>:
       <>
         <div className={s.frame} data-real={real}>
           <img src={real?base+"/media/redmix-despues.webp":assets+"thumbLarge-"+id+".webp"} alt={"Portada de "+project.name}/>
           {id!=="almat"&&<div className={s.before} style={{clipPath:"inset(0 0 0 "+(100-split)+"%)"}} aria-hidden="true">
             {real?<img src={base+"/media/redmix-antes.webp"} alt=""/>:<div className={s.mock}>
               <b>{project.name}</b><span>Inicio　 Empresa　 Contacto</span>
               <strong>Bienvenidos a<br/> nuestra empresa</strong>
               <span>Calidad y compromiso desde el primer día.</span>
               <b>Conocé más</b>
             </div>}
           </div>}
           {id!=="almat"&&split>0&&split<100&&<i style={{left:(100-split)+"%"}}/>}
         </div>
         {id!=="almat"&&<><div className={s.range}>
           <button onClick={()=>setSplit(100)}>{real?"Antes":"Ejemplo"}</button>
           <input type="range" min={0} max={100} value={100-split}
             aria-label={"Comparar portadas de "+project.name} aria-valuetext={(100-split)+"% del diseño de Ideamos"}
             onChange={e=>setSplit(100-Number(e.target.value))}/>
           <button onClick={()=>setSplit(0)}>Ideamos</button>
         </div>
         <small>{real?"Deslizá para comparar dos etapas de Redmix.":"Deslizá para comparar con una maqueta genérica ficticia. La maqueta no es el sitio anterior."}</small></>}
       </>}
     </div>
     <div className={s.story}>
       <span>{project.category}</span>
       <h2>{project.name}</h2>
       <strong>El desafío</strong><p>{project.problem}</p>
       <strong>La decisión de diseño</strong><p>{project.decision}</p>
       <a href={project.url} target="_blank" rel="noopener noreferrer">Visitar el sitio</a>
     </div>
   </div>
 </dialog>;
}
