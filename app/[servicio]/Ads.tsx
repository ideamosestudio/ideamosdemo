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
    <img className={a.scene} alt="Vidriera de una panadería al anochecer" src={path+"/media/portadas/vidriera-ads.webp"} srcSet={path+"/media/portadas/vidriera-ads-1080.webp 1080w, "+path+"/media/portadas/vidriera-ads-1500.webp 1500w, "+path+"/media/portadas/vidriera-ads.webp 1942w"}
     sizes="(max-width: 540px) 800px, (max-width: 960px) 1250px, 1942px" width="1942" height="809" fetchPriority="high"/>
    <div className={a.layout}>
      <div>
        <h1><span className={a.tag}>Agencia de Google Ads</span>{" "}Que te encuentren <span>cuando te buscan.</span></h1>
        <p>Llegá a quienes buscan lo que vendés.</p>
        <p>En Ideamos configuramos tu campaña de Google Ads en Argentina. El primer mes de seguimiento está incluido.</p>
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
      <div data-illuminate="" className={a.bakery}>
        <img src={path+"/media/portadas/ads-1440.webp"} srcSet={path+"/media/portadas/ads-720.webp 720w, "+path+"/media/portadas/ads-1440.webp 1440w"} sizes="100vw" decoding="async" width="1440" height="960" loading="lazy" alt=""/>
        <div>
          <span className={a.tag}>Gestión de campañas</span>
          <h2>¿Cómo configuramos tu campaña de Google Ads?</h2>
        </div>
      </div>
      <CampaignSteps/>
    </section>
  </>
}

const questionOrder=[0,2,7,8,9,1,4,3,5,6];
const links=[
  ["#propuesta-inicial","Pedir presupuesto"],
  ["#informe-campana","Ver un ejemplo de informe"],
  ["#prueba","Calcular con mis números"],
  ["#propuesta","Consultar por mi cuenta"],
  ["#informe-campana","Ver cómo contamos las ventas"],
  ["#gestion","Ver cómo trabajamos"],
  [path+"/agencia-posicionamiento-seo/","Conocer el servicio de SEO"],
  ["https://support.google.com/google-ads/answer/1722120?hl=es-419","Cómo revisa Google los anuncios"],
  ["#prueba","Calcular mi inversión"],
  ["#incluye","Ver qué incluye el servicio"]
];
export function AdsQuestions({faq}:{faq:[string,string][]}){
  return <section className={a.questions} id="preguntas" aria-labelledby="ads-questions-title">
    <div data-illuminate="" className={a.faqGrid}>
      <div className={a.faqTitle}>
        <span className={a.tag}>Preguntas frecuentes</span>
        <h2 id="ads-questions-title">Inversión y resultados</h2>
      </div>
      <div className={a.groups}>
        <div className={a.topic}>
          {questionOrder.map(i=><details key={faq[i][0]} name="dudas">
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
        </div>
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
 ["Investigamos","Vemos qué buscan en tu zona y cuánto cuesta el clic."],
 ["Configuramos","Definimos el presupuesto, las zonas y los horarios."],
 ["Publicamos","El anuncio lleva a tu oferta para facilitar la consulta."],
 ["Ajustamos","Excluimos búsquedas que no te sirven, como pedidos de empleo."],
 ["Medimos","Calculamos con vos el costo de cada venta."]
] as const;

function CampaignSteps(){
 return <div id="gestion-pasos" className={c.monthly}>
  <ol data-illuminate="">{stages.map(([title,copy],index)=><li key={title}>
    <div className={c.stageArt}>
     <img src={path+"/media/edicion/ads-"+title.toLowerCase()+".webp"} alt="" loading="lazy" decoding="async" width="360" height="360"/>
    </div>
    <div><span className={c.stepNumber} aria-hidden="true">Paso {index+1}</span><strong>{title}</strong>{copy}</div>
   </li>)}</ol>
  <aside data-illuminate="" id="incluye" className={a.terms} aria-label="Condiciones de la campaña">
   <h3>Qué incluye <em>el servicio</em></h3>
   <svg className={a.contours} viewBox="0 0 360 140" fill="none" aria-hidden="true" preserveAspectRatio="none">
    {Array.from({length:17},(_,i)=><path key={i} d={`M-10 ${14+i*7} C115 ${8+i*12} 160 ${210-i*7} 370 ${70+i*8}`}/>)}
   </svg>
   <dl>
    <div><dt><svg viewBox="0 0 32 32" aria-hidden="true"><rect x="3" y="6" width="26" height="23" rx="5"/><path d="M3 13h26M10 3v6M22 3v6"/><path stroke="currentColor" d="m11 21 3 3 7-7"/></svg>
     Seguimiento incluido</dt><dd>El primer mes revisamos las búsquedas y ajustamos tus anuncios.</dd></div>
    <div><dt><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M27 12A12 12 0 1 0 28 20M27 5v7h-7"/><path stroke="currentColor" d="M16 9v8l5 3"/></svg>
     Después, vos elegís</dt><dd>Desde el segundo mes, el seguimiento es opcional y se cotiza aparte.</dd></div>
    <div><dt><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3 5 7v8q0 9 11 14 11-5 11-14V7Z"/><circle cx="16" cy="13" r="3" stroke="currentColor"/><path stroke="currentColor" d="M10 21q6-7 12 0"/></svg>
     Tu cuenta es tuya</dt><dd>Conservás el acceso y el control de tu cuenta de Google Ads.</dd></div>
    <div><dt><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 29V4h20v25l-5-3-5 3-5-3Z"/><path stroke="currentColor" d="M11 11h5m5 0h.1M11 17h5m5 0h.1"/></svg>
     Costos por separado</dt><dd>Te detallamos cuánto pagás a Google y cuánto a Ideamos.</dd></div>
   </dl>
  </aside>
 </div>
}
