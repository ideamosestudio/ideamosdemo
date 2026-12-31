import type {ReactNode} from "react";
import a from "../app/[servicio]/ads.module.css";
import s from "../app/[servicio]/page.module.css";
import x from "../app/posicionamiento-web/overview.module.css";
import {ads,seo,base,media} from "../app/posicionamiento-web/paths";
import {Street,Search,Advisor,Trend,type AdvisorAppearance} from "../app/posicionamiento-web/Interactions";
import LandingSignals from "./LandingSignals";

export const services=[
 {href:seo,title:"Posicionamiento SEO",photo:"organico/taller",size:720,icon:"organico/mapa",cta:"Conocer el servicio de SEO",
 text:"Construí visibilidad a largo plazo.",
 benefits:["Sin pagar por cada clic orgánico","Mejoras en tu web y tus contenidos","Presencia en Google y Maps"]},
 {href:ads,title:"Google Ads",photo:"portadas/vidriera-ads",size:1080,icon:"edicion/ads-publicamos",cta:"Conocer el servicio de Google Ads",
 text:"Llegá a quienes te buscan hoy.",
 benefits:["Anuncios para búsquedas de tu zona","Control del presupuesto diario","Medición del costo por consulta y venta"]}
];
const rows=[
 ["Plazo habitual","Meses","Días","M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2"],
 ["Inversión","Mejoras en tu web y tus contenidos","Anuncios y gestión de la campaña","M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12a2 2 0 0 0 2 2h15V8M20 12h-4a2 2 0 0 0 0 4h4"],
 ["Costo por clic","Google no te cobra por clic","El precio varía según la búsqueda","M5 4l15 6-7 3-3 7zM13 13l7 7"],
 ["Si pausás","Tu web puede seguir apareciendo","Tus anuncios dejan de mostrarse","M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M10 9v6m4-6v6"],
 ["Objetivo","Ganar visibilidad a largo plazo","Llegar a quienes te buscan hoy","M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.01"]
];
const faq=[
 {
  question:"¿Qué diferencia hay entre SEO y Google Ads?", lead:"Con SEO buscás aparecer sin pagar por cada clic. Con Google Ads pagás por mostrar anuncios.",
  points:[
   {icon:"organico/brujula",title:"Posicionamiento SEO",copy:"Mejoramos tu web para que aparezca en los resultados orgánicos. Google no te cobra por cada clic."},
   {icon:"edicion/ads-publicamos",title:"Google Ads",copy:"Elegís cuánto invertir en anuncios. En las campañas de búsqueda con pago por clic, Google te cobra cuando alguien hace clic en tu anuncio."}
  ],
  href:"#comparar", label:"Ver la búsqueda"
 },
 {
  question:"¿Cuál me conviene si recién empiezo?", lead:"Si estás creando tu web, empezá con SEO. Si ya está lista y necesitás consultas pronto, probá con Ads.",
  points:[
   {icon:"edicion/ads-ajustamos",title:"Estás armando tu web",copy:"Organizá las páginas según lo que buscan tus clientes."},
   {icon:"edicion/ads-consulta",title:"Ya podés recibir pedidos",copy:"Elegí una oferta concreta, definí tu presupuesto y verificá que sea fácil contactarte."}
  ],
  href:"#orientacion", label:"Responder tres preguntas"
 },
 {
  question:"¿Cuál cuesta menos?", lead:"Depende de tu negocio. Para comparar, calculá cuánto te cuesta conseguir una venta en cada canal.",
  points:[
   {icon:"edicion/ads-coins",title:"Sumá los costos",copy:"Incluí los honorarios y lo que pagaste en anuncios. Usá el mismo período para ambos canales."},
   {icon:"edicion/ads-ventas",title:"Dividí por las ventas",copy:"Si invertiste $100.000 y lograste 10 ventas, conseguir cada venta te costó $10.000 en promedio."}
  ],
  href:"#tabla-seo", label:"Comparar la inversión"
 },
 {
  question:"¿Cuánto tardan en llegar los resultados?", lead:"Con Ads podés recibir visitas en días. Con SEO, los cambios suelen llevar meses.",
  points:[
   {icon:"organico/calendario",title:"Posicionamiento SEO",copy:"Google necesita tiempo para revisar los cambios. Las mejoras sostenidas suelen verse después de varios meses."},
   {icon:"edicion/ads-ajustamos",title:"Google Ads",copy:"Un anuncio aprobado puede traer visitas en pocos días si hay búsquedas y presupuesto disponible."}
  ],
  href:ads, label:"Cómo funciona Google Ads"
 },
 {
  question:"¿Puedo contratar los dos servicios juntos?", lead:"Sí. Podemos combinar SEO y Google Ads y medir las consultas de cada canal por separado.",
  points:[
   {icon:"edicion/ads-publicamos",title:"Con los anuncios",copy:"Promocionamos el servicio que más te interesa vender ahora, en las zonas que atendés."},
   {icon:"organico/contenido",title:"Con tu web",copy:"Mejoramos la página de ese servicio para que responda las dudas que aparecen en las búsquedas."}
  ],
  href:"#combinados", label:"Ver cómo se complementan"
 },
 {
  question:"¿Pagar anuncios mejora mi posición orgánica?", lead:"No. Pagar anuncios no mejora tu posición en los resultados orgánicos.",
  points:[
   {icon:"edicion/ads-investigamos",title:"Qué podés aprender",copy:"Los anuncios te ayudan a identificar qué palabras usan las personas que te consultan."},
   {icon:"organico/texto",title:"Cómo aprovecharlo",copy:"Usamos esas búsquedas para explicar mejor tus servicios y responder preguntas en tu web."}
  ],
  href:seo, label:"Conocer el trabajo de SEO"
 },
 {
  question:"¿Necesito tener una página web?", lead:"Para posicionar tu sitio, sí. En Google Maps también podés tener presencia sin una web.",
  points:[
   {icon:"organico/local",title:"Google Maps",copy:"Si tu negocio cumple los requisitos de Google, podés crear un Perfil de Empresa con ubicación, teléfono y horarios."},
   {icon:"edicion/ads-home",title:"Tu página web",copy:"Para SEO y anuncios de búsqueda, conviene que cada servicio tenga una página que explique la oferta y facilite el contacto."}
  ],
  href:"#google-maps", label:"Ver el ejemplo local"
 },
 {
  question:"¿Cómo sé si la inversión está funcionando?", lead:"Compará lo que te deja cada venta con lo que te costó conseguirla.",
  points:[
   {icon:"organico/mensaje",title:"De la consulta a la venta",copy:"Revisamos con vos qué consultas llegaron por SEO o por anuncios y cuáles terminaron en ventas cobradas."},
   {icon:"organico/medicion",title:"Lo que te queda",copy:"Si una venta te deja $30.000 antes de marketing y conseguirla cuesta $10.000, te quedan $20.000."}
  ],
  href:"#contacto-servicio", label:"Hablar de mi negocio"
 }
];
type SectionProps = {
 url:string;
 serviceComparison?:ReactNode;
 tableActions?:ReactNode;
 showShortcuts?:boolean;
 advisor?:AdvisorAppearance;
 simulation?:typeof x;
 trend?:typeof x;
 questions?:typeof x;
};

