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
        <p>Google Ads te permite anunciar tu negocio cuando alguien busca lo que vendés. En Ideamos armamos la campaña y medimos qué consultas terminan en ventas.</p>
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
      <span className={a.tag}>Google Ads en tres pasos</span>
      <h2>¿Cómo llega un cliente desde Google?</h2>
      <div className={a.sequence}>
        <div>
          <div className={a.object} aria-hidden="true">
            <img alt="" loading="lazy" decoding="async" src={path+"/media/portadas/pasos-ads.webp"} width="1440" height="480"/>
          </div>
          <h3>Alguien busca</h3>
          <p>Al buscar “panadería cerca de mí”, alguien puede ver a Miga entre los resultados con la etiqueta “Patrocinado”.</p>
        </div>
        <div>
          <div className={a.object} aria-hidden="true">
            <img alt="" loading="lazy" decoding="async" src={path+"/media/portadas/pasos-ads.webp"} width="1440" height="480"/>
          </div>
          <h3>Google hace una subasta</h3>
          <p>Para ordenar los anuncios, Google evalúa cuánto ofrecés por clic, si el anuncio responde a la búsqueda y la calidad de tu página.</p>
        </div>
        <div>
          <div className={a.object} aria-hidden="true">
            <img alt="" loading="lazy" decoding="async" src={path+"/media/portadas/pasos-ads.webp"} width="1440" height="480"/>
          </div>
          <h3>Pagás por el clic</h3>
          <p>En este caso, Miga paga cuando alguien hace clic. Después medimos cuántas visitas se convierten en pedidos.</p>
        </div>
      </div>
      <details className={a.formats}>
        <summary>¿Qué otros anuncios existen y cómo se pagan?</summary>
        <AdFormats/>
      </details>
    </div>
  </section>
}

export function AdsOverview(){
  return <>
    <div className={c.benefits}>
      {([
       ["search","Más visibilidad","Aparecé cuando buscan lo que vendés."],
       ["flow","Más oportunidades","Recibí pedidos de gente de tu zona."],
       ["chart","Mayor control","Medí cuánto te cuesta cada venta."]
      ] as const).map(([icon,title,copy])=><div key={title}><ServiceIcon name={icon} size={40}/><div><strong>{title}</strong>{copy}</div></div>)}
    </div>
    <AdsBasics/>
    <Street/>
    <section className={a.service} id="gestion">
      <div className={a.bakery}>
        <img src={path+"/media/portadas/pedidos-ads.webp"} width="1800" height="600" loading="lazy" alt="Un panadero prepara una caja de medialunas para una oficina"/>
        <div>
          <span className={a.tag}>Gestión de campañas</span>
          <h2>¿Qué hacemos con tu presupuesto?</h2>
          <p>Imaginá que tu panadería de Palermo quiere vender desayunos para oficinas. Así decidimos en qué anuncios invertir.</p>
        </div>
      </div>
      <div className={a.decisions} id="gestion-pasos">
        <div>
          <div className={a.stepMark}><ServiceIcon name="filter" size={45}/></div>
          <h3>Filtramos búsquedas</h3>
          <p>Si vendés desayunos, excluimos “curso” para que tu presupuesto llegue a quienes quieren comprar.</p>
        </div>
        <div>
          <div className={a.stepMark}><ServiceIcon name="phone" size={45}/></div>
          <h3>Facilitamos el pedido</h3>
          <p>Mostramos el menú, los precios y las zonas de entrega para que la oficina pida por WhatsApp.</p>
        </div>
        <div>
          <div className={a.stepMark}><ServiceIcon name="chart" size={45}/></div>
          <h3>Medimos cada venta</h3>
          <p>Comparamos el costo de conseguir cada pedido con el margen que te deja para ajustar la inversión.</p>
        </div>
      </div>
    </section>
  </>
}

