import {useState} from "react";
import {measure} from "./Journey";
import s from "./projectView.module.css";

const points:Record<string,[number,number,string][]>={
 almat:[[10,45,"La abertura se entiende en un ambiente terminado."],[85,4,"El presupuesto queda a mano desde el menú."]],
 redmix:[[15,39,"El título separa dos necesidades de obra."],[86,4,"La solicitud se destaca en rojo sobre el fondo oscuro."]],
 "krk-latinoamericana":[[88,5,"El selector de idioma acompaña la navegación."],[78,52,"La cinta en el puerto da escala al proyecto."]],
 cylsa:[[77,52,"La cubierta ocupa el primer plano para mostrar el producto."],[20,74,"Las marcas ayudan a reconocer la oferta."]],
 "mr-ingenieria-estructural":[[16,65,"El contraste tipográfico pone el foco en la precisión."],[89,6,"El botón de presupuesto se distingue sobre la obra."]],
 "calltruck-web":[[16,37,"La propuesta conecta la carga con la actividad de la empresa."],[20,77,"Mudanzas y logística tienen accesos separados."]]
};
export default function Tour({id,image}:{id:string;image:string}){
 const [index,setIndex]=useState(0);
 const point=points[id][index-1];
 return <div className={s.tour}>
  <div className={s.monitor}>
    <div><img src={image} alt="Detalle de la portada del proyecto" style={{transform:point?"scale(1.95)":"scale(1)",transformOrigin:point?point[0]+"% "+point[1]+"%":"center"}}/></div>
  </div>
  <div className={s.stops} role="group" aria-label="Ampliar detalles">
   {["Portada","Detalle 1","Detalle 2"].map((name,i)=><button key={name} aria-pressed={index===i} onClick={()=>{setIndex(i);measure("project_detail",{project:id,step:i})}}>{name}</button>)}
  </div>
  <div aria-live="polite">{point?.[2]??"Elegí un detalle para verlo de cerca."}</div>
 </div>
}
