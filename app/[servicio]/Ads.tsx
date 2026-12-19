import CampaignMark from "./CampaignMark";
import {LocalExample} from "./CampaignScope";
import {ClickExample} from "./ClickExample";
import {Story} from "./Campaign";
import Street from "./Street";
import c from "./campaign.module.css";
import CoverOption from "./CoverOption";
import AdFormats from "./AdFormats";
import {answers} from "../../lib/adsQuestions";
import CoverDemo from "./CoverDemo";
import ServiceIcon from "./AdsIcon";
import a from "./ads.module.css";

const path=process.env.NEXT_PUBLIC_BASE_PATH??"";
export function AdsHero(){
  return <CoverOption><header className={a.hero}>
    <img className={a.scene} alt="Vidriera de una panadería al anochecer" src={path+"/media/portadas/vidriera-ads.webp"} width="1942" height="809" fetchPriority="high"/>
    <div className={a.layout}>
      <div>
        <h1><span className={a.tag}>Agencia de Google Ads</span>Que te encuentren <span>cuando te buscan.</span></h1>
        <p>Tu vidriera también está en Google.</p>
        <p>En Ideamos armamos tu campaña de Google Ads y medimos con vos qué consultas terminan en ventas.</p>
        <div className={a.actions}><a href="#contacto-servicio">Planificar mi campaña</a><a href="#prueba">Calcular mi inversión</a></div>
      </div>
      <div className={a.window}>
        <Story/>
        <CoverDemo art="ads"/>
      </div>
    </div>
  </header></CoverOption>
}

function AdsBasics(){
  return <section id="como-funciona" className={a.basics}>
    <div>
      <ClickExample/>
      <details className={a.formats}>
        <summary>¿Dónde aparece tu anuncio y cómo pagás?</summary>
        <AdFormats/>
      </details>
    </div>
  </section>
}

export function AdsOverview(){
  return <>
    <AdsBasics/>
    <Street/>
    <section className={a.service} id="gestion">
      <div className={a.bakery}>
        <img src={path+"/media/portadas/ads-1440.webp"} width="1440" height="960" loading="lazy" alt=""/>
        <div>
          <span className={a.tag}>Gestión de campañas</span>
          <h2>¿Qué hacemos con tu presupuesto?</h2>
          <p><LocalExample step={0}>Elegimos en qué búsquedas mostrar tus anuncios según lo que vendés, dónde atendés y cuánto te deja cada venta.</LocalExample></p>
        </div>
      </div>
      <div className={a.decisions} id="gestion-pasos">
        <div>
          <div className={a.stepMark}><CampaignMark step={1}/><span>Paso 1</span></div>
          <h3>Filtramos búsquedas</h3>
          <p><LocalExample step={1}>Si recibís pedidos de empleo, excluimos términos como “trabajo” para evitar pagar por esos clics.</LocalExample></p>
        </div>
        <div>
          <div className={a.stepMark}><CampaignMark step={2}/><span>Paso 2</span></div>
          <h3>Facilitamos el contacto</h3>
          <p><LocalExample step={2}>Llevamos a cada persona a la oferta que buscó para que pueda pedir precio o reservar un turno.</LocalExample></p>
        </div>
        <div>
          <div className={a.stepMark}><CampaignMark step={3}/><span>Paso 3</span></div>
          <h3>Medimos el resultado</h3>
          <p><LocalExample step={3}>Comparamos cuánto te cuesta conseguir cada venta con el margen que te deja.</LocalExample></p>
        </div>
      </div>
    </section>
  </>
}