export default function Overview({cover,...sectionProps}:SectionProps & {cover?:{className:string;hero:ReactNode;closing?:ReactNode}}){
 const pageClass=[s.page,a.page,x.page].join(" ");
 const sections=<Sections {...sectionProps}/>;
 const related=<nav className="service-faq__related" aria-label="Servicios y recursos relacionados">
  <a href={seo}>Posicionamiento SEO</a><a href={ads}>Google Ads</a><a href={base+"/portfolio/"}>Portfolio</a><a href={base+"/marketing-digital/"}>Marketing digital</a><a href={base+"/testimonios/"}>Testimonios</a>
 </nav>;
 return <>
 <main id={cover ? undefined : "inicio"} data-mobile-layout="service" data-native-scroll={cover ? "always" : ""} data-landing="posicionamiento-web" data-service="posicionamiento" className={cover?.className ?? pageClass}>
  <LandingSignals/>
  {cover?.hero ?? <header className={a.hero+" "+x.hero}>
   <img className={a.scene} src={media+"posicionamiento/calle1774.webp"} srcSet={media+"posicionamiento/calle900.webp 900w, "+media+"posicionamiento/calle1774.webp 1774w"} sizes="100vw" fetchPriority="high" width="1774" height="887" alt="Panadería y bicicletería en una calle de Buenos Aires al anochecer"/>
   <div className={a.layout}>
    <div><h1><span className={a.tag}>Agencia de posicionamiento web</span>{" "}Tus clientes te buscan. <span>¿Aparece tu negocio?</span></h1>
     <p>Aparecé en Google con SEO o anuncios. Elegimos la estrategia ideal para tu negocio.</p>
     <div className={a.actions}><a className="site-cta" href="#contacto-servicio">Quiero que me asesoren</a><a className="site-cta site-cta-outline" href="#comparar">Comparar SEO y Google Ads</a></div>
    </div>
    <Street/>
   </div>
  </header>}
  {cover ? <section className={pageClass} data-service="posicionamiento" aria-label="SEO y Google Ads">{sections}</section> : sections}
  {!cover && related}
 </main>
 {cover?.closing}
 </>
}

