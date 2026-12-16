"use client";
import {useState} from "react";
import s from "./sector.module.css";

const media=(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/sectores/";

function Metal(){
  const [material,setMaterial]=useState("Inoxidable");
  const [mm,setMm]=useState("3");
  const [qty,setQty]=useState(80);
  return <>
    <svg className={s.part} viewBox="0 0 400 165" role="img" aria-label="Esquema de soporte plegado">
      <g stroke="#eee" fill="#292b30" strokeLinejoin="round" strokeWidth="1.4">
        <path d="M67 66l152-46 110 46-152 51z"/>
        <path d="M67 66l110 51v32L67 97zM177 117l152-51v32l-152 51z"/>
        <g stroke="#ff8035" strokeWidth={Number(mm)} fill="#17181a">
          {[112,208].map(x=><ellipse key={x} cx={x} cy={x===112?69:40} rx="12" ry="5"/>)}
          <path d="M67 66l110 51 152-51" fill="none"/>
        </g>
      </g>
      <path stroke="#ff8035" fill="none" d="M280 82l43-54h58"/>
      <text x="326" y="22" fill="white" fontSize="14">{mm} mm</text>
    </svg>
    <div className={s.fields}>
      <label>Material<select value={material} onChange={e=>setMaterial(e.target.value)}>{["Inoxidable","Aluminio","Acero al carbono"].map(m=><option key={m}>{m}</option>)}</select></label>
      <label>Espesor<select value={mm} onChange={e=>setMm(e.target.value)}>{[2,3,4,6].map(n=><option key={n} value={n}>{n} mm</option>)}</select></label>
    </div>
    <label>Unidades · {qty}<input type="range" min="10" max="500" step="10" value={qty} onChange={e=>setQty(+e.target.value)}/></label>
    <output>Necesito {qty} soportes de {material.toLowerCase()} de {mm} mm, cortados y plegados. ¿A quién le envío el plano?</output>
  </>;
}

const works=[
 ["Industrial","Depósito Astese","600 m²","astese"],
 ["Residencial","La Posta","250 m²","la-posta"],
 ["Educación","Escuela Los Arrayanes","50 m²","arrayanes"],
];
function Works(){
  const [i,change]=useState(0);
  const [cut,setCut]=useState(46);
  const [,name,size,key]=works[i];
  return <>
    <div className={s.tabs}>{works.map(([label],n)=><button key={label} aria-pressed={n===i} onClick={()=>change(n)}>{label}</button>)}</div>
    <div className={s.compare}>
      {[1,0].map(side=><img key={side} src={media+key+side+".webp"} alt={(side?"Estructura de ":"Vista de ")+name} width="760" height="450" loading="lazy" style={side?undefined:{clipPath:"inset(0 "+(100-cut)+"% 0 0)"}}/>)}
      <i style={{left:cut+"%"}}/>
      <input type="range" aria-label="Comparar proyecto y estructura" value={cut} onChange={e=>setCut(+e.target.value)}/>
    </div>
    <output>{name} · {size}</output>
  </>;
}

const parts=[
 ["Rodamiento","Posventa puede ubicar la referencia a partir del modelo y la serie del motor.",15,76],
 ["Rotor","Para consultar por el conjunto giratorio, indicá el código de equipo que figura en la placa.",45,48],
 ["Estator","La ficha del equipo reúne los datos del bobinado y la documentación del fabricante.",72,33],
] as const;
function Motor(){
  const [index,show]=useState(0);
  return <>
    <div className={s.motor}>
      <img src={media+"fabricantes-de-maquinaria.webp"} alt="Vista ilustrativa de un motor desarmado" width="510" height="510" loading="lazy"/>
      {parts.map(([label,,x,y],i)=><button key={label} aria-label={label} aria-pressed={index===i} onClick={()=>show(i)} style={{left:x+"%",top:y+"%"}}>0{i+1}</button>)}
    </div>
    <output><strong>{parts[index][0]}</strong> · {parts[index][1]}</output>
  </>;
}

function Structure(){
  const [layers,toggle]=useState([true,true,true]);
  return <>
    <svg viewBox="0 0 460 275" className={s.diagram} role="img" aria-label="Esquema conceptual de una nave por capas">
      <g stroke="#ffffff38" fill="none">{Array.from({length:13},(_,i)=><path key={i} d={`M${12+i*17} ${201+i*5}l220 -66 M${12+i*18} ${201-i*5.4}l204 60`}/>)}</g>
      {Array.from({length:6},(_,i)=><g key={i} transform={`translate(${230-i*40} ${140+i*12})`} strokeLinejoin="round">
        {layers[0] && <path fill="#777" stroke="#ddd" d="M-13 0l13-5 13 5v7L0 12l-13-5z M167 54l13-5 13 5v7l-13 5-13-5z"/>}
        {layers[1] && <path stroke="#ff7429" strokeWidth="5" fill="none" d="M0 0v-101l90 -21 90 75v101"/>}
        {layers[2] && i>0 && <path fill="#b8d9f333" stroke="#eee" d="M0-101l90-21 90 75 40-12-90-75-90 21zM90-122l40-12M45-111l40-12M135-85l40-12"/>}
      </g>)}
    </svg>
    <div className={s.tabs}>{["Bases","Pórticos","Cubierta"].map((name,i)=><button key={name} aria-pressed={layers[i]} onClick={()=>toggle(layers.map((v,n)=>i===n?!v:v))}>{layers[i]?"✓ ":""}{name}</button>)}</div>
    <output>{layers.filter(Boolean).length} de 3 capas visibles · Modelo conceptual</output>
  </>;
}

const catalog=["R-6204 Rodamiento","T-0810 Tornillo M8","J-2040 Junta de goma","R-6205 Rodamiento"];
function Cart(){
  const [term,search]=useState("");
  const [qty,setQty]=useState(catalog.map(()=>0));
  const clean=(v:string)=>v.toLowerCase().replace(/[-\s]/g,"");
  const list=catalog.map((label,i)=>({label,i})).filter(x=>clean(x.label).includes(clean(term)));
  return <>
    <label>Buscar por nombre o código<input type="search" value={term} placeholder="Ej. 6204" onChange={e=>search(e.target.value)}/></label>
    {!list.length && <p>Sin coincidencias. Probá con «rodamiento».</p>}
    {list.map(({label,i})=><div key={label} className={s.row}><span>{label}</span>
      <button aria-label={"Quitar "+label} disabled={!qty[i]} onClick={()=>setQty(qty.map((q,n)=>n===i?q-1:q))}>−</button>{qty[i]}
      <button aria-label={"Agregar "+label} onClick={()=>setQty(qty.map((q,n)=>n===i?q+1:q))}>+</button></div>)}
    <output>{qty.some(Boolean)?"Para cotizar · "+catalog.flatMap((name,i)=>qty[i]?[qty[i]+" × "+name.split(" ")[0]]:[]).join(" / "):"Sumá piezas para armar el pedido."}</output>
  </>;
}

const routes=["Rosario","Córdoba","Mar del Plata"];
function Route(){
  const [to,select]=useState(0);
  const [load,setLoad]=useState(4);
  const base=[90000,165000,126000][to];
  const money=(n:number)=>"$ "+n.toLocaleString("es-AR");
  const path=["M40 143 Q173 14 357 58","M40 143 Q110 2 260 25","M40 143 Q179 61 380 146"][to];
  return <>
    <svg viewBox="0 0 420 185" className={s.diagram} role="img" aria-label={"Trayecto ilustrativo de Buenos Aires a "+routes[to]}>
      <path d={path} stroke="#ff7735" strokeWidth="2" fill="none"/>
      <path key={path} d={path} className={s.drive} stroke="#fff" strokeWidth="5" fill="none" pathLength="100" strokeLinecap="round"/>
      <text x="30" y="167" fill="white">Buenos Aires</text>
      <text x={[365,270,390][to]} y={[46,16,130][to]} textAnchor="end" fill="white">{routes[to]}</text>
    </svg>
    <label>Destino desde Buenos Aires<select value={to} onChange={e=>select(+e.target.value)}>{routes.map((r,i)=><option key={r} value={i}>{r}</option>)}</select></label>
    <label>Pallets · {load}<input type="range" min="1" max="12" value={load} onChange={e=>setLoad(+e.target.value)}/></label>
    <output>{money(base+load*12000)} ARS · Tarifa ficticia<br/>{money(base)} de base + $ 12.000 por pallet.</output>
  </>;
}

const demos={metalurgicas:Metal,constructoras:Works,"fabricantes-de-maquinaria":Motor,"empresas-de-ingenieria":Structure,"proveedores-industriales":Cart,logistica:Route};
export default function Demo({slug}:{slug:keyof typeof demos}){
  const Panel=demos[slug];
  return <div className={s.panel}><Panel/></div>;
}
