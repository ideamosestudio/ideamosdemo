"use client";

import {buttonContact,contactDestination} from "../../lib/measurement";
import {publicSite} from "./publicSite";
import Estimate, {reference} from "./Estimate";
import { useEffect, useRef, useState } from "react";
import { WHATSAPP_NUMBER } from "../../lib/whatsapp";
import { measure } from "./Journey";
import s from "./industrial.module.css";

const sizes = ["Hasta 20", "De 21 a 100", "Más de 100", "A definir"];
const priorities = ["Presencia en búsquedas con IA","Visibilidad en Google","Consultas listas para cotizar","Renovación del sitio"];
const modulesByProfile = ["Catálogo por procesos","Buscador de referencias","Galería de obras","Servicios por especialidad"];
const additions = ["Definamos qué datos pedir para cotizar.", "Vinculemos cada ficha con su documento vigente.", "Separemos el catálogo público del área privada.", "Acordemos qué datos sincronizar y con qué frecuencia.", "Validemos la terminología técnica en ambos idiomas."];
const structure = [
  "Empecemos con fichas individuales y acceso directo a consulta.",
  "Agrupemos las fichas por familia y sumemos filtros por aplicación.",
  "Planifiquemos una importación por lotes y probemos los filtros con una familia piloto.",
  "Revisemos una muestra de tu oferta para definir cuántas fichas necesitás.",
];
const features = ["Pedidos de cotización", "Descargas técnicas", "Acceso para distribuidores", "Integración con gestión", "Segundo idioma"];
const questions = ["¿A qué se dedica tu empresa?", "¿Qué querés lograr?", "¿Cuántos productos o servicios querés mostrar?", "¿Qué funciones necesitás?"];

