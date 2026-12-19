import {useState,type ChangeEventHandler} from "react";
import s from "./page.module.css";

export default function FilePicker({html=false,onChange}:{html?:boolean;onChange:ChangeEventHandler<HTMLInputElement>}){
  const [name,setName]=useState("");
  return <label className={s.filePicker}>
    <input type="file" aria-label={html?"Archivo HTML para revisar":"Informe móvil JSON"}
      accept={html?".html,.htm,text/html":".json,application/json"}
      onChange={event=>{
        const file=event.currentTarget.files?.[0];
        if(!file)return;
        setName(file.name);
        onChange(event);
      }}/>
    <svg width="36" height="40" viewBox="0 0 36 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <path fill="url(#ideamos-ink)" d="M6 2h15l10 10v24a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/>
      <path d="M21 2v10h10" fill="url(#ideamos-copper)"/>
      <path stroke="#ff984f" d={html?"m12 20-5 5 5 5m11-10 5 5-5 5M19 18l-3 14":"M10 28v-4m7 4V16m7 12v-8M9 32h17"}/>
    </svg>
    <span><strong aria-live="polite">{name||(html?"Página guardada":"Informe de Lighthouse")}</strong>
      <small>{html?"HTML o HTM · Hasta 5 MB":"JSON móvil · Hasta 15 MB"}</small>
    </span>
    <b>{name?"Cambiar":"Elegir archivo"}</b>
  </label>
}