function Sections({url,serviceComparison,tableActions,showShortcuts=true,advisor,simulation,trend,questions}:SectionProps){
 const contactCTA=<a className="site-cta" href="#contacto-servicio">Quiero estar primero en Google</a>;
 const schema={"@context":"https://schema.org","@type":"FAQPage","@id":url+"#preguntas",inLanguage:"es-AR",mainEntity:faq.map(({question:name,lead:text})=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))};
 return <>
  {showShortcuts && <nav className={x.shortcuts} aria-label="En esta página">
   <a href="#servicios">Servicios</a><a href="#orientacion"><span>Qué me conviene</span><span>Elegir</span></a><a href="#diferencias">Comparar</a><a href="#preguntas"><span>Preguntas</span><span>Dudas</span></a><a href="#contacto-servicio">Consultar</a>
  </nav>}
  {serviceComparison ?? <section className={x.paths} id="servicios"><div className={x.wrap}>
   <span className={a.tag}>SEO y Google Ads</span><h2>Dos formas de aparecer en Google</h2>
   <div className={x.cards}>{services.map(item=><a className={x.card} key={item.href} href={item.href}>
    <img loading="lazy" className={x.store} src={media+item.photo+"-"+item.size+".webp"} srcSet={media+item.photo+"-"+item.size+".webp "+item.size+"w, "+media+item.photo+(item.href===seo?".webp 1254w":"-1500.webp 1500w")} sizes="(max-width:760px) 90vw, 48vw" alt=""/>
    <div><img loading="lazy" className={x.icon} src={media+item.icon+".webp"} alt=""/>
     <h3>{item.title}</h3><p>{item.text}</p>
     <ul>{item.benefits.map(b=><li key={b}><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 10l5 5L17 5" fill="none" stroke="#ff944b" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4"/></svg>{b}</li>)}</ul>
     <b>{item.cta}</b>
    </div>
   </a>)}</div>
  </div></section>}
  <Advisor appearance={advisor}>
  <section id="comparar" className={simulation ? simulation.section+" white-section" : x.compare}><div className={x.wrap}>
   <div className={simulation?.split ?? x.split}>
    <div><span className={simulation?.label ?? a.tag}>Simulación de búsqueda</span>
     <h2>{simulation?<>¿Cómo aparecer <span>en Google?</span></>:"¿Cómo aparecer en Google?"}</h2>
     <p>El <strong>SEO</strong> ayuda a que te encuentren sin pagar por cada clic. Con <strong>Google Ads</strong> pagás por publicidad en el buscador (SEM).</p>
     <p id="google-maps"><strong>¿Y en Google Maps?</strong> Tu perfil, horarios y zona son parte del <a href={seo+"#gestion"}>SEO local</a>.</p>
     {simulation&&contactCTA}
    </div>
    <Search styles={simulation}/>
   </div>
   <div id="diferencias" className={simulation?.table ?? x.table}>
    <div className={simulation?.compareTitle ?? x.compareTitle}>
     <h2>¿SEO o Google Ads?</h2>
     {!tableActions&&<a className={x.link} href="#orientacion">Ayudame a elegir</a>}
    </div>
    <table id="tabla-seo" aria-label="Diferencias entre SEO y Google Ads">
     <thead><tr>
      <th scope="col">Qué comparar</th>
      <th scope="col"><div>SEO<small>Resultados orgánicos</small>{!simulation&&<img loading="lazy" alt="" src={media+"edicion/ads-investigamos.webp"}/>}</div></th>
      <th scope="col"><div>Google Ads<small>Anuncios pagos</small>{!simulation&&<img loading="lazy" alt="" src={media+"edicion/ads-publicamos.webp"}/>}</div></th>
     </tr></thead>
     <tbody>{rows.map(([label,left,right,path])=><tr key={label}>
      <th scope="row"><div><svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>{label}</div></th>
      <td>{left}</td><td>{right}</td>
     </tr>)}</tbody>
    </table>
    {tableActions}
   </div>
  </div></section>
  <section className={trend?.section ?? x.both} id="combinados"><div className={x.wrap+" "+x.split}>
   <div><span className={trend?undefined:a.tag}>Estrategia combinada</span><h2>¿Y si usamos los dos?</h2>
    <p>Si el anuncio de desayunos genera pedidos, podemos crear una página con el menú y las zonas de entrega.</p>
    <p>En Ideamos, SEO y desarrollo web trabajan juntos. Si algo dificulta los pedidos, podemos implementar las mejoras que acordemos con vos.</p>
    {trend&&contactCTA}
   </div>
   <Trend styles={trend}/>
  </div></section>
   <section className={questions ? questions.section+" white-section" : a.questions+" "+x.faq} id="preguntas">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <div className={questions?.layout ?? a.faqGrid}>
     <div className={questions?.intro ?? a.faqTitle+" "+x.faqHeading}><span className={questions?undefined:a.tag}>Preguntas frecuentes</span><h2>Antes de elegir</h2>
      <p>¿Tenés otra pregunta?</p><a className={questions?"site-cta":x.link+" site-cta site-cta-outline site-cta-outline-light"} href="#contacto-servicio">{questions?"Charlemos de tu proyecto":"Hablemos"}</a>
     </div>
     <a className={questions?.guide ?? a.guide+" "+x.guide} href={base+"/blog/seo/seo-o-google-ads-donde-invertir/"}>
      {!questions&&<img src={media+"blog/elegir-canal-640.webp"} width="640" height="366" loading="lazy" alt=""/>}
      <span>Guía práctica</span><strong>SEO o Google Ads, ¿dónde invertir primero?</strong><b>Leer la guía</b>
     </a>
     <div className={questions?.groups ?? a.groups}>
     <fieldset className={questions?.topics ?? x.topics} aria-label="Tema de las preguntas">
      <label><input type="radio" name="tema" defaultChecked/>Cómo elegir</label>
      <label><input type="radio" name="tema"/>Cómo empezar</label>
     </fieldset>
     <div className={questions?.list ?? a.topic}>{faq.map(({question,lead,points,href,label})=><details key={question} name="dudas">
      <summary>{question}<span aria-hidden="true"/></summary>
      <div className={questions?.answer ?? x.answer}>
       <p>{lead}</p>
       <dl>{points.map(({icon,title,copy})=><div key={title}>
        <dt>{!questions&&<img loading="lazy" src={media+icon+".webp"} width="42" height="42" alt=""/>}{title}</dt>
        <dd>{copy}</dd>
       </div>)}</dl>
       <a className={questions?.link ?? x.link} href={href}>{label}</a>
      </div>
     </details>)}</div></div>
    </div>
   </section>
  </Advisor>
 </>
}
