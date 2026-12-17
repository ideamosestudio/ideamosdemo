"use client";

import {conserveMotion} from "./motion";
import { useEffect } from "react";
import { useReportWebVitals } from "next/web-vitals";
import { WHATSAPP_NUMBER } from "../../lib/whatsapp";

declare global {
  interface Window {
    gtag?: (command: string, name: string, params: Record<string, string | number>) => void;
  }
}

// Use the Google tag already configured by DeferredAnalytics / GTM.
// Queue the standard gtag command even when the container is still loading.
function command(...args: [string, string, Record<string, string | number>]) {
  if (window.gtag) return window.gtag(...args);
  // GTM distinguishes gtag commands (Arguments) from plain dataLayer arrays.
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

export function measure(event: string, params: Record<string, string | number>) {
  if (navigator.doNotTrack==="1") return;
  const sector=document.querySelector<HTMLElement>("main[data-sector]")?.dataset.sector??"industrial";
  const touch=document.querySelector<HTMLElement>("main[data-native-scroll]")?.dataset.touch??"direct";
  command("event", (sector==="rediseno"?"rediseno_":"industrial_") + event, { sector, ...(event==="contact_intent"?{last_interaction:touch}:{}), ...params, send_to: "G-PZH5K8NS3P" });
}

const report: Parameters<typeof useReportWebVitals>[0] = ({name, value, rating}) => {
  if (["LCP", "INP", "CLS"].includes(name)) {
    measure("vital", { metric_name: name, metric_value: Number(value.toFixed(4)), rating });
  }
};

const interests:Record<string,string>={
  metalurgicas:"recibir pedidos con material, medidas y cantidad",
  constructoras:"presentar nuestras obras y recibir consultas para licitaciones",
  "empresas-de-ingenieria":"mostrar nuestros proyectos y captar consultas técnicas",
  "fabricantes-de-maquinaria":"conectar el catálogo de equipos con repuestos y posventa",
  "proveedores-industriales":"recibir pedidos con códigos y cantidades",
  logistica:"recibir pedidos de tarifa con origen, destino y carga",
  industrial:"recibir consultas más completas desde la web"
};

function trackReading(){
  if(!window.IntersectionObserver)return;
  const sections=Array.from(document.querySelectorAll<HTMLElement>(
    "main :is(header[id],section[id],#revision,#preguntas-industria,#diagnostico,[data-rubro])"
  ));
  const shortcuts=document.querySelectorAll<HTMLAnchorElement>('nav[aria-label="Secciones del sector"] a');
  const seen=new Set<string>();
  const active=new Set<Element>();
  let observer:IntersectionObserver;
  function watch(){
    observer?.disconnect();
    active.clear();
    const point=Math.round(innerHeight*.45);
    observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.isIntersecting)active.add(entry.target);
        else active.delete(entry.target);
      }
      const section=current();
      shortcuts.forEach(link=>{
        if(link.hash==="#"+section)link.setAttribute("aria-current","location");
        else link.removeAttribute("aria-current");
      });
      if(section!=="otros" && !seen.has(section)){
        seen.add(section);
        measure("section_view",{section});
      }
    },{rootMargin:`${-point}px 0px ${point+1-innerHeight}px 0px`});
    for(const node of sections)observer.observe(node);
  }
  function current(){
    for(let i=sections.length-1;i>=0;i--){
      if(active.has(sections[i]))return sections[i].id||"oportunidades";
    }
    return "otros";
  }
  function exit(){
    measure("page_exit",{section:current(),transport_type:"beacon"});
  }
  watch();
  window.addEventListener("resize",watch);
  window.addEventListener("pagehide",exit);
  return ()=>{
    observer.disconnect();
    window.removeEventListener("resize",watch);
    window.removeEventListener("pagehide",exit);
  };
}

