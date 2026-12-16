"use client";

import Glyph from "./Glyph";
import ArrowIcon from "../../components/ArrowIcon";
import {useState} from "react";
import {measure} from "./Journey";
import s from "./studio.module.css";

const examples = {
  industrial: ["Fabricamos componentes industriales.", "No puedo confirmar si hacen rodillos para cintas.", "Rodillos de acero de 600 mm para cintas transportadoras. Fabricación a pedido.", "El catálogo incluye la medida que buscás. Falta confirmar el diámetro del eje."],
  metalurgicas: ["Soluciones metalúrgicas integrales.", "No encuentro el tipo de corte ni los materiales que trabajan.", "Corte láser de inoxidable de 1 a 6 mm por lote en San Martín, Buenos Aires.", "El taller trabaja inoxidable por lote. Para una chapa de 3 mm, el espesor está dentro del rango publicado."],
  constructoras: ["Construimos grandes espacios.", "No encuentro antecedentes de trabajo con la planta en marcha.", "Ampliación de una nave de 1.200 m² por etapas, con despachos activos durante la obra.", "La constructora documenta una ampliación sin detener los despachos. Consultaría cómo organizó los accesos."],
  "fabricantes-de-maquinaria": ["Equipos de alto rendimiento.", "No puedo verificar si el fabricante da soporte después de la venta.", "Cintas para transporte de cereal. Despiece por modelo y repuestos originales por número de serie.", "El fabricante ofrece cintas para cereal y repuestos. Con la serie podés consultar por una pieza compatible."],
  "empresas-de-ingenieria": ["Ingeniería para la industria.", "No queda claro si el estudio calcula estructuras metálicas.", "Cálculo de naves metálicas. Entregamos memoria de cálculo y planos de uniones.", "El estudio cubre el cálculo y las uniones. Confirmaría si también prepara los planos de taller."],
  "proveedores-industriales": ["Amplia variedad de rodamientos.", "No encuentro la referencia ni las condiciones de entrega.", "Rodamiento 6204, 20 × 47 × 14 mm. Entregas en planta en el Gran Buenos Aires.", "La referencia coincide y hay reparto en el GBA. Falta confirmar stock y fecha de entrega."],
  logistica: ["Llegamos a todo el país.", "No encuentro una frecuencia publicada para ese recorrido.", "Carga paletizada de Rosario a Buenos Aires. Salidas todos los martes y jueves.", "Hay dos salidas semanales en ese sentido. Para reservar, confirmá el horario de retiro."]
};

export default function Visibility({sector}:{sector:keyof typeof examples}) {
  const [detail,setDetail]=useState(true);
  const sample=examples[sector];
  const offset=detail ? 2 : 0;
  return <div className={s.compare} id="busqueda-ia">
    <strong>Cambiá lo que publicás y compará la respuesta</strong>
    <div className={s.switcher} role="group" aria-label="Información publicada en la web">
      {["Texto genérico","Ficha técnica"].map((label,i)=>
        <button type="button" key={label} aria-pressed={offset===2*i} onClick={()=>{
          setDetail(i===1);
          measure("ai_demo",{sector,example:i});
        }}>{label}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <div key={offset} className={s.answer}>
        <Glyph icon="search"/><span>En tu web</span><div>“{sample[offset]}”</div>
        <Glyph icon="ai"/><span>Posible respuesta de la IA</span><div>{sample[offset+1]}</div>
      </div>
    </div>
    <div className={s.note}>Simulación con datos ficticios. No consulta buscadores ni garantiza menciones.</div>
    <a href={sector==="industrial"?"#diagnostico":"#revision"} data-origin="ia">{sector==="industrial"?"Pedir diagnóstico gratuito":"Evaluar mi web"} <ArrowIcon direction="down"/></a>
  </div>;
}
