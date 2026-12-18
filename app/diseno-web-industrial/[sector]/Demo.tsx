"use client";
import {conserveMotion} from "../motion";
import Viewer from "./Viewer";
import {land,trips} from "./routes";
import {useEffect,useRef,useState} from "react";
import s from "./sector.module.css";

const media=(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/sectores/";

// One short demonstration at a time. A manual change cancels the sequence.
function useSequence(){
  const timer=useRef<number|undefined>(undefined);
  const stop=()=>window.clearTimeout(timer.current);
  useEffect(()=>stop,[]);
  return {stop,run(frames:(()=>void)[],delay:number){
    stop();
    if(conserveMotion()||matchMedia("(prefers-reduced-motion: reduce)").matches){frames.at(-1)?.();return;}
    function frame(i:number){
      frames[i]();
      if(i+1<frames.length)timer.current=window.setTimeout(()=>frame(i+1),delay);
    }
    frame(0);
  }};
}

function Cut({mm,material}:{mm:string;material:string}){
  const [playing,play]=useState(false);
  const path="M55 42 h210 q5 0 5 5 v86 h-220 v-86 q0-5 5-5 Z M84 63 a9 9 0 1 0 -18 0 a9 9 0 1 0 18 0 M254 63 a9 9 0 1 0 -18 0 a9 9 0 1 0 18 0 M193 88 a33 33 0 1 0 -66 0 a33 33 0 1 0 66 0 M84 113 a9 9 0 1 0 -18 0 a9 9 0 1 0 18 0 M254 113 a9 9 0 1 0 -18 0 a9 9 0 1 0 18 0";
  return <details className={s.cut} onToggle={e=>play(e.currentTarget.open)}>
    <summary>Simular el corte láser</summary>
    <svg viewBox="0 0 320 182" role="img" aria-label="Simulación del contorno y cinco perforaciones antes del plegado">
      <defs><linearGradient id="steel" x2=".4" y2="1"><stop stopColor="#565b61"/><stop offset=".5" stopColor="#d5dce3"/><stop offset="1" stopColor="#757a80"/></linearGradient></defs>
      <path d={path} fillRule="evenodd" fill="url(#steel)" stroke="#eee"/>
      {playing&&<path className={s.trace} d={path} fill="none" pathLength="1" stroke="var(--highlight)" strokeWidth="3"/>}
      <path d="M50 133h220v27H50Z" fill="#969ba0" stroke="#eee" strokeDasharray="3 3"/>
    </svg>
    <p>{material} · {mm} mm · Plano de práctica. La línea de puntos indica el pliegue.</p>
    <button className={s.clear} onClick={()=>{play(false);requestAnimationFrame(()=>requestAnimationFrame(()=>play(true)))}}>Repetir corte</button>
  </details>;
}
function Metal(){
  const [tolerance,tolerate]=useState("");
  const [finish,finishAs]=useState("Sin tratamiento")
  const [material,setMaterial]=useState("Inoxidable");
  const [mm,setMm]=useState("3");
  const [qty,setQty]=useState(80),[drawing,attach]=useState(false);
  return <>
    <Viewer model={{kind:"metal",material,thickness:+mm}}>
    <svg className={s.part} viewBox="0 0 400 165" role="img" aria-label="Esquema de soporte plegado">
      <g stroke="#eee" fill="#292b30" strokeLinejoin="round" strokeWidth="1.4">
        <path d="M67 66l152-46 110 46-152 51z"/>
        <path d="M67 66l110 51v32L67 97zM177 117l152-51v32l-152 51z"/>
        <g stroke="var(--highlight)" strokeWidth={Number(mm)} fill="#17181a">
          {[112,208].map(x=><ellipse key={x} cx={x} cy={x===112?69:40} rx="12" ry="5"/>)}
          <path d="M67 66l110 51 152-51" fill="none"/>
        </g>
      </g>
      <path stroke="var(--highlight)" fill="none" d="M280 82l43-54h58"/>
      <text x="326" y="22" fill="white" fontSize="14">{mm} mm</text>
    </svg></Viewer>
    <Cut mm={mm} material={material}/>
    <label>Tolerancia de ejemplo<select value={tolerance} onChange={ev=>tolerate(ev.target.value)}><option value="">A confirmar</option><option>± 0,2 mm</option><option>± 0,5 mm</option><option>Según plano</option></select></label>
    <div className={s.fields}>
      <label>Material<select value={material} onChange={e=>setMaterial(e.target.value)}>{["Inoxidable","Aluminio","Acero al carbono"].map(m=><option key={m}>{m}</option>)}</select></label>
      <label>Espesor<select value={mm} onChange={e=>setMm(e.target.value)}>{[2,3,4,6].map(n=><option key={n} value={n}>{n} mm</option>)}</select></label>
    </div>
    <label>Terminación<select value={finish} onChange={e=>finishAs(e.target.value)}><option>Sin tratamiento</option><option>Pintura en polvo</option><option>Pulido</option></select></label>
    <label>Unidades · {qty}<input type="range" min="10" max="500" step="10" value={qty} onChange={e=>setQty(+e.target.value)}/></label>
    <button aria-pressed={drawing} onClick={()=>attach(!drawing)}>{drawing?"Quitar plano de ejemplo":"Simular envío de un plano"}</button>
    {drawing&&<p>{material} · {qty} unidades. {mm==="6"?"Verificá la capacidad de plegado para este espesor. ":""}{qty>=100?"Pedí una primera pieza para aprobar antes de cortar el lote. ":""}Soporte · Revisión B · {mm} mm · Archivo de ejemplo. El taller debe confirmar tolerancias y radio de plegado.</p>}
    <small role="status">{drawing?tolerance?"Tolerancia informada. El taller debe validar si es viable.":"Antes de cotizar, confirmar tolerancias y fecha de entrega.":"Falta el plano con medidas y revisión para poder cotizar."}</small>
    <output>Necesito {qty} soportes de {material.toLowerCase()} de {mm} mm, cortados y plegados. Terminación · {finish}. Tolerancia · {tolerance||"a confirmar"}. {drawing?"Adjunto la revisión B para evaluar.":"¿A quién le envío el plano?"}</output>
  </>;
}

const works=[
 ["Industrial","Depósito Astese","600 m²","astese"],
 ["Residencial","La Posta","250 m²","la-posta"],
 ["Educación","Escuela Los Arrayanes","50 m²","arrayanes"],
];
function BuildStages(){
 const [phase,set]=useState(0);
 return <div className={s.build}>
  <svg viewBox="0 0 360 176" role="img" aria-label="Esquema por etapas de una nave">
    <path fill="#ddd9d3" d="M8 114L177 58 353 113 182 172Z"/>
    <g fill="#a59e94">{[0,1,2,3].map(i=><path key={i} transform={"translate("+(-34*i)+" "+11*i+")"} d="M158 76l12 -4 13 4 -12 5z M287 117l12 -4 13 4 -12 5z"/>)}</g>
    {phase>0&&<g stroke="#d65610" strokeWidth="3" fill="none">
      {[0,1,2,3].map(i=><path key={i} transform={"translate("+(-34*i)+" "+11*i+")"} d="M170 76V21L235 17 299 62V117"/>)}
      <path d="M170 21L68 54M235 17L133 50M299 62L197 95"/>
    </g>}
    {phase>1&&<g fill="#393b3c" stroke="#f2eee8"><path d="M68 54L133 50 197 95V150L68 109Z"/><path fill="#525659" d="M197 95L299 62V117L197 150Z"/><path fill="#979b9c" d="M68 54L170 21 235 17 299 62 197 95 133 50Z"/><path d="M235 17L133 50"/></g>}
    {phase>2&&<g fill="#ff7b31"><path d="M97 118V78L143 92V133Z"/><path d="M215 101L281 80V91L215 112Z"/></g>}
  </svg>
  <div className={s.tabs}>{["Bases","Estructura","Cierre","Entrega"].map((v,i)=><button key={v} aria-pressed={phase===i} onClick={()=>set(i)}>{v}</button>)}</div>
  <p aria-live="polite">{["Se replantea la obra y se preparan las bases.","Se montan los pórticos de acero.","Se colocan la cubierta y los cerramientos.","Se completan los accesos y se revisa la obra con el cliente."][phase]}</p>
 </div>
}
function Works(){
  const sequence=useSequence();
  const [i,change]=useState(0);
  const [cut,setCut]=useState(54);
  const [,name,size,key]=works[i]; const [bid,mode]=useState(false);
  const gallery=useRef<HTMLDialogElement>(null);
  return <>
    <div className={s.workPreview}>
    <details className={s.progression}>
      <summary>Del terreno a la entrega</summary>
      <p>Secuencia ilustrativa de una nave industrial</p>
      <BuildStages/>
    </details>
    <div className={s.tabs} role="group" aria-label="Tipo de obra">{works.map(([label],n)=><button key={label} aria-pressed={n===i} onClick={()=>{sequence.stop();change(n);setCut(54)}}>{label}</button>)}</div>
    <div className={s.workCompare}>
      {[1,0].map(side=><img key={side} src={media+key+side+".webp"} alt={(side?"Estructura de ":"Vista de ")+name} width="760" height="450" loading="lazy" style={side?undefined:{clipPath:"inset(0 "+(100-cut)+"% 0 0)"}}/>)}
      {cut > 0 && cut < 100 && <i aria-hidden="true" style={{left:cut+"%"}}/>}
      <input type="range" aria-label="Comparar proyecto y estructura" value={cut} onChange={e=>{sequence.stop();setCut(+e.target.value)}}/>
    </div>
    <div className={s.phases}>
      <button onClick={()=>{sequence.stop();setCut(0)}}>Estructura</button>
      <button onClick={()=>sequence.run(Array.from({length:51},(_,n)=>()=>setCut(n*2)),40)}>Ver transición</button>
      <button onClick={()=>{sequence.stop();setCut(100)}}>Proyecto</button>
    </div>
    <div className={s.caption}><output><strong>{name}</strong> <span>{size}</span></output><button onClick={()=>{sequence.stop();gallery.current?.showModal()}}>Ampliar</button></div>
    </div>
    <div className={s.workInfo}>
    <div className={s.tabs} role="group" aria-label="Destinatario de la ficha"><button aria-pressed={!bid} onClick={()=>mode(false)}>Particular</button><button aria-pressed={bid} onClick={()=>mode(true)}>Licitación</button></div>
    <p aria-live="polite">{bid?`Para presentar ${name} en una licitación, adjuntá el contrato y el certificado que acreditan el cálculo de los ${size}.`:"Para pedir presupuesto por una obra similar, indicá dónde se haría, qué superficie tendría y qué uso le darías."}</p>
    <button className={s.clear} onClick={async()=>{const {saveSheet}=await import("../../../components/worksheet");if(!bid){await saveSheet("Consulta por una obra similar",[name,works[i][0]+" · "+size,"Referencia de MR Ingeniería","Quiero evaluar una obra parecida.","Localidad __________________________________","Uso previsto _________________________________","Superficie estimada __________________________","¿Hay un plano o un terreno definido?","Fecha tentativa ______________________________","¿Qué restricciones de acceso o de trabajo hay en el lugar?","Ficha de ejemplo para preparar la primera charla."].join("\n"));return}await saveSheet("Antecedente de obra", [name,works[i][0]+" · "+size,"Ejemplo para preparar una licitación","• Material adjunto","Vista del proyecto y esquema estructural. Confirmar los derechos de uso.","• Alcance de ejemplo","Antecedente de cálculo estructural. Identificar por separado a quien ejecutó la obra.","• Datos que debe confirmar el responsable","Ubicación, fecha y comitente","Alcance contratado y tareas ejecutadas","Responsable técnico y matrícula","Certificado de recepción y permisos para publicar","• Registro para completar","Ubicación  __________________________________________","Comitente  __________________________________________","Responsable técnico  __________________________________","Referencia del certificado  ______________________________"].join("\n"))}}>{bid?"Descargar ficha de licitación":"Descargar guía para mi obra"}</button>
    </div>
    <dialog className={s.gallery} ref={gallery} aria-label="Galería de MR Ingeniería">
      <button onClick={()=>gallery.current?.close()}>Cerrar</button>
      <img src={media+key+(cut<50?1:0)+".webp"} alt={name} width="760" height="450" loading="lazy"/>
      <strong>{name} · {size}</strong>
      <div className={s.tabs}>
        <button onClick={()=>change((i+2)%3)}>Anterior</button>
        <button onClick={()=>setCut(cut<50?100:0)}>{cut<50?"Ver proyecto":"Ver estructura"}</button>
        <button onClick={()=>change((i+1)%3)}>Siguiente</button>
      </div>
    </dialog>
  </>;
}

const parts=[
 ["Rodamiento","RD",15,76],
 ["Rotor","RT",45,48],
 ["Estator","ES",72,33],
] as const;
function Motor(){
  const [serial,setSerial]=useState("R-210");
  const [index,show]=useState(0);
  const [open,setOpen]=useState(true);
  const [units,quantity]=useState(1);
  const [name,code]=parts[index];
  const missing=serial==="Sin placa";
  return <>
    <div className={s.engineStage}>
      <Viewer onPart={show} model={{kind:"motor",part:index,open}}>
        <div className={s.motor}>
          <img src={media+"fabricantes-de-maquinaria.webp"} alt="Motor en despiece" width="510" height="510" loading="lazy"/>
          {parts.map(([label,,x,y],i)=><i key={label} style={{left:x+"%",top:y+"%",opacity:index===i?1:0}}/>)}
        </div>
      </Viewer>
      <button className={s.assemble} onClick={()=>setOpen(!open)}>{open?"Ensamblar":"Desarmar"}</button>
    </div>
    <div className={s.engineControls}>
      <fieldset>
        <legend>Pieza</legend>
        <div className={s.tabs}>
          {parts.map(([label],i)=><button type="button" key={label} aria-pressed={index===i} onClick={()=>{show(i);setOpen(true)}}>{label}</button>)}
        </div>
      </fieldset>
      <fieldset>
        <legend>Serie del motor</legend>
        <div className={s.tabs}>
          {["R-210","R-211","Sin placa"].map(id=><button type="button" key={id} aria-pressed={serial===id} onClick={()=>setSerial(id)}>{id}</button>)}
        </div>
      </fieldset>
      <output aria-live="polite" aria-atomic="true">
        <strong>{name} <span>{missing?"Sin identificar":serial+" / "+code}</span></strong>
        {missing?"Para identificar la pieza sin la placa, enviá una foto y las medidas a posventa.":index===1?"El mismo rotor sirve para las series R-210 y R-211.":"Verificá la serie en la placa antes de pedir esta pieza."}
      </output>
      <small>{missing?"Serie pendiente":index===1?"R-210 y R-211 · Pieza compartida":"R-210 y R-211 · Referencias distintas"}</small>
      <details className={s.request}>
        <summary>Ver pedido de ejemplo</summary>
        <label>Cantidad<select value={units} onChange={e=>quantity(Number(e.target.value))}>{[1,2,3,4,5,10].map(n=><option key={n}>{n}</option>)}</select></label>
        <p role="status">{missing?`Necesito identificar esta pieza. ¿Les puedo enviar fotos y medidas? Pieza solicitada · ${name}. Cantidad · ${units}.`:`Hola, ¿me pasan precio y plazo de entrega? Motor ${serial}. Repuesto · ${name} (${code}). Cantidad · ${units}.`}</p>
      </details>
      <small>Ejemplo ficticio. No se envían datos.</small>
    </div>
  </>;
}

function Structure(){
  const sequence=useSequence();
  const [layers,toggle]=useState([true,true,true]);
  return <>
    <Viewer model={{kind:"building",layers}}>
    <svg viewBox="0 0 460 275" className={s.diagram} role="img" aria-label="Esquema conceptual de una nave por capas">
      <g stroke="#ffffff38" fill="none">{Array.from({length:13},(_,i)=><path key={i} d={`M${12+i*17} ${201+i*5}l220 -66 M${12+i*18} ${201-i*5.4}l204 60`}/>)}</g>
      {Array.from({length:6},(_,i)=><g key={i} transform={`translate(${230-i*40} ${140+i*12})`} strokeLinejoin="round">
        {layers[0] && <path fill="#777" stroke="#ddd" d="M-13 0l13-5 13 5v7L0 12l-13-5z M167 54l13-5 13 5v7l-13 5-13-5z"/>}
        {layers[1] && <path stroke="var(--highlight)" strokeWidth="5" fill="none" d="M0 0v-101l90 -21 90 75v101"/>}
        {layers[2] && i>0 && <path fill="#ffffff33" stroke="#eee" d="M0-101l90-21 90 75 40-12-90-75-90 21zM90-122l40-12M45-111l40-12M135-85l40-12"/>}
      </g>)}
    </svg></Viewer>
    <div className={s.tabs}>{["Bases","Pórticos","Cubierta"].map((name,i)=><button key={name} aria-pressed={layers[i]} onClick={()=>{sequence.stop();toggle(layers.map((v,n)=>i===n?!v:v))}}>{layers[i]?"✓ ":""}{name}</button>)}</div>
    <button className={s.clear} onClick={()=>sequence.run([1,2,3].map(n=>()=>toggle([true,n>1,n>2])),900)}>Construir por etapas</button>
    <output>{layers.filter(Boolean).length} de 3 capas visibles · Modelo conceptual
      {layers.some(Boolean)&&<span className={s.fare}>{layers[2]?"Cubierta · Cerramiento superior y correas":layers[1]?"Pórticos · Columnas y vigas principales":"Bases · Apoyo de las columnas sobre el terreno"}</span>}
    </output>
    <details><summary>Ver ejemplo de memoria técnica</summary>
      <p>Nave industrial · Documentación del estudio</p>
      <p>El estudio proyecta la estructura. La fabricación y el montaje se cotizan por separado en este ejemplo.</p>
      {["Fundaciones · Plano de replanteo y reacciones en apoyos.","Pórticos · Esquema de uniones y memoria de cálculo.","Cubierta · Disposición de correas y detalles de fijación."].map((line,i)=>layers[i]&&<p key={line}>{line}</p>)}
      {!layers.some(Boolean)&&<p>Activá una capa para ver su documentación.</p>}
      <small>Ejemplo de alcance. El cálculo definitivo requiere datos del terreno, cargas y revisión profesional.</small>
    </details>
  </>;
}

const catalog=["AR-300","AR-440","Range Runner MT","GD-700 R2"];
function Cart(){
  const [batch,fill]=useState(""),[warning,warn]=useState("");
  const [term,search]=useState("");
  const [qty,setQty]=useState(catalog.map(()=>0));
  const count=qty.reduce((a,b)=>a+b,0);
  const [wholesale,priceList]=useState(false);
  const prices=[148000,192000,285000,227000].map(x=>wholesale?x*.9:x);
  const [saved,save]=useState<number[]>([]);
  const subtotal=qty.reduce((a,b,i)=>a+b*prices[i],0);
  const discount=count>=10?10:count>=4?5:0;
  const clean=(v:string)=>v.toLowerCase().replace(/[-.\s]/g,"");
  const query=clean(term);
  const near=catalog.filter(label=>{
    const code=clean(label);
    return query.length>=4 && code.length===query.length && [...code].filter((char,i)=>char!==query[i]).length===1;
  });
  function importRows(){
   const next=catalog.map(()=>0),missing:string[]=[];
   for(const item of batch.split(/[;,\n]/).map(v=>v.trim()).filter(Boolean)){
    const i=catalog.findIndex((x,i)=>clean(x)===clean(item)||clean(aliases[i])===clean(item));
    if(i<0)missing.push(item);else next[i]++;
   }
   if(missing.length){warn("Revisá estas referencias antes de reemplazar el pedido · "+missing.join(", "));return}
   if(!next.some(Boolean)){warn("Pegá al menos un código.");return}
   search("");setQty(next);warn("Pedido actualizado. Ajustá las cantidades si hace falta.");
  }
  const aliases=["REF-A30","REF-A44","REF-MT","REF-G70"];
  const list=catalog.map((label,i)=>({label,i})).filter(x=>clean(x.label).includes(clean(term))||clean(aliases[x.i]).includes(clean(term)));
  return <>
    <label>Lista de precios de ejemplo<select value={wholesale?"flota":"general"} onChange={e=>priceList(e.target.value==="flota")}><option value="general">General</option><option value="flota">Flotas · 10 % menos</option></select></label>
    <label>Buscar por nombre o código<input type="search" list="referencias-demo" value={term} placeholder="Ej. AR-300" onChange={e=>search(e.target.value)}/></label>
    <details><summary>Reponer una compra anterior</summary>
    <p>Ejemplo de flota · 4 AR-300 y 2 GD-700 R2. Reemplaza la lista actual y aplica el precio de flotas.</p>
    <button onClick={()=>{priceList(true);setQty([4,0,0,2]);search("");warn("")}}>Usar este pedido</button></details>
    <small>Probá con AR300 o con su referencia interna REF-A30. Los códigos internos son ilustrativos.</small>
    <datalist id="referencias-demo">{catalog.map(item=><option value={item} key={item}/>)}</datalist>
    <details className={s.bulk}><summary>Armar un pedido desde una lista</summary>
    <label>Un código por línea. Si se repite, sumamos otra unidad.
    <textarea maxLength={460} rows={3} value={batch} onChange={e=>{fill(e.target.value);warn("")}} placeholder={"AR300\nGD-700 R2"}/></label>
    <button onClick={importRows}>Reemplazar pedido</button><p role="status">{warning}</p></details>
    {!list.length && <div role="status">{near.length?<><p>¿Buscabas alguno de estos códigos? Verificá la referencia antes de agregarla.</p>{near.map(label=><button key={label} onClick={()=>search(label)}>{label}</button>)}</>:"Sin coincidencias. Probá con «AR»."}</div>}
    {list.map(({label,i})=><div key={label} className={s.row}><img src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/seleccion/neumatico-"+i+".webp"} width="60" height="60" alt="" loading="lazy"/><span>{label}<br/><small className={s.unit}>{aliases[i]} · </small><small className={s.unit}>$ {prices[i].toLocaleString("es-AR")} c/u</small></span>
      <button aria-label={"Quitar "+label} disabled={!qty[i]} onClick={()=>setQty(qty.map((q,n)=>n===i?q-1:q))}>−</button>{qty[i]}
      <button aria-label={"Agregar "+label} onClick={()=>setQty(qty.map((q,n)=>n===i?q+1:q))}>+</button></div>)}
    {count>0&&count<10&&<p role="status">{count<4?`Con ${4-count} más accedés al 5 % de descuento.`:`Con ${10-count} más accedés al 10 % de descuento.`}</p>}
    <small>Descuento sobre el pedido completo. Desde 4 unidades, 5&nbsp;%. Desde 10, 10&nbsp;%.</small>
    <div className={s.tabs}><button disabled={!count} onClick={()=>save(qty)}>{saved.length?"Actualizar pedido guardado":"Guardar este pedido"}</button>{!!saved.length&&<button onClick={()=>{setQty(saved);search("");warn("")}}>Repetir pedido · {saved.reduce((a,b)=>a+b,0)} u.</button>}</div>
    <button className={s.clear} disabled={!qty.some(Boolean)} onClick={()=>{setQty(catalog.map(()=>0));search("");warn("");fill("")}}>Vaciar pedido</button>
    <output>{qty.some(Boolean)?"Para cotizar · "+catalog.flatMap((name,i)=>qty[i]?[qty[i]+" × "+name]:[]).join(" / "):"Sumá piezas para armar el pedido."}
      {count>0&&<strong className={s.price}>{count} u. · {discount}&nbsp;% de descuento · $&nbsp;{(subtotal*(100-discount)/100).toLocaleString("es-AR")}</strong>}</output>
  </>;
}

const routes=["Rosario","Córdoba","Mar del Plata"];
function Route(){
  const sequence=useSequence();
  const [weekly,setWeekly]=useState(false);
  const [stage,setStage]=useState(0);
  const [to,select]=useState(0);
  const [load,setLoad]=useState(4);
  const [mass,weigh]=useState("150"),[height,measure]=useState("120")
  const valid=+mass>0&&+height>0&&+height<=250&&+mass<=3000
  const volume=120*100*(+height)/5000
  const billable=load*Math.max(volume,+mass)
  const extra=Math.max(0,billable-load*300)*40
  const base=[90000,165000,126000][to];
  const money=(n:number)=>"$ "+n.toLocaleString("es-AR");
  const {path,km}=trips[to];
  return <>
    <svg viewBox="0 0 500 328" className={s.map} role="img" aria-label={"Recorrido de Buenos Aires a "+routes[to]}>
      <path d={land} fill="#454545" stroke="#8c8c8c" strokeWidth=".8"/>
      {trips.map((t,i)=><g key={routes[i]}>
        <path d={t.path} stroke={i===to?"var(--highlight)":"#c4c4c4"} strokeWidth={i===to?4:1} fill="none"/>
        <circle cx={t.end[0]} cy={t.end[1]} r="5" fill={i===to?"var(--highlight)":"white"}/>
        <text x={t.end[0]+(i===2?-10:10)} y={t.end[1]-4} textAnchor={i===2?"end":"start"} fill="white">{routes[i]}</text>
      </g>)}
      <path key={path+stage} d={path} className={stage===1?s.drive:undefined} opacity={stage===1?1:0} stroke="white" strokeWidth="5" fill="none" pathLength="100" strokeLinecap="round"/>
      <circle cx="337" cy="160" r="6" fill="white"/>
      <circle cx={stage===2?trips[to].end[0]:337} cy={stage===2?trips[to].end[1]:160} r="10" fill="var(--highlight)" stroke="white" strokeWidth="3" opacity={stage===1?0:1}/>
      <text x="346" y="157" fill="white">Buenos Aires</text>
    </svg>
    <div className={s.tabs}><button aria-pressed={!weekly} onClick={()=>setWeekly(false)}>Envío puntual</button><button aria-pressed={weekly} onClick={()=>setWeekly(true)}>Semanal</button></div>
    {weekly&&valid&&<p>Cuatro viajes en el mes · {money((base+load*12000+extra)*4)} ARS. Depósito de salida en Buenos Aires, entrega en {routes[to]}.</p>}
    <div className={s.credits}>Natural Earth · OSRM · <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap</a></div>
    <label>Destino desde Buenos Aires<select value={to} onChange={e=>{sequence.stop();setStage(0);select(+e.target.value)}}>{routes.map((r,i)=><option key={r} value={i}>{r}</option>)}</select></label>
    <div className={s.loads} aria-hidden="true">{Array.from({length:12},(_,i)=><i key={i} data-loaded={i<load}/>)}</div>
    <label>Pallets · {load}<input type="range" min="1" max="12" value={load} onChange={e=>{sequence.stop();setStage(0);setLoad(+e.target.value)}}/></label>
    <details><summary>Calcular por peso y volumen</summary>
    <p>Pallet de 120 × 100 cm. En este ejemplo se usa un divisor de 5.000 cm³/kg.</p>
    <div className={s.fields}><label>Alto (cm)<input type="number" min="1" max="250" value={height} onChange={e=>{sequence.stop();setStage(0);measure(e.target.value)}}/></label><label>Peso (kg)<input type="number" min="1" max="3000" value={mass} onChange={e=>{sequence.stop();setStage(0);weigh(e.target.value)}}/></label></div>
    {valid&&<p>Volumétrico por pallet · {+volume.toFixed(2)} kg. Se factura el mayor entre peso real y volumétrico. Exceso sobre 300 kg por pallet a $40/kg.</p>}</details>
    {valid&&<div className={s.weights}>{[+mass,volume].map((v,i)=><div key={i}>{i?"Volumétrico":"Real"} · {+v.toFixed(1)} kg por pallet<meter min="0" max={Math.max(volume,+mass)} value={v} aria-label={i?"Peso volumétrico":"Peso real"}/></div>)}</div>}
    <details><summary>¿Necesitás frío, seguro especial o descarga con grúa?</summary><p>La tarifa de ejemplo cubre carga general. Para estos casos confirmamos equipo, cobertura y horario antes de cotizar.</p></details>
    <button className={s.clear} onClick={()=>sequence.run([()=>setStage(1),()=>setStage(2)],2600)} disabled={stage===1||!valid}>Simular entrega</button>
    <div role="status">{["Listo para retirar","En tránsito a "+routes[to],"Entregado en "+routes[to]][stage]}</div>
    <output>{valid?<><strong>{money(base+load*12000+extra)} ARS</strong> · Tarifa ficticia<br/>{km} km aprox. · {+billable.toFixed(2)} kg facturables
      <span className={s.fare}>Base <b>{money(base)}</b></span>
      <span className={s.fare}>{load} pallets a $ 12.000 <b>{money(load*12000)}</b></span>
      <span className={s.fare}>Exceso de peso <b>{money(extra)}</b></span></>:"Revisá el alto (1 a 250 cm) y el peso (1 a 3000 kg)."}</output>
  </>;
}

const demos={metalurgicas:Metal,constructoras:Works,"fabricantes-de-maquinaria":Motor,"empresas-de-ingenieria":Structure,"proveedores-industriales":Cart,logistica:Route};
export default function Demo({slug,offer}:{slug:keyof typeof demos;offer?:string}){
  const Panel=demos[slug];
  return <div className={s.panel}><Panel/>{offer && <a href="#cotizador" className={s.fromDemo} onClick={()=>{
    window.dispatchEvent(new CustomEvent("ideamos:feature",{detail:offer}))
  }}>{{metalurgicas:"Quiero recibir pedidos por lote",constructoras:"Quiero mostrar mis obras","fabricantes-de-maquinaria":"Quiero un despiece para mi catálogo","empresas-de-ingenieria":"Quiero mostrar modelos por capas","proveedores-industriales":"Quiero recibir pedidos de varios códigos",logistica:"Quiero un simulador de fletes"}[slug]}</a>}</div>;
}
