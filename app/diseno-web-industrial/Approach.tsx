import s from "./studio.module.css";

export default function Approach({example}:{example:string}) {
  const stages=[
    ["Primera charla", "Traé "+example+". Identificamos los datos que faltan para cotizar."],
    ["Propuesta", "Acordamos el alcance, el presupuesto, los plazos y los materiales."],
    ["Diseño y prueba", "Probás la web en tu celular y validamos el pedido que llega a ventas."],
    ["Lanzamiento", "Verificamos los contactos y definimos quién actualiza y mide el sitio."]
  ];
  return <section id="proceso" className={s.approach} aria-labelledby="pasos">
    <div>
      <div className={s.consult}>
        <div>
          <h2 id="pasos">¿Qué pasa después de escribirnos<span>?</span></h2>
          <p>Partimos de una consulta real y probamos el recorrido completo con tu equipo.</p>
        </div>
        <img src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/human-poster-square.webp"} width="1254" height="1254" loading="lazy" decoding="async" alt="Imagen ilustrativa de una asesoría por videollamada"/>
      </div>
      <ol>{stages.map(([title,body],i)=><li key={title}>
        <span aria-hidden="true">0{i+1}</span><strong>{title}</strong>{body}
      </li>)}</ol>
    </div>
  </section>;
}
