"use client";
import {createContext,useContext,useState,type ReactNode} from "react";
import {planPrices} from "../../lib/plan-prices";

export const types=["Sitio de empresa","Tienda online"];
export const changes=[
 ["Diseño","Portada y navegación en celular"],
 ["Contenidos","Textos, fotos y servicios"],
 ["SEO y migración","Posicionamiento y enlaces"],
 ["Funcionalidades","Formularios, turnos o pagos"],
 ["Integraciones","Stock o facturación"]
];
export const problems=["Mi web se ve vieja","Me visitan, pero no me escriben","Hoy vendo otros servicios","No puedo actualizar mi web"];
type Draft={revision:number;problem:number;type:number;pages:string;changes:number[];raw:string;url:string;report:string};
const initial:Draft={revision:0,problem:-1,type:-1,pages:"",changes:[],raw:"",url:"",report:""};
const Context=createContext<{draft:Draft;edit:(change:Partial<Draft>)=>void}>({draft:initial,edit:()=>{}});
export function Intent({children}:{children:ReactNode}){
 const [draft,set]=useState(initial);
 return <Context.Provider value={{draft,edit:patch=>set(prev=>({...prev,...patch}))}}>{children}</Context.Provider>
}
export function useIntent(){
 const {draft,edit}=useContext(Context);
 const {problem,type,pages,changes:picked,url,report}=draft;
 const unit=type===1?"categorías":"páginas";
 const count=Number(pages);
 const plan=type<0||count<1?null:type===1?(count<=10?planPrices[2]:count<=40?planPrices[3]:null):count===1?planPrices[0]:count<=4?planPrices[1]:null;
 const brief=(url?" Mi web es "+url+"\n":"")+[

 problems[problem],
 type>=0&&types[type]+(count?" ("+pages+" "+(count===1?unit.slice(0,-1):unit)+")":""),
 picked.length&&"Me interesa revisar "+picked.map(i=>changes[i][0].toLowerCase()).join(", "),
 ].filter(Boolean).map(x=>" "+x+".").join("")+report;
 return {draft,edit,brief,unit,plan};
}
