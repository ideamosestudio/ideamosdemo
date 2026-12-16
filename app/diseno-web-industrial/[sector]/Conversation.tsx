"use client";
import {useState} from "react";
import {measure} from "../Journey";
import s from "./sector.module.css";

const scripts:Record<string,[string,string,[string,string],[string,string]]>={
 metalurgicas:["Necesito 200 piezas de inoxidable de 3 mm.","¿Te las entregamos planas o plegadas?",["Solo corte","¿Tenés el desarrollo en plano y la calidad del acero? El taller revisa esos datos antes de cotizar."],["Con plegado","¿Ya definiste ángulos y radios? Podemos coordinar un canal privado para el plano."]],
 constructoras:["Queremos ampliar el depósito sin parar los despachos.","¿En qué etapa están?",["Tenemos pliego","¿Cuándo cierra la licitación? Te contacto con presupuestos para coordinar el envío."],["Recién empezamos","¿Cuántos metros quieren sumar y por dónde entran los camiones? Así preparamos una visita."]],
 "fabricantes-de-maquinaria":["La cinta está parada. Busco un rodamiento.","¿Tenés el número de serie del equipo?",["Tengo la serie","Sumá la posición del despiece y la cantidad. Posventa confirma la referencia."],["Solo una foto","¿Se ve la placa del motor? Con esa foto y el modelo, posventa puede revisar qué versión tenés."]],
 "empresas-de-ingenieria":["Nos piden verificar una cubierta para sumar paneles solares.","¿Con qué documentación cuentan?",["Planos de obra","¿Coinciden con lo construido? El estudio va a necesitar también la distribución y el peso de los paneles."],["Sin planos","¿Dónde está la nave? Primero podemos consultar por el alcance de un relevamiento."]],
 "proveedores-industriales":["Busco doce AR-440 para la flota.","¿Cómo querés recibir las cubiertas?",["Retiro","¿En qué localidad? Ventas puede revisar las doce unidades en el depósito más cercano."],["Entrega","¿A qué código postal y en qué horario? Así incluimos el traslado en la cotización."]],
 logistica:["Necesito mover cuatro pallets a Rosario.","¿Es un despacho único o se repite?",["Por única vez","¿Dónde retiramos y cuánto mide cada pallet? Operaciones confirma el próximo despacho."],["Todas las semanas","¿Cuántas salidas por semana y qué días recibe el depósito? Con eso podemos evaluar un recorrido regular."]]
};
export default function Conversation({slug}:{slug:string}){
  const [choice,choose]=useState<number|null>(null);
  const [start,question,...options]=scripts[slug];
  return <div className={s.chat} id="asistente">
    <div className={s.badge}>Asistente con IA · Simulación guiada</div>
    <div className={s.buyer}>{start}</div>
    <div className={s.reply}>{question}</div>
    <div className={s.replies}>{options.map(([label],i)=><button key={label} aria-pressed={choice===i}
      onClick={()=>{choose(i);if(choice===null&&navigator.doNotTrack!=="1")measure("assistant_demo",{sector:slug})}}>{label}</button>)}</div>
    <div aria-live="polite">{choice!==null&&<div key={choice} className={s.reply}>{options[choice][1]}</div>}</div>
    <small>Elegí una respuesta. El diálogo está escrito de antemano.</small>
  </div>;
}
