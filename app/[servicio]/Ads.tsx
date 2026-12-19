import {answers} from "../../lib/adsQuestions";
import CoverDemo from "./CoverDemo";
import ServiceIcon from "../../components/ServiceIcon";
import a from "./ads.module.css";

const path=process.env.NEXT_PUBLIC_BASE_PATH??"";
export function AdsHero(){
  return <header className={a.hero}>
    <img className={a.scene} alt="Vidriera de una panadería al anochecer" src={path+"/media/portadas/vidriera-ads.webp"} width="1942" height="809" fetchPriority="high"/>
    <div className={a.layout}>
      <div>
        <h1><span className={a.tag}>Agencia de Google Ads</span>Que te encuentren <span>cuando te buscan.</span></h1>
        <p>Podés tener la mejor vidriera de la cuadra. Si nadie pasa por la puerta, ¿quién entra?</p>
        <p>Google Ads te permite anunciar tu negocio cuando alguien busca lo que vendés. En Ideamos armamos la campaña y medimos qué consultas terminan en ventas.</p>
        <div className={a.actions}><a href="#propuesta-inicial">Planificar mi campaña</a><a href="#prueba">Calcular mi inversión</a></div>
      </div>
      <div className={a.window}>
        <div className={a.query} aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <span>panadería artesanal cerca de mí</span>
        </div>
        <CoverDemo art="ads"/>
      </div>
    </div>
  </header>
}

const services=[
  ["search","Descartamos búsquedas que no sirven","Si reparás calderas y aparecen clics por “curso de reparación”, agregamos “curso” como palabra negativa. Así evitamos pagar por esa búsqueda."],
  ["flow","Hacemos fácil pedir un turno","Quien busca una reparación en Belgrano llega a una página donde puede confirmar la zona, ver el servicio y escribirte por WhatsApp."],
  ["chart","Revisamos los clics caros","Si vendés cada 5 clics de $2.000, pagás $10.000 por cliente. Si vendés cada 20 clics de $800, pagás $16.000. Cuando el costo supera tu margen, bajamos la oferta o pausamos la palabra clave."]
] as const;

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
          <p>Alguien escribe “panadería cerca de mí” en Google. Tu panadería puede aparecer entre los resultados con la etiqueta “Patrocinado”.</p>
        </div>
        <div>
          <div className={a.object} aria-hidden="true">
            <img alt="" loading="lazy" decoding="async" src={path+"/media/portadas/pasos-ads.webp"} width="1440" height="480"/>
          </div>
          <h3>Google hace una subasta</h3>
          <p>Google decide qué anuncios mostrar y en qué orden. Evalúa tu oferta por el clic, la relación entre el anuncio y la búsqueda, y la calidad de tu web.</p>
        </div>
        <div>
          <div className={a.object} aria-hidden="true">
            <img alt="" loading="lazy" decoding="async" src={path+"/media/portadas/pasos-ads.webp"} width="1440" height="480"/>
          </div>
          <h3>Pagás por el clic</h3>
          <p>En este ejemplo, pagás cuando alguien hace clic y entra a tu web. Ver el anuncio es gratis. Después medimos cuántas visitas terminan en pedidos.</p>
        </div>
      </div>
      <details className={a.formats}>
        <summary>¿Qué otros anuncios existen y cómo se pagan?</summary>
        <div id="formatos" className={a.examples}>
          <span className={a.tag}>Una panadería, cuatro formas de anunciarse</span>
          <dl>{[
            ["Búsqueda","Aparecé en Google cuando alguien busca una panadería en tu barrio.","Por clic en el anuncio."],
            ["Shopping","Mostrá el producto y su precio para que puedan comparar antes de entrar a tu tienda.","Por clic en Shopping estándar."],
            ["Display","Mostrá una promoción mientras tu cliente navega por otros sitios o aplicaciones.","Por clic o por cada mil impresiones visibles."],
            ["Video en YouTube","Mostrá cómo hacés el pan con un video que aparece antes o durante otro contenido.","Por visualización, interacción o cada mil impresiones, según el formato."]
          ].map(([title,goal,payment],i)=><div key={title}>
            <dt>
              <span className={a.mock} aria-hidden="true">
                {i===0?<span className={a.result}>
                  <span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>panadería cerca de mí</span>
                  <small>Patrocinado</small>
                  <b>Pan artesanal en Palermo</b>
                  <span>Pedí hoy y retirá en el local.</span>
                </span>:<>
                  <img alt="" src={path+"/media/portadas/formatos-ads.webp"} width="1620" height="540" loading="lazy" decoding="async"/>
                  {i===1?<span className={a.product}>Pan de campo<b>$ 4.500</b>500 g</span>:i===2?<span className={a.banner}>Medialunas<br/>recién hechas<small>Reservá tu docena</small></span>:<span className={a.film}>Anuncio · 0:15</span>}
                </>}
              </span>
              {title}
            </dt>
            <dd>{goal}</dd>
            <dd><b>Cómo se paga</b>{payment}</dd>
          </div>)}</dl>
        </div>
      </details>
    </div>
  </section>
}

