"use client";
import {createContext, useContext, useState, type ReactNode} from "react";
import {signal} from "../../lib/measurement";

export const brands=["Clima Sur","Taller Rueda","Casa Lino","Estudio Norte","Papel Sur"];
export const industries=["Servicios a domicilio","Negocio local","Tienda online","Servicios profesionales","Industria y venta mayorista"];
const Business=createContext<{sector:number|null;choose:(i:number)=>void}>({sector:null,choose:()=>{}});
export const useBusiness=()=>useContext(Business);
export function Journey({children}:{children:ReactNode}){
 const [sector,choose]=useState<number|null>(null);
 return <Business.Provider value={{sector,choose}}>{children}</Business.Provider>
}
export function measure(action:string,detail:string){
 signal("seo_"+action,{servicio:"seo",detalle:detail});
}
