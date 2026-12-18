"use client";

import Order from "./Order";
import { useState } from "react";
import s from "./industrial.module.css";

function Switches<T extends string | number>({label, name, values, value, change}: {
  label: string; name: string; values: T[]; value: T; change: (next: T) => void;
}) {
  return <fieldset>
    <legend>{label}</legend>
    <div>{values.map(item => <label key={item}>
      <input type="radio" name={name} checked={item === value} onChange={() => change(item)} />
      <span>{item}</span>
    </label>)}</div>
  </fieldset>;
}

export default function CatalogExample() {
  const [detail,focus]=useState(false);
  const [length, setLength] = useState(600);
  const [finish, setFinish] = useState("Acero galvanizado");
  const [units, setUnits] = useState(12);
  // Scale the barrel only. The bearing caps and axle keep their diameter.
  const barrel = length * 0.29;
  const x = (320 - barrel) / 2;
  const edge = x - 11;
  const image = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/media/rodillo-industrial.webp";
  return <div className={s.sample}>
    <div className={s.drawing}>
      <p>Rodillo transportador <span>RT–{length}</span></p>
      <svg aria-hidden="true" viewBox="0 0 320 12" style={{width:"100%",display:"block"}}>{Array.from({length:65},(_,i)=><path key={i} stroke={i%8?"#777":"#ff853f"} d={`M${i*5} 0v${i%8?4:10}`}/>)}</svg>
      <svg className={s.roller} viewBox={detail?(x-48)+" 0 96 96":"0 0 320 116"} role="img" aria-label={`Rodillo de ${finish.toLowerCase()}, ${length} mm`}>
        <defs>
          <image id="roller-photo" href={image} width="1200" height="400" />
          <linearGradient id="inox" x2="0" y2="1">
            <stop stopColor="#ecf5ff"/><stop offset=".12" stopColor="#66707d"/>
            <stop offset=".29" stopColor="#fff"/><stop offset=".5" stopColor="#a7b3c5"/>
            <stop offset=".65" stopColor="#f9fcff"/><stop offset=".87" stopColor="#393f4a"/>
            <stop offset="1" stopColor="#8b939d"/>
          </linearGradient>
        </defs>
        <g className={s.metal}>
          <svg x={x-42} width="42" height="96" viewBox="0 0 175 400">
            <use href="#roller-photo" />
          </svg>
          <svg x={x-.5} width={barrel+1} height="96" viewBox="175 0 850 400" preserveAspectRatio="none">
            <use href="#roller-photo" />
          </svg>
          <svg x={x+barrel} width="42" height="96" viewBox="1025 0 175 400">
            <use href="#roller-photo" />
          </svg>
          {finish === "Acero inoxidable" && (
            <path d={`M${edge+3} 17.8 H${320-edge+2} q-6 28 -3 59.5 H${edge-1} q-3 -28 4 -59.5Z`} fill="url(#inox)" opacity=".8"/>
          )}
        </g>
        <path stroke="#ff792f" strokeWidth=".9" fill="none" d={`M${edge} 84v23 M${320-edge} 84v23 M${edge} 100H127 M193 100H${320-x}`} />
        <path fill="#ff792f" d={`M${edge} 100l6-3v6z M${320-edge} 100l-6-3v6z`} />
        <text x="160" y="104" fill="#ff995c" fontSize="13" textAnchor="middle">{length} mm</text>
      </svg>
      {!detail&&<div className={s.dimension} aria-hidden="true" style={{width:length/800*86+"%"}}><span>{length} mm</span></div>}
      <button type="button" className={s.magnify} aria-pressed={detail} onClick={()=>focus(!detail)}>{detail?"Ver rodillo completo":"Ampliar el eje"}</button>
    </div>
    <div className={s.controls}>
      <Switches name="roller-length" label="Largo · mm" values={[400,600,800]} value={length} change={setLength} />
      <Switches name="roller-units" label="Cantidad" values={[6,12,24,48]} value={units} change={setUnits} />
      <Switches name="roller-material" label="Material" values={["Acero galvanizado","Acero inoxidable"]} value={finish} change={setFinish} />
    </div>
    <Order slug="industrial" values={[finish,length+" mm",units+" unidades"]}
      example={`Quisiera cotizar ${units} rodillos RT–${length} de ${length} mm en ${finish.toLowerCase()}. ¿Qué plazo de entrega tienen?`}/>
  </div>;
}