function consult(kind: string, body: string) {
  buttonContact("planificador");window.open(contactDestination("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(body)),"_blank", "noopener,noreferrer");
  measure("contact_intent", {placement: kind});
}

type Props = {
  profiles: {name: string; ideas: string[]}[];
  goals: {need: string}[];
  company: string;
  selected: number | null;
};

export default function Planner({profiles, goals, company, selected}: Props) {
  const [plan,choose]=useState(1);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [extra, setExtra] = useState<string[]>([]);
  const [error, setError] = useState(false);
  const stage = useRef(0);
  const source = useRef("directo");
  useEffect(() => {
    const track = (e:MouseEvent) => {
      const link=e.target instanceof Element && e.target.closest("a");
      if(link && ["#diagnostico","#cotizador"].includes(link.hash))
        source.current=link.dataset.origin || "indice";
    };
    const exit=()=> {
      if(stage.current) measure("planner_exit",{step:stage.current,placement:source.current});
    };
    window.addEventListener("pagehide",exit);
    document.addEventListener("click",track);
    return ()=>{window.removeEventListener("pagehide",exit);document.removeEventListener("click",track)};
  },[]);
  function start(){
    if(!stage.current) measure("planner_start",{placement:source.current});
    stage.current=step+1;
  }
  const address = useRef<HTMLInputElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const options = [profiles.map(p => p.name), goals.map(g => g.need), sizes, features];
  const indices = [answers[0] ?? profiles.findIndex(p => p.name === company), answers[1] ?? selected ?? -1, answers[2] ?? -1];
  const [who, why, count] = indices;
  const featuresText = extra.join(", ") || "A definir con Ideamos";
  function move(next: number) {
    start();
    stage.current=next+1;
    setStep(next);
    measure("planner_step", {step: next + 1});
    requestAnimationFrame(() => {
      heading.current?.focus({preventScroll:true});
      heading.current?.scrollIntoView({block:"start"});
    });
  }
  return <section className={s.tools} id="cotizador" aria-label="Presupuesto y diagnóstico">
    <div className={s.wrap}>
      <div className={s.config}>
        <p className={s.label}>Cotizá tu web · {step === 4 ? "Resumen" : "Paso " + (step + 1) + " de 4"}</p>
        <h2 tabIndex={-1} ref={heading}>{questions[step] ?? "Tu propuesta preliminar"}</h2>
        {step < 4 ? <>
          {step === 3 && <p>Elegí todas las que quieras o seguí para definirlas con el equipo.</p>}
          <div className={s.picks}>
            {options[step].map((value,i) => <label key={value}>
              <input type={step === 3 ? "checkbox" : "radio"} name={"step-" + step}
                checked={step === 3 ? extra.includes(value) : indices[step] === i}
                onChange={event => {
                  start();
                  if (step === 3) setExtra(event.target.checked ? [...extra,value] : extra.filter(f => f !== value));
                  else { const next = [...answers]; next[step] = i; setAnswers(next); }
                }} />{value}
            </label>)}
          </div>
        </> : <>
          <Estimate plan={plan} choose={choose} features={extra}/>
          <div className={s.roadmap}>
            <span>{profiles[who].name} · {count===3 ? "Volumen por definir" : sizes[count]+" referencias"}</span>
            <ol>
              <li><h3>{priorities[why]}</h3><p>{profiles[who].ideas[why]}</p></li>
              <li><h3>{modulesByProfile[who]}</h3><p>{structure[count]}</p></li>
              <li><h3>Prueba antes de publicar</h3>
                {extra.length ? extra.map(item=><p key={item}><strong>{item}</strong> · {additions[features.indexOf(item)]}</p>) : <p>Probemos el recorrido desde el celular y confirmemos con ventas que el pedido llegue completo.</p>}
              </li>
            </ol>
          </div>
          <small>El equipo confirma el precio y los plazos después de revisar tu pedido por WhatsApp.</small>
        </>}
        <div className={s.controls}>
          {step > 0 && <button onClick={() => move(step - 1)}>Atrás</button>}
          {step < 4 ? <button className={s.button+" site-cta"} disabled={step < 3 && indices[step] < 0}
            onClick={() => {setAnswers(indices.map((v,i) => i <= step ? v : answers[i])); move(step + 1);}}>
            {step === 3 ? "Ver recomendación" : "Continuar"}</button>
            : <button className={s.button+" site-cta"} onClick={() => {stage.current=0; measure("planner_request",{placement:source.current,company:profiles[who].name,goal:why,scope:count}); consult("cotizador",[
              "Hola, Ideamos. Quisiera un presupuesto para mi web industrial.", profiles[who].name,
              goals[why].need, "Módulo sugerido: "+modulesByProfile[who], "Productos o servicios: " + sizes[count], "Funciones: " + featuresText,reference(plan),
              "¿Qué inversión y plazos estiman?",
            ].join("\n"))}}>Pedir presupuesto</button>}
          {step === 4 && <button onClick={() => {setAnswers([-1,-1,-1]); setExtra([]); choose(1); move(0); stage.current=0;}}>Reiniciar</button>}
        </div>
      </div>
      <div id="diagnostico" className={s.review}>
        <p className={s.label}>Diagnóstico gratuito</p>
        <h2>Mandanos tu web. <em>Te mostramos tres mejoras.</em></h2>
        <div className={s.team}>
          <img src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/industrial/equipo-ideamos.webp"} alt="" width="68" height="68" loading="lazy" decoding="async"/>
          <div><strong>Equipo de Ideamos</strong>
            <p>Revisamos cómo te encuentran, qué entiende tu cliente y qué le falta para pedir precio.</p>
          </div>
        </div>
        <form onSubmit={event => {
          event.preventDefault();
          const site = publicSite(address.current?.value ?? "");
          setError(!site);
          if (site) event.currentTarget.dispatchEvent(new Event("ideamos-contacto",{bubbles:true}));
          if (site) measure("diagnosis_request",{placement:source.current});
          if (site) consult("diagnostico","Hola, Ideamos. Quiero un diagnóstico gratuito de mi web industrial. ¿Qué tres cambios harían para generar más consultas?\n" + site);
        }}>
          <label htmlFor="industrial-url">Dirección pública de tu web</label>
          <input id="industrial-url" ref={address} required inputMode="url" autoComplete="url" placeholder="tuempresa.com.ar" maxLength={300}
            aria-invalid={error} aria-describedby="site-info" onChange={() => setError(false)} />
          <small id="site-info" role="status">{error ? "Ingresá un dominio público válido, sin usuario ni contraseña." : "Abrimos WhatsApp con el enlace. Enviá el mensaje para que nuestro equipo revise tu sitio."}</small>
          <button className={s.button+" site-cta"}>Quiero un diagnóstico gratuito</button>
        </form>
      </div>
    </div>
  </section>;
}
