"use client";
import {createContext,useContext,useEffect,useState,type ReactNode} from "react";

function useCampaignState(){
 const [offer,setOffer]=useState(""),[place,setPlace]=useState("");
 const [choice,setChoice]=useState(0);
 const business=[offer.trim(),place.trim()].filter(Boolean).join(" · ");
 return {offer,setOffer,place,setPlace,business,choice,setChoice,
  note:business?" Mi negocio y zona · "+business+".":""};
}
const Scope=createContext<ReturnType<typeof useCampaignState>|null>(null);
export function CampaignScope({children}:{children:ReactNode}){
 const state=useCampaignState();
 useEffect(()=>{
  if(!window.IntersectionObserver||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const observer=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue;
    target.setAttribute("data-lit","");
    observer.unobserve(target);
   }
  },{rootMargin:"0px 0px -12% 0px"});
  document.querySelectorAll('main[data-service="ads"] [data-illuminate]').forEach(el=>observer.observe(el));
  return ()=>observer.disconnect();
 },[]);
 return <Scope.Provider value={state}>{children}</Scope.Provider>
}
export const useCampaign=()=>useContext(Scope);

export function LocalExample({children,step}:{children:ReactNode;step:number}){
 const data=useCampaign();
 if(!data?.business)return children;
 const zone=data.place.trim(),service=data.offer.trim()||"tu negocio";
 return [
  <>Para {service}{zone?" en "+zone:""}, empezamos por las búsquedas que pueden terminar en una venta.</>,
  <>Revisamos si “curso” o “trabajo” traen clientes para {service}. Si no te sirven, los excluimos.</>,
  <>Quien busca “{service}{zone?" en "+zone:""}” ve qué ofrecés y puede pedir precio por WhatsApp.</>,
  <>Comparamos lo que gastás en anuncios{zone?" en "+zone:""} con el margen de las ventas confirmadas.</>
 ][step]
}
