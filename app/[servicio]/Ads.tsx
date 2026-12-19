import CoverDemo from "./CoverDemo";
import ServiceIcon from "../../components/ServiceIcon";
import a from "./ads.module.css";

const path=process.env.NEXT_PUBLIC_BASE_PATH??"";
export function AdsHero(){
  return <header className={a.hero}>
    <div className={a.layout}>
      <div>
        <h1><span className={a.tag}>Agencia de Google Ads</span>Que te encuentren <span>cuando te buscan.</span></h1>
        <p>Podés tener la mejor vidriera de la cuadra. Si nadie pasa por la puerta, ¿quién entra?</p>
        <p>Con Google Ads mostramos tu negocio a quienes buscan lo que vendés en tu zona. Después medimos qué consultas terminan en ventas.</p>
        <div className={a.actions}><a href="#propuesta-inicial">Planificar mi campaña</a><a href="#prueba">Estimar el costo</a></div>
      </div>
      <div className={a.window}>
        <img alt="Vidriera de una panadería al anochecer" src={path+"/media/seleccion/ads.webp"} width="554" height="460" fetchPriority="high"/>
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
  ["search","Búsquedas que te sirven","Elegimos servicios y zonas. Si instalás calderas, por ejemplo, evitamos gastar en búsquedas de cursos o repuestos."],
  ["flow","Del anuncio a WhatsApp","Llevamos a cada persona a la página del servicio que buscó, con una forma clara de pedir precio o reservar un turno."],
  ["chart","Seguimiento de ventas","Con tu equipo revisamos qué mensajes se convirtieron en presupuestos y ventas. Con esos datos ajustamos la inversión."]
] as const;

export function AdsOverview(){
  return <>
    <section className={a.service} id="gestion">
      <div className={a.inner}>
        <span className={a.tag}>Gestión de campañas</span>
        <h2>¿Qué hacemos con tu inversión?</h2>
        <div className={a.columns}>{services.map(([icon,title,copy])=><div key={icon}>
          <ServiceIcon name={icon} size={52}/><h3>{title}</h3><p>{copy}</p>
        </div>)}</div>
      </div>
    </section>
    <section id="campana" className={a.campaign}>
      <div className={a.layout}>
        <div>
          <span className={a.tag}>Simulación de campaña · Un mes</span>
          <h2>Del primer clic al trabajo contratado.</h2>
          <p>Alguien busca “service de calderas en Belgrano”. Ve tu anuncio, confirma que atendés en su barrio y te pide un turno por WhatsApp.</p>
          <p>Si invertís $90.000 y cerrás seis trabajos, cada uno te cuesta <strong>$15.000 de pauta</strong>. Para saber si te conviene, sumá los honorarios a la pauta del mes y compará ese total con el margen de los seis trabajos.</p>
          <a href="#prueba">Calcular con mis números</a>
        </div>
        <div className={a.sheet}>
          <div className={a.spend}>Inversión en anuncios <b>$90.000</b></div>
          <dl>
            <div><dt>Clics en el anuncio</dt><dd>120</dd></div>
            <div><dt>Consultas por WhatsApp</dt><dd>18</dd></div>
            <div><dt>Trabajos contratados</dt><dd>6</dd></div>
          </dl>
          <div className={a.total}>Pauta por trabajo <strong>$15.000</strong></div>
        </div>
      </div>
    </section>
  </>
}
