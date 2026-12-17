"use client";
import {useRef, useState} from "react";
import {measure} from "./Journey";
import s from "./film.module.css";

type Person={name:string;role:string;video:string;quote:string;site:string};
export default function Film({person,compact=false}:{person:Person;compact?:boolean}){
 const {name,role,quote,site}=person;
 const video=(process.env.NEXT_PUBLIC_BASE_PATH??"")+person.video;
 const poster=video.replace("/testimonials/","/industrial/").replace(".mp4","-video.webp");
 const client=video.split("/").pop()?.split(".")[0];
 const duration=client==="mr"?"0:27":"0:38";
 const started=useRef(false);
 const player=useRef<HTMLDialogElement>(null);
 const [playing,setPlaying]=useState(false);
 return <figure className={s.story} data-compact={compact}>
   <a className={s.cover} href={video} data-client={client} aria-haspopup="dialog"
    onClick={event=>{
     if(event.metaKey||event.ctrlKey||event.shiftKey||event.altKey||!player.current?.showModal)return;
     event.preventDefault();
     started.current=false;
     player.current.showModal();
     setPlaying(true);
    }}>
    <img src={poster} width="840" height="472" alt="" loading="lazy" fetchPriority="low" decoding="async"/>
    <span className={s.action}>Ver testimonio</span>
    <span className={s.time}>{duration}</span>
    <span className={s.signature}><b>{name}</b><span>{role}</span></span>
    <span className={s.play} aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4.4Q6 2.8 7.6 3.7L21 11.2Q22.4 12 21 12.8L7.6 20.3Q6 21.2 6 19.6Z"/></svg></span>
   </a>
   <div className={s.copy}>
    <svg aria-hidden="true" width="32" height="24" viewBox="0 0 32 24" fill="#ff681d"><path d="M0 24V14Q0 3 13 0v5Q6 7 6 13h7v11ZM18 24V14Q18 3 31 0v5q-7 2-7 8h7v11Z"/></svg>
    <blockquote>{client==="mr"?"Desde el primer momento ellos entendieron la idea, lo que estaba buscando":quote}</blockquote>
    <a className={s.visit} href={site} target="_blank" rel="noopener noreferrer">Conocé {client==="mr"?"MR Ingeniería":"CYL Neumáticos"}</a>
   </div>
   <dialog ref={player} className={s.player} aria-label={"Testimonio de "+name} onClose={()=>setPlaying(false)} onClick={e=>{if(e.target===e.currentTarget)player.current?.close()}}>
    <div><strong>{name}</strong><button type="button" onClick={()=>player.current?.close()}>Cerrar ×</button></div>
    {playing&&<video onPlay={()=>{
      if(started.current)return;
      started.current=true;
      const main=document.querySelector<HTMLElement>("main[data-native-scroll]");
      if(main)main.dataset.touch="testimonial_"+client;
      measure("testimonial",{client:client??"video"});
    }} onEnded={()=>measure("testimonial_complete",{client:client??"video"})} src={video} autoPlay controls playsInline aria-label={"Testimonio de "+name}><track kind="captions" src={video.replace(".mp4",".vtt")} srcLang="es" label="Español" default/></video>}
   </dialog>
 </figure>
}
