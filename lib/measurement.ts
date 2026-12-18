import { WHATSAPP_NUMBER } from "./whatsapp";

const destination = "G-PZH5K8NS3P";
export function signal(event: string, fields: Record<string,string|number>) {
  if (navigator.doNotTrack === "1") return;
  function enqueue(...args: [string,string,Record<string,string|number>]) {
    if (window.gtag) return window.gtag(...args);
    // Google expects the command's arguments object.
    // eslint-disable-next-line prefer-rest-params
    (window.dataLayer ??= []).push(arguments);
  }
  enqueue("event",event,{...fields,send_to:destination});
}

// GTM measures native links. Only call this for button-driven navigation.
export function buttonContact(area:string) {
  const page=document.querySelector<HTMLElement>("main[data-landing]")?.dataset.landing;
  if(page)signal("contacto_ubicacion",{pagina:page,ubicacion:area,detalle:"boton"});
  signal("click_whatsapp",{contact_method:"whatsapp",ubicacion:area});
}

// Only mark links on the new landings with a paid Google entry.
// Never copy campaign parameters, click IDs or form fields into the reference.
export function paidGoogleEntry(params:URLSearchParams) {
  if (["gclid","gbraid","wbraid"].some(key=>params.get(key)?.trim())) return true;
  return params.get("utm_source")?.toLowerCase()==="google" &&
    /^(cpc|ppc|paid_search)$/i.test(params.get("utm_medium")??"");
}

export function contactDestination(href:string) {
  if (navigator.doNotTrack==="1" || !document.querySelector("main[data-landing]")) return href;
  const params=new URLSearchParams(location.search);
  if (!paidGoogleEntry(params) || params.get("revision_interna")==="1") return href;
  const link=new URL(href);
  if (link.origin!=="https://wa.me" || link.pathname!=="/"+WHATSAPP_NUMBER) return href;
  const text=link.searchParams.get("text");
  const ref="Ref. Google Ads";
  if (!text || text.endsWith(ref)) return href;
  link.searchParams.set("text",text+"\n\n"+ref);
  return link.href;
}

export function attachMeasurement() {
  // GTM reads Click URL and GA4 enhanced measurement reads link_url.
  // Keep the original text only for navigation, outside the tracking payload.
  function protect(e: MouseEvent) {
    if (e.defaultPrevented || !(e.target instanceof Element)) return;
    const a=e.target.closest<HTMLAnchorElement>("a[href]");
    if (!a || a.origin!=="https://wa.me" || a.pathname!=="/"+WHATSAPP_NUMBER || !a.search) return;
    const original=a.href, clean=a.origin+a.pathname;
    const destinationUrl=contactDestination(original);
    a.href=clean;
    e.preventDefault();
    if (a.target==="_blank" || e.ctrlKey || e.metaKey || e.shiftKey || e.button===1)
      window.open(destinationUrl,"_blank","noopener,noreferrer");
    else window.location.assign(destinationUrl);
    window.setTimeout(()=>{if(a.href===clean)a.href=original},0);
  }
  const seen=new Set<string>();
  function engage(e:Event) {
    if(!(e.target instanceof Element)||!e.target.closest("a,button,input,select,summary,textarea"))return;
    const zone=e.target.closest<HTMLElement>("main [data-project],main [data-case],main [data-tool-panel],main [data-scene],main [data-reading],main #practica,main #demo,main #catalogo,main #prueba,main #orientador,main #propuesta,main #cotizador,main #proyectos,main #propuesta-inicial,main #revision");
    if(!zone)return;
    const key=zone.id||zone.dataset.case||zone.dataset.scene||"herramienta";
    const page=location.pathname;
    if(seen.has(page+key))return;
    seen.add(page+key);
    signal("ideamos_interaccion",{seccion:key,ruta:page});
  }
  window.addEventListener("click",protect,true);
  window.addEventListener("auxclick",protect,true);
  document.addEventListener("click",engage,true);
  document.addEventListener("change",engage,true);
  return ()=>{
    window.removeEventListener("click",protect,true);
    window.removeEventListener("auxclick",protect,true);
    document.removeEventListener("click",engage,true);
    document.removeEventListener("change",engage,true);
  };
}
