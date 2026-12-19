import {LocalExample} from "./CampaignScope";
import {Story} from "./Campaign";
import Street from "./Street";
import c from "./campaign.module.css";
import CoverOption from "./CoverOption";
import AdFormats from "./AdFormats";
import {answers} from "../../lib/adsQuestions";
import CoverDemo from "./CoverDemo";
import ServiceIcon from "../../components/ServiceIcon";
import a from "./ads.module.css";

const path=process.env.NEXT_PUBLIC_BASE_PATH??"";
export function AdsHero(){
  return <CoverOption><header className={a.hero}>
    <img className={a.scene} alt="Vidriera de una panadería al anochecer" src={path+"/media/portadas/vidriera-ads.webp"} width="1942" height="809" fetchPriority="high"/>
    <div className={a.layout}>
      <div>
        <h1><span className={a.tag}>Agencia de Google Ads</span>Que te encuentren <span>cuando te buscan.</span></h1>
        <p>Podés tener la mejor vidriera de la cuadra. Si nadie pasa por la puerta, ¿quién entra?</p>
        <p>Con Google Ads aparecés cuando buscan lo que vendés. En Ideamos gestionamos los anuncios y medimos qué consultas terminan en ventas.</p>
        <div className={a.actions}><a href="#contacto-servicio">Planificar mi campaña</a><a href="#prueba">Calcular cuántas ventas necesito</a></div>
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
      <span className={a.tag}>Google Ads en tres pasos</span>
      <h2>¿Cómo llega un cliente desde Google?</h2>
      <p className={a.caseIntro}>Para este ejemplo inventamos una panadería de Palermo, <strong>Sol de Trigo</strong>. Quiere vender desayunos para oficinas. Así puede conseguir un pedido.</p>
      <div className={a.sequence}>
        <div>
          <div className={a.object} aria-hidden="true">
            <img alt="" loading="lazy" decoding="async" src={path+"/media/portadas/pasos-ads.webp"} width="1440" height="480"/>
          </div>
          <h3>Alguien busca</h3>
          <p>Con la campaña activa y el anuncio aprobado, Sol de Trigo ya puede aparecer como “Patrocinado” cuando alguien busca “desayunos en Palermo”.</p>
        </div>
        <div>
          <div className={a.object} aria-hidden="true">
            <img alt="" loading="lazy" decoding="async" src={path+"/media/portadas/pasos-ads.webp"} width="1440" height="480"/>
          </div>
          <h3>Google hace una subasta</h3>
          <p>En cada búsqueda, Google decide qué anuncios mostrar y en qué orden. Evalúa la oferta por clic, el anuncio y la página de destino.</p>
        </div>
        <div>
          <div className={a.object} aria-hidden="true">
            <img alt="" loading="lazy" decoding="async" src={path+"/media/portadas/pasos-ads.webp"} width="1440" height="480"/>
          </div>
          <h3>Pagás por el clic</h3>
          <p>En este ejemplo, la panadería paga cuando alguien hace clic. Después medimos cuántas visitas se convierten en pedidos.</p>
        </div>
      </div>
      <details className={a.formats}>
        <summary>Cuatro formas de anunciar la misma panadería en Google Ads</summary>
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
        <img src={path+"/media/portadas/pedidos-ads.webp"} width="1800" height="600" loading="lazy" alt="Un panadero prepara una caja de medialunas para una oficina"/>
        <div>
          <span className={a.tag}>Gestión de campañas</span>
          <h2>¿Qué hacemos con tu presupuesto?</h2>
          <p><LocalExample step={0}>Volvamos a Sol de Trigo. La panadería quiere pedidos de oficinas dentro de su zona de reparto. Así elegimos en qué búsquedas invertir.</LocalExample></p>
        </div>
      </div>
      <div className={a.decisions} id="gestion-pasos">
        <div>
          <div className={a.stepMark}><ServiceIcon name="filter" size={45}/></div>
          <h3>Filtramos búsquedas</h3>
          <p><LocalExample step={1}>Si vendés desayunos, excluimos “curso” para que tu presupuesto llegue a quienes quieren comprar.</LocalExample></p>
        </div>
        <div>
          <div className={a.stepMark}><ServiceIcon name="phone" size={45}/></div>
          <h3>Facilitamos el pedido</h3>
          <p><LocalExample step={2}>Mostramos el menú, los precios y las zonas de entrega para que la oficina pida por WhatsApp.</LocalExample></p>
        </div>
        <div>
          <div className={a.stepMark}><ServiceIcon name="chart" size={45}/></div>
          <h3>Medimos cada venta</h3>
          <p><LocalExample step={3}>Comparamos el costo de conseguir cada pedido con el margen que te deja para ajustar la inversión.</LocalExample></p>
        </div>
      </div>
    </section>
  </>
}

const topics=[
  {name:"Inversión",icon:"layers",questions:[0,2]},
  {name:"Consultas y ventas",icon:"chart",questions:[1,4]},
  {name:"Antes de empezar",icon:"search",questions:[3,5,6]}
] as const;
const links=[
  ["#propuesta-inicial","Ver qué incluye la propuesta"],
  ["#simulacion","Ver el recorrido de una consulta"],
  ["#prueba","Calcular con mis números"],
  ["#propuesta","Consultar por mi cuenta"],
  ["#inversion","Comparar consultas y ventas"],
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
          <h3><ServiceIcon name={topic.icon} size={32}/>{topic.name}</h3>
          {topic.questions.map(i=><details key={faq[i][0]} name="dudas">
            <summary>{faq[i][0]}<span aria-hidden="true"/></summary>
            <div>
              <dl className={a.answers}>{answers[i].map(([title,copy,icon])=>
                <div key={title}><dt><ServiceIcon name={icon} size={31}/>{title}</dt><dd>{copy}</dd></div>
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
        <img src={path+"/media/blog/pauta-640.webp"} loading="lazy" width="640" height="360" alt=""/>
        <span>Guía de inversión</span>
        <strong>Cuánto invertir en Google Ads para conseguir clientes</strong>
        <b>Leer la guía <svg width="19" height="19" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true"><path d="M3 17 16 4M4 4h12v12"/></svg></b>
      </a>
    </div>
  </section>
}

const stages=[
 ["Investigamos","Vemos qué busca la gente en tu zona y cuánto cuesta cada clic.",
  "search"],
 ["Configuramos","Definimos zonas, horarios, presupuesto y cómo contar las consultas.",
  "settings"],
 ["Publicamos","Probamos anuncios y páginas que faciliten hacer un pedido.",
  "megaphone"],
 ["Ajustamos","Excluimos búsquedas irrelevantes y priorizamos las que traen ventas.",
  "filter"],
 ["Medimos","Comparamos consultas y ventas para decidir qué cambiar el próximo mes.",
  "chart"]
] as const;

export function Monthly(){
 return <section id="gestion-mensual" className={c.monthly}>
  <span className={a.tag}>Gestión de campañas</span>
  <h2>¿Qué hacemos cada mes?</h2>
  <ol>{stages.map(([title,copy,drawing])=><li key={title}>
    <ServiceIcon name={drawing} size={84}/>
    <div><strong>{title}</strong>{copy}</div>
   </li>)}</ol>
 </section>
}
