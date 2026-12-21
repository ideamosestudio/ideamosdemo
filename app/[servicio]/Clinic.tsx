"use client";
import MedicalIcon from "../../components/MedicalIcon";
import {useState} from "react";
import {WHATSAPP_NUMBER} from "../../lib/whatsapp";
import s from "./clinic.module.css";

const paths=[
  {name:"Consultorio",image:"consulta",title:"Que te encuentren y pidan turno.",detail:"Mostramos dónde atendés, qué coberturas aceptás y cómo reservar. Si ya usás una agenda online, enlazamos tus horarios desde tu perfil.",scope:"Cotizamos tu presentación profesional y el acceso a turnos. Si querés sincronizar horarios, primero revisamos tu agenda.",message:"mi consultorio. Quiero que los pacientes puedan consultar coberturas y pedir turno desde el celular."},
  {name:"Centro médico",image:"equipo-medico",title:"Cada paciente, con el profesional indicado.",detail:"Organizamos las especialidades para que cada persona pueda elegir profesional y cobertura. Recepción recibe el pedido con esos datos y el horario elegido.",scope:"La propuesta depende de la cantidad de perfiles y de si cada profesional usa su propia agenda.",message:"un centro médico. Necesitamos organizar profesionales, especialidades y turnos."},
  {name:"Clínica con varias sedes",image:"sedes",title:"Que cada pedido llegue a la sede correcta.",detail:"El paciente elige la sede y ve quién atiende ahí. Cada equipo recibe sus solicitudes sin tener que reenviar mensajes entre sucursales.",scope:"Revisamos cuántas sedes hay y cómo se conectan sus agendas. Podemos empezar por una sede y sumar las demás por etapas.",message:"una clínica con varias sedes. Queremos dirigir cada pedido de turno a la recepción correcta."}
];
export default function Clinic(){
  const [selected,set]=useState(0);
  const current=paths[selected];
  return <aside id="inversion" className={s.clinic}>
    <div>
      <div className={s.copy}>
        <small>Tu forma de atender</small>
        <h2>¿Cómo organizás los turnos?</h2>
        <div role="group" aria-label="Tipo de establecimiento">
          {paths.map(({name},i)=><button key={name} type="button" aria-pressed={selected===i} onClick={()=>set(i)}><MedicalIcon name={(["office","doctors","clinic"] as const)[i]}/><span>{name}</span>
            <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d={i===selected?"M5 12l5 5 9-10":"M6 12h12m-6-6v12"}/></svg>
          </button>)}
        </div>
      </div>
      <article>
        <div className={s.visual}>
          <img key={current.image} src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/servicios/"+current.image+".webp"} width="800" height="500" loading="lazy" alt=""/>
        </div>
        <div className={s.answer} aria-live="polite">
          <div key={selected}>
            <h3>{current.title}</h3><p>{current.detail}</p>
          </div>
          <details key={current.name}><summary><MedicalIcon name="quote" size={30}/>Inversión y plazos</summary><p>{current.scope} Te pasamos el precio y la fecha prevista antes de empezar.</p></details>
          <div className={s.links}>
            <a className="site-cta site-cta-outline site-cta-outline-light" href={"https://wa.me/"+WHATSAPP_NUMBER+"?text="+encodeURIComponent("Hola, Ideamos. Quiero cotizar una web para "+current.message)} target="_blank" rel="noopener noreferrer">Cotizar por WhatsApp</a>
            <a className="site-cta site-cta-outline site-cta-outline-light" href="#prueba">Ver la agenda</a>
          </div>
        </div>
      </article>
    </div>
  </aside>
}
