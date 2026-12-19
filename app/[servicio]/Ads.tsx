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
          <div className={a.stepMark}><svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="20" cy="20" r="15"/><path d="M31 30l12 12-4 4-12-13" fill="#ff812d"/><path d="M12 15h16l-6 7v5l-4 2v-7z" fill="#ff812d"/></svg></div>
          <h3>Filtramos búsquedas</h3>
          <p>Si vendés desayunos, excluimos “curso” para que tu presupuesto llegue a quienes quieren comprar.</p>
        </div>
        <div>
          <div className={a.stepMark}><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="5" y="3" width="24" height="42" rx="5"/><path d="M14 8h6m-6 32h6"/><path d="M22 13h18q5 0 5 5v10q0 5-5 5h-9l-7 5v-5h-2q-5 0-5-5V18q0-5 5-5z" fill="#ff812d"/><path d="m25 23 4 4 8-8"/></svg></div>
          <h3>Facilitamos el pedido</h3>
          <p>Mostramos el menú, los precios y las zonas de entrega para que la oficina pida por WhatsApp.</p>
        </div>
        <div>
          <div className={a.stepMark}><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M4 5v37h40M10 33h5v5h-5zm11-9h5v14h-5zm11-7h5v21h-5z" fill="#ff812d"/><path d="m10 24 10-10 6 3L39 4M30 4h9v9"/></svg></div>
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

export function Monthly(){
 return <section className={c.monthly}>
  <span className={a.tag}>Gestión de campañas</span>
  <h2>¿Qué hacemos cada mes?</h2>
  <ol>{[
   ["Investigamos","Revisamos qué se busca en tu zona, cuánto cuesta cada clic y qué pedidos te convienen."],
   ["Configuramos","Ajustamos el presupuesto, los horarios y la forma de registrar las consultas."],
   ["Lanzamos","Probamos anuncios y páginas para que sea fácil pasar de la búsqueda al pedido."],
   ["Optimizamos","Excluimos búsquedas que no sirven y dirigimos la inversión a las que generan ventas."],
   ["Rendimos cuentas","Cruzamos las consultas con tus ventas y acordamos qué cambiar el mes siguiente."]
  ].map(([title,copy],i)=><li key={title}><span>{i+1}</span><strong>{title}</strong>{copy}</li>)}</ol>
 </section>
}
