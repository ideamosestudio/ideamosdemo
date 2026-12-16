import s from "./projectView.module.css";

const studies:Record<string,[string,string[],string[],string]>={
 "krk-latinoamericana":["Geist · Geist Mono",["#050b10","#68737a","#edf2f4"],["Componentes","Ingeniería"],"Dos entradas desde la portada distinguen una compra de repuestos de un proyecto completo."],
 almat:["DM Sans · Roboto",["#141513","#e4dfd4","#faf8f3"],["Ambientes","Sistemas"],"Primero se ve la abertura en uso. La elección del sistema viene después."],
 redmix:["Barlow Semi Condensed · Montserrat",["#ef3024","#111214","#e8e5df"],["Hormigón","Traslado","Bombeo"],"Los títulos condensados dejan lugar para que el visitante vea el servicio en obra."],
 cylsa:["Instrument Sans · Poppins",["#08090b","#d7192d","#ffffff"],["Transporte","Agro","Industria"],"El uso de la cubierta orienta la búsqueda antes de elegir una medida."],
 "mr-ingenieria-estructural":["Playfair Display · Manrope",["#104357","#c6a15b","#f6f3ec"],["Obras","Servicios"],"Las obras funcionan como evidencia del servicio de cálculo que se ofrece."],
 "calltruck-web":["Barlow Condensed · Inter",["#111312","#a7adb5","#ece9e1"],["Mudanzas","Logística","Depósito"],"Cada visitante arranca por la operación que tiene que resolver."]
};

export default function DesignNotes({id}:{id:string}){
 const [type,palette,labels,why]=studies[id];
 return <div className={s.study}>
   <div className={s.sketch} aria-label="Esquema de la portada">
     <div className={s.mast}><i/><i/><i/></div>
     <div className={s.wire}><div><i/><i/><i/></div>
       <svg viewBox="0 0 120 65" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0L120 65M120 0L0 65" stroke="currentColor" strokeWidth=".6"/></svg>
     </div>
     <div className={s.tree}>{labels.map(label=><b key={label}>{label}</b>)}</div>
   </div>
   <small>Esquema ilustrativo del recorrido</small>
   <div className={s.spec}>{palette.map(color=><div key={color}><i style={{backgroundColor:color}}/>{color}</div>)}</div>
   <strong>{type}</strong>
   <p>{why}</p>
 </div>;
}
