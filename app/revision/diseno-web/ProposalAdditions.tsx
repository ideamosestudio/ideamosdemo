import ServiceIcon from "../../../components/ServiceIcon";
import { WHATSAPP_URL } from "../../../lib/whatsapp";
import s from "./additions.module.css";

const scope = [
  ["Estructura y contenido", "Las páginas, las secciones y los materiales que necesita tu web. Definimos quién aporta textos, imágenes y traducciones."],
  ["Diseño y versión móvil", "La propuesta visual de tu marca y su adaptación a celulares, tablets y escritorio, con instancias de revisión acordadas."],
  ["Contacto y administración", "Formularios, WhatsApp e integraciones según tu operación. En una web autoadministrable acordamos qué textos, imágenes, novedades o proyectos podrás editar sin modificar el diseño."],
  ["Preparación y entrega", "Pruebas de navegación y contacto, títulos y estructura de contenido. Definimos los accesos, las pautas de uso y el soporte: publicar la web y mantenerla son etapas distintas."],
];
const scopeHighlights = ["Las páginas, las secciones y los materiales", "adaptación a celulares, tablets y escritorio", "qué textos, imágenes, novedades o proyectos podrás editar", "Pruebas de navegación y contacto"];
const steps = [
  ["Conocemos tu negocio", "Conversamos sobre tu empresa, tu público y lo que querés resolver. Revisamos tu web actual si ya tenés una.", "Objetivos claros"],
  ["Definimos el proyecto", "Acordamos alcance, materiales, presupuesto y etapas. Sabés qué vas a recibir antes de empezar.", "Alcance acordado"],
  ["Diseñamos tu web", "Diseñamos y desarrollamos la experiencia. Revisamos la propuesta con vos y ajustamos los detalles acordados.", "Diseño aprobado"],
  ["Publicamos y entregamos", "Probamos el sitio, coordinamos la publicación y entregamos los accesos y pautas de uso correspondientes.", "Sitio publicado"],
];

function ScopeIcon({ index }: { index: number }) {
  return <ServiceIcon name={(["catalog","phone","chat","brief"] as const)[index]} size={36}/>;
}

export default function ProposalAdditions() {
  return <>
    <section className={s.scope} aria-labelledby="proposal-scope" id="alcance-proyecto">
      <div className={s.inner}>
        <div className={s.scopeLayout}>
          <header className={s.intro}>
            <p className={s.eyebrow}>QUÉ INCLUYE EL PROYECTO</p>
            <h2 id="proposal-scope">Diseño web a medida.<br /><em>Un alcance claro.</em></h2>
            <p>Definimos qué necesita tu web, qué vas a recibir y cómo vamos a trabajar. Todo acordado antes de empezar.</p>
            <a className={s.link+" site-cta site-cta-outline site-cta-outline-light"} href={WHATSAPP_URL}>Definamos tu próxima web</a>
          </header>
          <div className={s.deliverables}>{scope.map(([title, copy], i) => <article key={title}>
            <span className={s.scopeIcon}><ScopeIcon index={i} /></span>
            <div><h3>{title}</h3><p>{copy.split(scopeHighlights[i])[0]}<strong>{scopeHighlights[i]}</strong>{copy.split(scopeHighlights[i])[1]}</p></div>
          </article>)}</div>
        </div>
        <details className={s.delivery}>
          <summary><span>Tu web, lista para seguir creciendo</span><svg className={s.deliveryToggle} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 12h14"/><path className={s.toggleVertical} d="M12 5v14"/></svg></summary>
          <p className={s.deliveryLead}>Definimos los accesos, la administración y el soporte antes de entregar.</p>
          <dl>
            <div><dt><ServiceIcon name="key" size={36}/><span>Accesos y titularidad</span></dt><dd>Acordamos <strong>qué cuentas y permisos recibe tu equipo</strong> y quién administra el dominio y el hosting. Revisamos los servicios existentes antes de hacer cambios.</dd></div>
            <div><dt><ServiceIcon name="settings" size={36}/><span>Administrá tu contenido</span></dt><dd>Si tu web es autoadministrable, definimos <strong>qué contenido vas a poder editar</strong> y qué orientación o documentación incluye la propuesta para hacerlo.</dd></div>
            <div><dt><ServiceIcon name="support" size={36}/><span>Acompañamiento y soporte</span></dt><dd>Dejamos por escrito <strong>el canal de contacto, la cobertura y las condiciones</strong> del soporte contratado. Nuevas funciones, actualizaciones y mantenimiento se acuerdan según cada proyecto.</dd></div>
          </dl>
          <div className={s.deliveryFoot}>
            <p className={s.deliveryNote}>El alcance final queda por escrito. Dominio, hosting, mantenimiento, producción de contenido y campañas de SEO o publicidad se detallan por separado cuando correspondan.</p>
            <a className={s.deliveryGuide} href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/blog/diseno-web-profesional/diseno-web-profesional/`}>Guía: qué incluye una web profesional</a>
          </div>
        </details>
      </div>
    </section>
    <section className={`${s.process} dark`} aria-labelledby="proposal-process" id="proceso-diseno-web">
      <div className={s.inner}>
        <header className={s.processHead}>
          <div><p className={s.eyebrow}>CÓMO TRABAJAMOS</p><h2 id="proposal-process">De la primera charla<br /><em>a tu próxima web.</em></h2></div>
          <p>Cuatro etapas para avanzar con claridad.<br />Sin necesitar que tengas todo resuelto desde el principio.</p>
        </header>
        <ol className={s.steps}>{steps.map(([title, copy, outcome]) => <li key={title}>
          <div className={s.stepTop} aria-hidden="true"><span /></div>
          <h3>{title}</h3><p>{copy}</p><span className={s.stepOutcome}>{outcome}</span>
        </li>)}</ol>
        <div className={s.start}><p><strong>¿Por dónde arrancamos?</strong> Contanos qué hace tu empresa y qué querés mejorar. Con eso podemos empezar.</p><a href={WHATSAPP_URL} className="cta-glow primary"><span>Quiero una asesoría sin cargo</span></a></div>
      </div>
    </section>
  </>;
}
