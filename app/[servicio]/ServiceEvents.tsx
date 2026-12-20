"use client";
import {useEffect} from "react";
import {signal} from "../../lib/measurement";

export function ServiceEvents({ art }: { art: string }) {
  useEffect(()=>{
    if(!window.IntersectionObserver) return;
    const lab=document.getElementById("prueba");
    if(!lab) return;
    const visible=new Set<Element>();
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(entry.isIntersecting)visible.add(entry.target);
        else visible.delete(entry.target);
      }
      document.body.toggleAttribute("data-service-demo",visible.size>0);
    });
    observer.observe(lab);
    if(art==="ads")document.querySelectorAll("#formatos,#gestion,#cuadra,#preguntas,#propuesta-inicial").forEach(el=>observer.observe(el));
    document.querySelectorAll("main[data-service] :is(#inversion,details[data-deeper])").forEach(el=>observer.observe(el));
    return ()=>{observer.disconnect();document.body.removeAttribute("data-service-demo")};
  },[art]);
  useEffect(() => {
    if (navigator.doNotTrack === "1") return;
    const main = document.querySelector("main[data-service]");
    if (!main) return;
    const used = new Set<string>();
    const answered = new Set<Element>();
    let editing = false;
    function track(event: string) {
      signal(event,{servicio:art,ubicacion:"propuesta"});
    }
    function abandon() {
      if (editing) track("servicio_formulario_abandono");
      editing = false;
    }
    function submitted() {
      editing = false;
    }
    function report(e: Event) {
      if (!(e.target instanceof Element)) return;
      const source = e.target.closest(".floating-whatsapp")
        ? "flotante"
        : e.target.closest("section,header")?.id || "portada";
      const link = e.target.closest("a");
      if (source === "propuesta") {
        if (e.type === "input" && e.target.closest("form") && !editing) {
          editing = true;
          track("servicio_formulario_inicio");
        }
        if (e.type === "change" && e.target.matches("select") && !answered.has(e.target)) {
          answered.add(e.target);
          if (answered.size === 1) track("servicio_asesor_inicio");
          if (answered.size === 4) track("servicio_asesor_completo");
        }
      }
      if (e.type === "click" && link?.hostname === "wa.me") {
        if(art==="seo"){
          const contact=document.getElementById("propuesta");
          const personalized=source!=="flotante"||contact?.dataset.sync==="true";
          signal("seo_contacto",{canal:"whatsapp",modalidad:personalized?contact?.dataset.seoChoice??"general":"general",ubicacion:source});
        }
        window.dataLayer?.push({ event: "servicio_whatsapp_click", servicio: art, ubicacion: source });
      } else if (
        !used.has(source) &&
        ["prueba", "portada"].includes(source) &&
        (e.type === "change" || e.target.closest("button"))
      ) {
        used.add(source);
        window.dataLayer?.push({
          event: source === "prueba" ? "servicio_prueba" : "servicio_demo_portada",
          servicio: art,
        });
      }
    }
    const floating = document.querySelector(".floating-whatsapp");
    floating?.addEventListener("click", report);
    main.addEventListener("click", report);
    main.addEventListener("change", report);
    main.addEventListener("input", report);
    main.addEventListener("lead-finished", submitted);
    window.addEventListener("pagehide", abandon);
    return () => {
      window.removeEventListener("pagehide", abandon);
      main.removeEventListener("input", report);
      main.removeEventListener("lead-finished", submitted);
      floating?.removeEventListener("click", report);
      main.removeEventListener("click", report);
      main.removeEventListener("change", report);
    };
  }, [art]);
  return null;
}
