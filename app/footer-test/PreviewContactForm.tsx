"use client";

import { useState, type FormEvent } from "react";
import styles from "./footer-test.module.css";

export default function PreviewContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return <form className={styles.form} method="post" onSubmit={handleSubmit} onInput={() => setSubmitted(false)} aria-label="Formulario de contacto de prueba">
    <div className={styles.formRow}>
      <label>Nombre
        <input name="nombre" type="text" autoComplete="name" placeholder="Tu nombre" required minLength={2} maxLength={80} />
      </label>
      <label>Empresa
        <input name="empresa" type="text" autoComplete="organization" placeholder="Nombre de tu empresa" maxLength={120} />
      </label>
    </div>
    <div className={styles.formRow}>
      <label>Email
        <input name="email" type="email" autoComplete="email" placeholder="nombre@empresa.com" required maxLength={254} />
      </label>
      <label>Teléfono
        <input name="telefono" type="tel" inputMode="tel" autoComplete="tel" placeholder="+54" required minLength={8} maxLength={30} />
      </label>
    </div>
    <label>Mensaje
      <textarea name="mensaje" rows={4} placeholder="Contanos brevemente sobre tu proyecto" required minLength={20} maxLength={2000} />
    </label>
    <div className={styles.formActions}>
      <button className="site-cta contact-submit" type="submit">Enviar consulta</button>
      <p className={styles.previewNote} role="status" aria-live="polite">{submitted ? "Prueba completada. No se envió ninguna consulta." : "Formulario de prueba. No se envían consultas."}</p>
    </div>
  </form>;
}
