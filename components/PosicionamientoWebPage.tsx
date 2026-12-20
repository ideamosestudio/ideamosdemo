import a from "../app/[servicio]/ads.module.css";
import s from "../app/[servicio]/page.module.css";
import x from "../app/posicionamiento-web/overview.module.css";
import {ads,seo,base,media} from "../app/posicionamiento-web/paths";
import {Street,Search,Advisor,Trend} from "../app/posicionamiento-web/Interactions";
import LandingSignals from "./LandingSignals";

const services=[
 {href:seo,title:"Posicionamiento SEO",photo:"organico/taller",size:720,icon:"organico/mapa",cta:"Conocer el servicio de SEO",
 text:"Construí visibilidad a largo plazo.",
 benefits:["Sin pagar por cada clic orgánico","Mejoras en tu web y tus contenidos","Presencia en Google y Maps"]},
 {href:ads,title:"Google Ads",photo:"portadas/vidriera-ads",size:1080,icon:"edicion/ads-publicamos",cta:"Conocer el servicio de Google Ads",
 text:"Llegá a quienes te buscan hoy.",
 benefits:["Anuncios para búsquedas de tu zona","Control del presupuesto diario","Medición del costo por consulta y venta"]}
];
const rows=[
 ["Plazos típicos","Meses","Días"],
 ["Inversión","Mejoras en tu web","Anuncios y honorarios"],
 ["Por clic","Google no cobra","Costo variable"],
 ["Si frenás","Podés seguir visible","Se pausan los anuncios"],
 ["Objetivo","Crecer a largo plazo","Captar demanda hoy"]
];
const faq=[
 ["¿Qué diferencia hay entre SEO y Google Ads?","Con SEO mejoramos tu sitio para aparecer en los resultados orgánicos. Con Ads pagás por publicidad y elegís cuánto invertir. Una misma búsqueda puede mostrar ambos.","#comparar","Ver la búsqueda"],
 ["¿Cuál me conviene si recién empiezo?","Si ya tenés una oferta clara y necesitás consultas pronto, podés probar con Ads. Si todavía estás armando la web, conviene trabajar el SEO desde el inicio.","#orientacion","Responder tres preguntas"],
 ["¿Cuál cuesta menos?","Depende de la competencia, tu web y lo que ganás por venta. Sumá el costo del trabajo y la publicidad de cada canal y dividilo por las ventas que generó en el mismo período.","#tabla-seo","Comparar la inversión"],
 ["¿Cuánto tardan en llegar los resultados?","Un anuncio aprobado puede traer visitas en días si hay búsquedas y presupuesto. En SEO suele llevar meses ver cambios sostenidos. Una visita no garantiza una venta.",ads,"Cómo funciona Google Ads"],
 ["¿Puedo contratar los dos servicios juntos?","Sí. Podemos empezar con los anuncios más urgentes y acordar qué páginas mejorar primero. Medimos las consultas de cada canal por separado.","#combinados","Ver cómo se complementan"],
 ["¿Pagar anuncios mejora mi posición orgánica?","No. Google separa la publicidad de los resultados orgánicos. Lo que aprendemos de las campañas puede ayudarnos a escribir páginas más útiles.",seo,"Conocer el trabajo de SEO"],
 ["¿Necesito tener una página web?","Para posicionar tu sitio, sí. Un negocio local que cumple los requisitos de Google puede aparecer en Maps con su Perfil de Empresa. Para anuncios de búsqueda conviene tener una página donde la persona pueda consultar.","#google-maps","Ver el ejemplo local"],
 ["¿Cómo sé si la inversión está funcionando?","Identificamos qué búsquedas generan consultas y revisamos con vos cuáles terminaron en ventas. Comparamos lo que te dejó cada venta con lo que costó conseguirla.","#contacto-servicio","Hablar de mi negocio"]
];
export default function Overview({url}:{url:string}){
 const schema={"@context":"https://schema.org","@type":"FAQPage","@id":url+"#preguntas",inLanguage:"es-AR",mainEntity:faq.map(([name,text])=>({"@type":"Question",name,acceptedAnswer:{"@type":"Answer",text}}))};
 return <main id="inicio" data-native-scroll="" data-landing="posicionamiento-web" data-service="posicionamiento" className={[s.page,a.page,x.page].join(" ")}>
  <LandingSignals/>
  <header className={a.hero+" "+x.hero}>
   <img className={a.scene} src={media+"posicionamiento/calle1774.webp"} srcSet={media+"posicionamiento/calle900.webp 900w, "+media+"posicionamiento/calle1774.webp 1774w"} sizes="100vw" fetchPriority="high" width="1774" height="887" alt="Panadería y bicicletería en una calle de Buenos Aires al anochecer"/>
   <div className={a.layout}>
    <div><h1><span className={a.tag}>Agencia de posicionamiento web</span>{" "}Tus clientes están buscando. <span>¿Aparece tu negocio?</span></h1>
     <p>Te ayudamos a aparecer en Google con SEO, con anuncios o combinando los dos.</p>
     <div className={a.actions}><a href="#contacto-servicio">Quiero que me asesoren</a><a href="#comparar">Comparar SEO y Google Ads</a></div>
    </div>
    <Street/>
   </div>
  </header>
  <nav className={x.shortcuts} aria-label="En esta página">
   <a href="#servicios">Servicios</a><a href="#orientacion"><span>Qué me conviene</span><span>Elegir</span></a><a href="#diferencias">Comparar</a><a href="#preguntas"><span>Preguntas</span><span>Dudas</span></a><a href="#contacto-servicio">Consultar</a>
  </nav>
  <section className={x.paths} id="servicios"><div className={x.wrap}>
   <span className={a.tag}>SEO y Google Ads</span><h2>Dos formas de aparecer en Google</h2>
   <div className={x.cards}>{services.map(item=><a className={x.card} key={item.href} href={item.href}>
    <img loading="lazy" className={x.store} src={media+item.photo+"-"+item.size+".webp"} srcSet={media+item.photo+"-"+item.size+".webp "+item.size+"w, "+media+item.photo+(item.href===seo?".webp 1254w":"-1500.webp 1500w")} sizes="(max-width:760px) 90vw, 48vw" alt=""/>
    <div><img loading="lazy" className={x.icon} src={media+item.icon+".webp"} alt=""/>
     <h3>{item.title}</h3><p>{item.text}</p>
     <ul>{item.benefits.map(b=><li key={b}><svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M3 10l5 5L17 5" fill="none" stroke="#ff944b" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4"/></svg>{b}</li>)}</ul>
     <b>{item.cta}</b>
    </div>
   </a>)}</div>
  </div></section>
  <Advisor>
  <section id="comparar" className={x.compare}><div className={x.wrap}>
   <div className={x.split}>
    <div><span className={a.tag}>Simulación de búsqueda</span><h2>¿Cómo aparecer en Google?</h2>
     <p>El <strong>SEO</strong> ayuda a que te encuentren sin pagar por cada clic. Con <strong>Google Ads</strong> pagás por publicidad en el buscador (SEM).</p>
     <p id="google-maps"><strong>¿Y en Google Maps?</strong> Tu perfil, horarios y zona son parte del <a href={seo+"#gestion"}>SEO local</a>.</p>
    </div>
    <Search/>
   </div>
   <div id="diferencias" className={x.table}>
    <h2>¿SEO o Google Ads?</h2>
    <table id="tabla-seo" aria-label="Diferencias entre SEO y Google Ads"><thead><tr><th scope="col">Criterio</th><th scope="col"><img loading="lazy" alt="" src={media+"organico/auditoria.webp"}/>SEO</th><th scope="col"><img loading="lazy" alt="" src={media+"edicion/ads-coins.webp"}/>Google Ads</th></tr></thead>
     <tbody>{rows.map(([label,left,right],i)=><tr key={label}><th scope="row">{label}</th>
      {[left,right].map((text,j)=><td key={text}>{text}{(i===0||i===3)&&<span className={x.indicator} aria-hidden="true" data-long={i===0?j===1:j===0}/>}</td>)}
     </tr>)}</tbody>
    </table>
   </div>
  </div></section>
  <section className={x.both} id="combinados"><div className={x.wrap+" "+x.split}>
   <div><span className={a.tag}>Estrategia combinada</span><h2>¿Y si usamos los dos?</h2>
    <p>Si el anuncio de desayunos genera pedidos, podemos crear una página con el menú y las zonas de entrega.</p>
    <p>En Ideamos, SEO y desarrollo web trabajan juntos. Si algo dificulta los pedidos, podemos implementar las mejoras que acordemos con vos.</p>
   </div>
   <Trend/>
  </div></section>
   <section className={a.questions+" "+x.faq} id="preguntas">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,"\\u003c")}}/>
    <div className={a.faqGrid}>
     <div className={a.faqTitle+" "+x.faqHeading}><span className={a.tag}>Preguntas frecuentes</span><h2>Antes de elegir</h2>
      <p>¿Tenés otra pregunta?</p><a className={x.link} href="#contacto-servicio">Hablemos</a>
     </div>
     <a className={a.guide+" "+x.guide} href={base+"/blog/seo/seo-o-google-ads-donde-invertir/"}>
      <img src={media+"blog/elegir-canal-640.webp"} width="640" height="366" loading="lazy" alt=""/>
      <span>Guía práctica</span><strong>SEO o Google Ads, ¿dónde invertir primero?</strong><b>Leer la guía</b>
     </a>
     <div className={a.groups}>
     <fieldset className={x.topics} aria-label="Tema de las preguntas">
      <label><input type="radio" name="tema" defaultChecked/>Cómo elegir</label>
      <label><input type="radio" name="tema"/>Cómo empezar</label>
     </fieldset>
     <div className={a.topic}>{faq.map(([q,text,href,label],i)=><details key={q} name="dudas">
      <summary>{q}<span aria-hidden="true"/></summary><div className={x.answer}><strong>{["Cómo aparecés","Primeros pasos","Costo por venta","Plazos","Trabajo en conjunto","Anuncios y resultados orgánicos","Presencia local","Resultados"][i]}</strong><p>{text}</p><a className={x.link} href={href}>{label}</a></div>
     </details>)}</div></div>
    </div>
   </section>
  </Advisor>
  <nav className="service-faq__related" aria-label="Servicios y recursos relacionados">
   <a href={seo}>Posicionamiento SEO</a><a href={ads}>Google Ads</a><a href={base+"/portfolio/"}>Portfolio</a><a href={base+"/marketing-digital/"}>Marketing digital</a><a href={base+"/testimonios/"}>Testimonios</a>
  </nav>
 </main>
}
