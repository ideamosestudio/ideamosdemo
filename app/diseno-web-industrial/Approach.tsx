import s from "./studio.module.css";

export default function Approach({example}:{example:string}) {
  const stages=[
    ["charla","Primera charla","Traé "+example+"."],
    ["propuesta","Propuesta","Recibís el alcance, los plazos y la inversión."],
    ["prueba","Diseño y prueba","Probás la web con tu equipo antes de publicarla."],
    ["lanzamiento","Lanzamiento","Publicamos y medimos las consultas."]
  ];
  return <section id="proceso" className={s.approach} aria-labelledby="pasos">
    <div>
      <h2 id="pasos">¿Qué pasa después de escribirnos<span>?</span></h2>
      <ol>{stages.map(([image,title,body],i)=><li key={title}>
        <img src={(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/media/industrial/"+image+".webp"} loading="lazy" decoding="async" width="360" height="360" alt=""/>
        <div><span aria-hidden="true">0{i+1}</span><strong>{title}</strong></div>
        {body}
      </li>)}</ol>
    </div>
  </section>;
}
