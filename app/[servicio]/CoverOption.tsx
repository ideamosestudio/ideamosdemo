"use client";
import {useCampaign} from "./CampaignScope";
import {useSyncExternalStore,type ReactNode} from "react";
import CoverDemo from "./CoverDemo";
import a from "./ads.module.css";

const subscribe=()=>()=>{};
const preview=()=>new URLSearchParams(location.search).get("portada")==="consulta";

export default function CoverOption({children}:{children:ReactNode}){
  const campaign=useCampaign();
  const alternate=useSyncExternalStore(subscribe,preview,()=>false);
  if(!alternate)return children;
  return <header className={a.alternate}>
    <div className={a.copy}>
      <span className={a.tag}>Agencia de Google Ads</span>
      <h1>¿Cuánto te cuesta <span>ganar un cliente?</span></h1>
      <p>Mostramos tu negocio a quienes buscan lo que vendés. Seguimos cada consulta con tu equipo para saber qué anuncios generan ventas.</p>
      <div className={a.actions}><a className="orange-cta" href="#prueba">Calcular mi inversión</a><a className="site-cta site-cta-outline" href="#contacto-servicio" onClick={()=>campaign?.setChoice(1)}>Consultar por mi campaña</a></div>
    </div>
    <div className={a.store}>
      <CoverDemo art="ads"/>
      <img src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/portadas/vidriera-ads.webp"} alt="Panadería iluminada al anochecer" width="1942" height="809"/>
      <div><small>De la búsqueda al pedido · Ejemplo</small>
        <span>“panadería cerca de mí”</span>
        <b>¿Te puedo encargar dos docenas para mañana?</b>
      </div>
    </div>
  </header>
}
