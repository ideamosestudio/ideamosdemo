import ServiceIcon from "../../components/ServiceIcon";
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
    <ServiceIcon name={html?"code":"file"} size={40}/>
    <span><strong aria-live="polite">{name||(html?"Página guardada":"Informe de Lighthouse")}</strong>
      <small>{html?"HTML o HTM · Hasta 5 MB":"JSON móvil · Hasta 15 MB"}</small>
    </span>
    <b>{name?"Cambiar":"Elegir archivo"}</b>
  </label>
}
