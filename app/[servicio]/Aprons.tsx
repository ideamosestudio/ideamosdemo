"use client";
import { useState } from "react";
import s from "./pyme.module.css";
const stages = [
  [
    "Primer pedido",
    "¿Quién hace 30 delantales bordados para un café en Rosario?",
    "Producto",
    "Delantales con logo bordado",
    "Pedido mínimo",
    "20 unidades",
    "Entrega",
    "Rosario y alrededores",
    "Para cotizar",
    "Logo y fecha de entrega",
  ],
  [
    "Más locales",
    "Abrimos dos sucursales. ¿Pueden repartir 90 delantales en tres direcciones?",
    "Producto",
    "Delantales con el mismo bordado",
    "Cantidad",
    "30 por local",
    "Entrega",
    "Tres domicilios en Rosario",
    "Para cotizar",
    "Direcciones y franjas horarias",
  ],
  [
    "Reposición",
    "Se sumaron 20 personas. ¿Puedo repetir el último pedido?",
    "Referencia",
    "Número del pedido anterior",
    "Cantidad",
    "20 unidades",
    "Bordado",
    "Confirmar si se conserva el logo",
    "Para cotizar",
    "Talles y lugar de entrega",
  ],
];
export default function Aprons() {
  const [i, pick] = useState(0);
  const [, question, ...fields] = stages[i];
  return (
    <div className={s.chat}>
      <small>Ejemplo · Un taller que crece con su cliente</small>
      <div className={s.stages}>
        {stages.map(([name], n) => (
          <button key={name} aria-pressed={i === n} onClick={() => pick(n)}>
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <h3>{question}</h3>
        <span>Lo que debería aclarar la ficha</span>
        <dl>
          {[0, 2, 4, 6].map((k) => (
            <div key={k}>
              <dt>{fields[k]}</dt>
              <dd>{fields[k + 1]}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
