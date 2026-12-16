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
  command("event", "industrial_" + event, { ...params, send_to: "G-PZH5K8NS3P" });
}

const report: Parameters<typeof useReportWebVitals>[0] = ({name, value, rating}) => {
  if (["LCP", "INP", "CLS"].includes(name)) {
    measure("vital", { metric_name: name, metric_value: Number(value.toFixed(4)), rating });
  }
};

export function Journey({message, company, goal}: {message: string; company: string; goal: string}) {
  useReportWebVitals(report);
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
      document.querySelectorAll("main a, main button, main summary, main fieldset, main select, main [role=radiogroup], main figcaption, main output, main input, main :is(h1, h2, h3, p, blockquote, li, #busqueda-ia), main[data-sector] :is(#revision, #demo, #preguntas, #comparador, #caso, #asistente), #cotizador")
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
    if (message) links.forEach(link => {
      link.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    });

    function click(event: MouseEvent) {
      const link = event.target instanceof Element && event.target.closest("a");
      if (!link || event.defaultPrevented) return;
      if (link.dataset.origin) measure("tool_cta",{placement:link.dataset.origin,destination:link.hash.slice(1)});
      if (link.hostname === "wa.me") {
        const section = link.closest("section");
        const placement = section?.id || (section ? "hero" : link.closest("footer") ? "footer" : "floating");
        measure("contact_intent", { placement, company, goal: link.closest("#propuesta") && !goal ? "consulta" : goal });
      } else if (link.dataset.client) {
        measure("testimonial", { client: link.dataset.client });
      } else if (link.closest("#proyectos article")) {
        measure("project", { project: link.closest("article")?.querySelector("h3")?.textContent ?? "", destination: link.hostname });
      }
    }
    document.addEventListener("click", click);
    return () => {
      document.removeEventListener("click", click);
      links.forEach((link, i) => { link.href = original[i]; });
    };
  }, [message, company, goal]);
  return null;
}