const topics=[
  {name:"Inversión",icon:"coins",questions:[0,2]},
  {name:"Consultas y ventas",icon:"chart",questions:[1,4]},
  {name:"Antes de empezar",icon:"brief",questions:[3,5,6]}
] as const;
const links=[
  ["#propuesta-inicial","Armar mi presupuesto"],
  ["#informe-campana","Ver un ejemplo de informe"],
  ["#prueba","Calcular con mis números"],
  ["#propuesta","Consultar por mi cuenta"],
  ["#informe-campana","Ver cómo contamos las ventas"],
  ["#gestion","Ver cómo trabajamos"],
  [path+"/agencia-posicionamiento-seo/","Conocer el servicio de SEO"]
];
export function AdsQuestions({faq}:{faq:[string,string][]}){
  return <section className={a.questions} id="preguntas" aria-labelledby="ads-questions-title">
    <div className={a.faqGrid}>
      <div className={a.faqTitle}>
        <span className={a.tag}>Preguntas frecuentes</span>
        <h2 id="ads-questions-title">Inversión y resultados</h2>
      </div>
      <div className={a.groups}>
        {topics.map(topic=><div className={a.topic} key={topic.name}>
          <h3><ServiceIcon name={topic.icon} size={42}/>{topic.name}</h3>
          {topic.questions.map(i=><details key={faq[i][0]} name="dudas">
            <summary>{faq[i][0]}<span aria-hidden="true"/></summary>
            <div>
              <dl className={a.answers}>{answers[i].map(([title,copy,icon])=>
                <div key={title}><dt><ServiceIcon name={icon} size={38}/>{title}</dt><dd>{copy}</dd></div>
              )}</dl>
              <a href={links[i][0]}>{links[i][1]}
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 10h15m-6-6 6 6-6 6"/></svg>
              </a>
            </div>
          </details>)}
        </div>)}
        <aside className={a.hiring} aria-label="Guía de contratación">
          <h3>Antes de firmar</h3>
          <p>Pedí los costos por separado, conservá el acceso a tu cuenta y acordá cómo medir las ventas.</p>
          <a href={path+"/herramientas/#ads"}>Probar otros escenarios de inversión</a>
        </aside>
      </div>
      <a className={a.guide} href={path+"/blog/diseno-web-profesional/cuanto-invertir-google-ads/"}>
        <img src={path+"/media/portadas/guia-ads.webp"} loading="lazy" width="640" height="360" alt=""/>
        <span>Guía práctica</span>
        <strong>Cuánto invertir en Google Ads</strong>
        <b>Leer la guía <svg width="19" height="19" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true"><path d="M3 17 16 4M4 4h12v12"/></svg></b>
      </a>
    </div>
  </section>
}

const stages=[
 ["Investigamos","Analizamos qué buscan en tu zona y cuánto cuesta cada clic."],
 ["Configuramos","Definimos dónde y cuándo anunciar y cuánto invertir."],
 ["Publicamos","Cada anuncio lleva a la oferta que buscó la persona."],
 ["Ajustamos","Priorizamos las búsquedas que generan ventas."],
 ["Medimos","Revisamos cuántas consultas terminan en ventas."]
] as const;

export function Monthly(){
 return <section id="gestion-mensual" className={c.monthly}>
  <span className={a.tag}>Gestión de campañas</span>
  <h2>¿Cómo configuramos tu campaña de Google Ads?</h2>

  <ol>{stages.map(([title,copy],index)=><li key={title}>
    <div className={c.stageArt}>
     <img src={path+"/media/edicion/ads-"+title.toLowerCase()+".webp"} alt="" loading="lazy" decoding="async" width="360" height="360"/>
    </div>
    <div><span className={c.stepNumber} aria-hidden="true">Paso {index+1}</span><strong>{title}</strong>{copy}</div>
   </li>)}</ol>
  <aside className={a.terms} aria-label="Condiciones de la campaña">
   <h3>Tu campaña, con las cuentas claras.</h3>
   <dl>
    <div><dt>Tu cuenta es tuya</dt><dd>Conservás el acceso y el control de tu cuenta de Google Ads.</dd></div>
    <div><dt>Costos por separado</dt><dd>En la propuesta distinguimos lo que pagás a Google de los honorarios de Ideamos.</dd></div>
    <div><dt>Seguimiento incluido</dt><dd>El primer mes revisamos las búsquedas y ajustamos los anuncios.</dd></div>
    <div><dt>Continuidad opcional</dt><dd>Desde el segundo mes, el seguimiento es opcional y se cotiza aparte.</dd></div>
   </dl>
  </aside>
 </section>
}