const topics=[
  {name:"Inversión",icon:"layers",questions:[0,2]},
  {name:"Consultas y ventas",icon:"chart",questions:[1,4]},
  {name:"Antes de empezar",icon:"search",questions:[3,5]}
] as const;
const links=[
  ["#propuesta-inicial","Ver qué incluye la propuesta"],
  ["#simulacion","Ver el recorrido de una consulta"],
  ["#prueba","Calcular con mis números"],
  ["#propuesta","Consultar por mi cuenta"],
  ["#inversion","Comparar consultas y ventas"],
  ["#gestion","Ver cómo trabajamos"]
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
          <p>Pedí los costos por separado, conservá el acceso de administrador a tu cuenta y acordá cómo van a comprobar qué consultas se convirtieron en ventas.</p>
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

const orange="url(#ideamos-copper)", ink="url(#ideamos-ink)";
const stages=[
 ["Investigamos","Vemos qué busca la gente en tu zona y cuánto cuesta cada clic.",
  <g key="search"><circle cx="37" cy="33" r="25" fill={orange}/><path d="M51 46 78 72l8-9-27-24Z" fill={ink}/><circle cx="42" cy="29" r="24"/><circle cx="42" cy="29" r="18" fill="#fff5e4"/><path d="m30 34 8-8 6 5 9-10m-7 0h7v7M62 50l5-5" fill="none"/><path d="m67 49 13 13" stroke={orange}/></g>],
 ["Configuramos","Definimos zonas, horarios, presupuesto y cómo contar las consultas.",
  <g key="settings"><rect x="17" y="12" width="66" height="53" rx="6" fill={ink}/><rect x="12" y="7" width="66" height="53" rx="6"/><path d="M21 20h48M21 33h48M21 46h48"/>{[33,56,42].map((x,i)=><circle key={x} cx={x} cy={20+13*i} r="6" fill={orange}/>)}</g>],
 ["Publicamos","Probamos anuncios y páginas que faciliten hacer un pedido.",
  <g key="ad"><path d="M23 43 31 66h13l-9-25Z" fill={ink}/><rect x="9" y="24" width="31" height="22" rx="7" fill={orange}/><path d="M32 24 68 9v52L32 46Z"/><ellipse cx="68" cy="35" rx="8" ry="26" fill={orange}/><path d="M65 28q10 7 0 14Z" fill={ink}/><path d="M81 34h10M79 21l8-6m-8 32 8 6M16 31v8m6-8v8"/></g>],
 ["Ajustamos","Excluimos búsquedas irrelevantes y priorizamos las que traen ventas.",
  <g key="optimize"><path d="M12 10h69L53 42v16l-14 9V42Z" fill={orange}/><path d="M12 10h69L70 23H23Z"/><path d="M27 30h31M39 42h14"/><circle cx="71" cy="51" r="17" fill={ink}/><path d="m63 51 6 6 10-12" stroke={orange} strokeWidth="4" fill="none"/></g>],
 ["Medimos","Comparamos consultas y ventas para decidir qué cambiar el próximo mes.",
  <g key="report"><path d="M19 11h61v55H19Z" fill={ink}/><path d="M13 6h61v55H13Z"/><path d="M23 51V39h8v12zm16 0V32h8v19zm16 0V24h8v27Z" fill={orange}/><path d="m22 30 14-10 7 3 17-10m-7 0h7v6" fill="none"/><path d="m67 55 16-19 6 5-16 19-9 4Z" fill={orange}/></g>]
] as const;

export function Monthly(){
 return <section id="gestion-mensual" className={c.monthly}>
  <span className={a.tag}>Gestión de campañas</span>
  <h2>¿Qué hacemos cada mes?</h2>
  <ol>{stages.map(([title,copy,drawing])=><li key={title}>
    <svg aria-hidden="true" viewBox="0 0 96 78" width="96" height="78" fill="url(#ideamos-ivory)" stroke="#211c18" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">{drawing}</svg>
    <div><strong>{title}</strong>{copy}</div>
   </li>)}</ol>
 </section>
}
