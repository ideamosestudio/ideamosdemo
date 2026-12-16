import s from "./studio.module.css";

export default function Approach({example}:{example:string}) {
  const stages=[
    ["Primera charla", "Traé "+example+". Vemos qué necesita saber tu cliente antes de pedir precio."],
    ["Propuesta", "Definimos qué publicar primero, cuánto cuesta, los plazos y qué material necesitamos de tu equipo."],
    ["Diseño y prueba", "Probás el recorrido en tu celular. Tu equipo valida los datos técnicos y revisamos juntos cómo llega el pedido a ventas."],
    ["Lanzamiento", "Publicamos y comprobamos los contactos. Acordamos quién actualiza el sitio y qué consultas vamos a medir."]
  ];
  return <section id="proceso" className={s.approach} aria-labelledby="pasos">
    <div>
      <h2 id="pasos">¿Qué pasa después de escribirnos<span>?</span></h2>
      <ol>{stages.map(([title,body],i)=><li key={title}>
        <span aria-hidden="true">0{i+1}</span><strong>{title}</strong>{body}
      </li>)}</ol>
    </div>
  </section>;
}