export function AdsOverview(){
  return <>
    <AdsBasics/>
    <section className={a.service} id="gestion">
      <div className={a.feature}>
        <div className={a.featureHeading}>
          <span className={a.tag}>Gestión de campañas</span>
          <h2>¿Qué hacemos con tu presupuesto?</h2>
        </div>
        <figure className={a.documentary}>
          <img src={path+"/media/portadas/oficio-ads.webp"} width="1122" height="1402" loading="lazy" alt="Técnico revisando una caldera"/>
          <figcaption><span>Ejemplo de búsqueda</span>“Service de calderas en Belgrano”</figcaption>
        </figure>
        <div className={a.steps}>{services.map(([icon,title,copy])=><div key={icon}>
          <ServiceIcon name={icon} size={39}/>
          <div><h3>{title}</h3><p>{copy}</p></div>
        </div>)}</div>
      </div>
    </section>
    <section id="campana" className={a.campaign}>
      <div className={a.layout}>
        <div>
          <span className={a.tag}>Simulación de campaña · Un mes</span>
          <h2>¿Cuánto cuesta conseguir un cliente?</h2>
          <p>Un técnico invierte $90.000 en anuncios. Recibe 24 mensajes, pero solo 12 son de su zona. De esos 12, seis personas contratan el servicio.</p>
          <p>Cada trabajo le costó <strong>$15.000 de pauta</strong>. Para saber si ganó plata, falta descontar los honorarios y el costo de hacer cada trabajo.</p>
          <a href="#prueba">Calcular con mis números</a>
        </div>
        <div className={a.sheet}>
          <svg className={a.dots} aria-hidden="true" viewBox="0 0 480 100">
            {Array.from({length:120},(_,i)=><circle key={i} cx={10+i%24*20} cy={10+Math.floor(i/24)*20} r="6.7" fill={i<6?"#201b19":"#fff9ee"}/>)}
          </svg>
          <p className={a.legend}>Cada punto es un clic. Los seis negros terminaron en una venta.</p>
          <div className={a.spend}>Inversión en anuncios <b>$90.000</b></div>
          <dl>
            <div><dt>Clics en el anuncio<small>$750 por clic</small></dt><dd>120</dd></div>
            <div><dt>Mensajes por WhatsApp<small>1 de cada 5 clics</small></dt><dd>24</dd></div>
            <div><dt>Consultas de su zona<small>La mitad de los mensajes</small></dt><dd>12</dd></div>
            <div><dt>Trabajos contratados<small>1 de cada 2 consultas de la zona</small></dt><dd>6</dd></div>
          </dl>
          <div className={a.total}>Pauta por trabajo <strong>$15.000</strong></div>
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
  ["#campana","Ver el recorrido de una consulta"],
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
          {topic.questions.map(i=><details key={faq[i][0]} name="dudas" open={i===0}>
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
