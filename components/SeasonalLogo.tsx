"use client";

import {useEffect,useState} from "react";

const base=process.env.NEXT_PUBLIC_BASE_PATH??"";
const start=Date.parse("2026-12-17T00:00:00-03:00");
const end=Date.parse("2027-01-02T00:00:00-03:00");

export function useLogo(){
 const [holiday,setHoliday]=useState(false);
 useEffect(()=>{
  let timer:number|undefined;
  function update(){
   window.clearTimeout(timer);
   const now=Date.now();
   setHoliday(now>=start&&now<end);
   if(now<end) timer=window.setTimeout(update,Math.min(86400000,(now<start?start:end)-now));
  }
  update();
  window.addEventListener("pageshow",update);
  return ()=>{window.clearTimeout(timer);window.removeEventListener("pageshow",update)};
 },[]);
 return base+(holiday?"/logos/ideamos-navidad.webp":"/logos/ideamos-light.webp");
}

export default function SeasonalLogo(){
 const logo=useLogo();
 return <img src={logo} width="870" height="213" style={{aspectRatio:"870/213",objectFit:"contain"}} alt="Ideamos" loading="lazy" decoding="async"/>;
}