export function Journey({message, company, goal}: {message: string; company: string; goal: string}) {
  useReportWebVitals(report);
  useEffect(trackReading,[]);
  useEffect(()=>{
    const nav=document.querySelector<HTMLElement>('nav[aria-label="Secciones del sector"]');
    if(!nav)return;
    let previous=scrollY;
    function scroll(){
      const y=scrollY;
      if(Math.abs(y-previous)<18)return;
      nav?.toggleAttribute("data-away",y>previous && y>innerHeight && nav.getBoundingClientRect().top<=62);
      previous=y;
    }
    window.addEventListener("scroll",scroll,{passive:true});
    return ()=>window.removeEventListener("scroll",scroll);
  },[]);
  useEffect(() => {
    const main=document.querySelector("main[data-native-scroll]");
    if(conserveMotion()) main?.setAttribute("data-lite","");
    return ()=>main?.removeAttribute("data-lite");
  },[]);
  useEffect(()=>{
    const hero=document.querySelector<HTMLElement>("main[data-sector] > header");
    if(!hero || conserveMotion()) return;
    const motion=matchMedia("(prefers-reduced-motion: no-preference)");
    const light=(event:PointerEvent)=>{
      if(!motion.matches || event.pointerType!=="mouse") return;
      const rect=hero.getBoundingClientRect();
      hero.style.setProperty("--light-x",event.clientX-rect.left+"px");
      hero.style.setProperty("--light-y",event.clientY-rect.top+"px");
      hero.setAttribute("data-lit","");
    };
    const clear=()=>hero.removeAttribute("data-lit");
    hero.addEventListener("pointermove",light);
    hero.addEventListener("pointerleave",clear);
    return ()=>{
      hero.removeEventListener("pointermove",light);
      hero.removeEventListener("pointerleave",clear);
    };
  },[]);
  // Keep the floating contact clear of controls without polling on scroll.
  useEffect(() => {
    const button = document.querySelector<HTMLElement>(".floating-whatsapp");
    if (!button || !window.IntersectionObserver) return;
    let observer: IntersectionObserver | undefined;
    const observe = () => {
      observer?.disconnect();
      button.removeAttribute("data-obstructs");
      if (innerWidth > 960) return;
      const hits = new Set<Element>();
      const edge = document.querySelector("main[data-sector]") ? 104 : innerWidth <= 720 ? 72 : 92;
      const area = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) hits.add(entry.target);
          else hits.delete(entry.target);
        }
        button.toggleAttribute("data-obstructs", hits.size > 0);
      }, {rootMargin: `${edge-innerHeight}px 0px 0px ${edge-innerWidth}px`});
      document.querySelectorAll("main a, main button, main summary, main fieldset, main select, main [role=radiogroup], main figcaption, main output, main input, main :is(h1, h2, h3, p, blockquote, li, #busqueda-ia, #antes-despues, #antes-de-contratar, #revision, figure:has(a[data-client]), #consulta, #criterio), main[data-sector] :is(#demo, #preguntas, #comparador, #caso, #asistente), #cotizador")
        .forEach(el => area.observe(el));
      observer = area;
    };
    observe();
    window.addEventListener("resize", observe);
    return () => {
      observer?.disconnect();
      button.removeAttribute("data-obstructs");
      window.removeEventListener("resize", observe);
    };
  }, []);
  useEffect(() => {
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>(`a[href^="https://wa.me/${WHATSAPP_NUMBER}"]`))
      .filter(link => !link.closest("#propuesta"));
    const original = links.map(link => link.href);
    const main=document.querySelector<HTMLElement>("main[data-native-scroll]");
    const sector=main?.dataset.sector??"industrial";
    function update(){
      const context=main?.dataset.interest;
      const intro=sector==="industrial" ? (company?"Somos del rubro "+company+". ":"") : "Les escribo por diseño web para "+company.toLowerCase()+". ";
      const interest=context==="ia"?"mejorar cómo se entiende nuestra oferta en búsquedas con IA":interests[sector];
      const source=context==="revision"?"Hice el diagnóstico de la web. ":context==="demo"?"Probé la demostración. ":"";
      // Keep explicit project goals ahead of inferred interest.
      const text=context && (!goal||goal==="web_sectorial")
        ?"Hola, Ideamos. "+intro+source+"Queremos "+interest+". ¿Podemos hablar del proyecto?"
        :message;
      links.forEach((link,i)=>{
        link.href=text?`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`:original[i];
      });
    }
    function interact(event:Event){
      if(!main)return;
      const target=event.target;
      if(target instanceof Element){
        const tool=target.closest("#antes-de-contratar,#demo,#catalogo,#busqueda-ia,#asistente,#revision,#caso,#proyectos");
        if(tool && target.closest("input,select,button,summary,canvas"))main.dataset.touch=tool.id;
      }
      if(event.type==="industrial-review") main.dataset.interest="revision";
      else if(!(target instanceof Element))return;
      else if(target.closest("#busqueda-ia button,#asistente button")) main.dataset.interest="ia";
      else if(target.closest(":is(#demo,#catalogo) :is(input,button,select,canvas)")) main.dataset.interest="demo";
      else return;
      update();
    }
    update();
    const events=["click","change","industrial-review"];
    events.forEach(event=>document.addEventListener(event,interact));

    function click(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest("a");
      if (!link || event.defaultPrevented) return;
      if(["#cotizador","#diagnostico"].includes(link.hash))measure("cta_click",{placement:link.closest("section,header,nav")?.id||"navigation",target:link.hash.slice(1)});
      if (link.dataset.origin) measure("tool_cta",{placement:link.dataset.origin,destination:link.hash.slice(1)});
      if (link.hostname === "wa.me") {
        const section = link.closest("section");
        const placement = section?.id || (link.closest("footer") ? "footer" : link.closest("header") ? "header" : "floating");
        measure("contact_intent", { placement, company, interest:main?.dataset.interest??"general", goal: link.closest("#propuesta") && !goal ? "consulta" : goal });
      } else if (link.dataset.client) {
        measure("testimonial", { client: link.dataset.client });
      } else if (link.closest("#proyectos article")) {
        measure("project", { project: link.closest("article")?.querySelector("h3")?.textContent ?? "", destination: link.hostname });
      }
    }
    document.addEventListener("click", click);
    return () => {
      events.forEach(event=>document.removeEventListener(event,interact));
      document.removeEventListener("click", click);
      links.forEach((link, i) => { link.href = original[i]; });
    };
  }, [message, company, goal]);
  return null;
}
