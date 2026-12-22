"use client";

import {signal} from "../lib/measurement";
import { getRecaptchaToken, loadRecaptcha } from "../lib/recaptcha";

import { FormEvent, useEffect, useRef, useState } from "react";

const FORM_ENDPOINT = "https://mailer.ideamos.com.ar/send.php";
const MIN_COMPLETION_TIME_MS = 2_500;
const SUBMISSION_COOLDOWN_MS = 60_000;
const DUPLICATE_WINDOW_MS = 10 * 60_000;
const SUBMISSION_STORAGE_KEY = "ideamos.contact.recent-submission";

type FormStatus = "idle" | "sending" | "success" | "error";
type RecentSubmission = { fingerprint: string; submittedAt: number };

function fingerprint(value: string) {
  let hash = 2166136261;
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function getRecentSubmission(): RecentSubmission | null {
  try {
    const stored = window.localStorage.getItem(SUBMISSION_STORAGE_KEY);
    if (!stored) return null;
    const parsed = JSON.parse(stored) as Partial<RecentSubmission>;
    if (typeof parsed.fingerprint !== "string" || typeof parsed.submittedAt !== "number") return null;
    return { fingerprint: parsed.fingerprint, submittedAt: parsed.submittedAt };
  } catch {
    return null;
  }
}

function saveRecentSubmission(submission: RecentSubmission) {
  try {
    window.localStorage.setItem(SUBMISSION_STORAGE_KEY, JSON.stringify(submission));
  } catch {
    // Private browsing or strict storage settings must not block the form.
  }
}

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export default function ContactLeadForm({service,context}:{service?:string;context?:string}={}) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [feedback, setFeedback] = useState("");
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const now = Date.now();
    const formData = new FormData(form);
    const honeypot = String(formData.get("_gotcha") ?? "").trim();

    // Silently accept bot-filled honeypots without contacting the mail server.
    if (honeypot) {
      form.reset();
      startedAt.current = now;
      if(service) form.dispatchEvent(new Event("lead-finished",{bubbles:true}));
      setStatus("success");
      setFeedback("Recibimos tu mensaje y te responderemos a la brevedad.");
      return;
    }

    const elapsed = now - startedAt.current;
    if (elapsed < MIN_COMPLETION_TIME_MS) {
      setStatus("error");
      setFeedback("Esperá unos segundos y volvé a enviar la consulta.");
      return;
    }

    if(context)formData.set("mensaje",context+"\n\n"+String(formData.get("mensaje")??""));
    const payload = ["nombre", "empresa", "email", "telefono", "mensaje"]
      .map((field) => String(formData.get(field) ?? "").trim().toLowerCase())
      .join("\u001f");
    const payloadFingerprint = fingerprint(payload);
    const recentSubmission = getRecentSubmission();

    if (recentSubmission && now - recentSubmission.submittedAt < DUPLICATE_WINDOW_MS && recentSubmission.fingerprint === payloadFingerprint) {
      if(service) form.dispatchEvent(new Event("lead-finished",{bubbles:true}));
      setStatus("success");
      setFeedback("Esta consulta ya fue enviada. Te responderemos a la brevedad.");
      return;
    }

    if (recentSubmission && now - recentSubmission.submittedAt < SUBMISSION_COOLDOWN_MS) {
      const seconds = Math.ceil((SUBMISSION_COOLDOWN_MS - (now - recentSubmission.submittedAt)) / 1_000);
      setStatus("error");
      setFeedback(`Esperá ${seconds} segundos antes de enviar otra consulta.`);
      return;
    }

    formData.set("_form_started_at", String(startedAt.current));
    formData.set("_form_elapsed_ms", String(elapsed));
    formData.set("_page_url", window.location.origin + window.location.pathname);
    setStatus("sending");
    setFeedback("");
    const controller = new AbortController();
    let timeout: number | undefined;

    try {
      formData.set("g-recaptcha-response", await getRecaptchaToken());
      timeout = window.setTimeout(() => controller.abort(), 15_000);
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      if (!response.ok || !response.headers.get("content-type")?.includes("application/json")) {
        throw new Error("Form submission failed");
      }
      const result: unknown = await response.json();
      if (!result || typeof result !== "object" || !("ok" in result) || result.ok !== true) {
        throw new Error("Form submission not confirmed");
      }
      saveRecentSubmission({ fingerprint: payloadFingerprint, submittedAt: Date.now() });
      form.reset();
      startedAt.current = Date.now();
      if(service==="seo"){
        const plan=form.closest<HTMLElement>("[data-seo-choice]")?.dataset.seoChoice;
        if(plan) signal("seo_contacto",{canal:"email",modalidad:plan,ubicacion:"propuesta"});
      }
      if(service) form.dispatchEvent(new Event("lead-finished",{bubbles:true}));
      setStatus("success");
      setFeedback("Recibimos tu mensaje y te responderemos a la brevedad.");
      if(navigator.doNotTrack!=="1")window.dataLayer?.push({
        event: "generate_lead",
        event_category: "engagement",
        event_label: "contact_form",
        ...(service?{servicio:service,ubicacion:"propuesta"}:{}),
      });
    } catch {
      setStatus("error");
      setFeedback("No pudimos enviar la consulta. Intentá nuevamente o escribinos por WhatsApp.");
    } finally {
      window.clearTimeout(timeout);
    }
  }

  return <form
    action={FORM_ENDPOINT}
    method="POST"
    onSubmit={handleSubmit}
    onFocus={() => { void loadRecaptcha().catch(() => {}); }}
    aria-busy={status === "sending"}
  >
    <input type="hidden" name="origen" value="Sitio web Ideamos" />
    <label className="contact-honeypot" aria-hidden="true">
      No completar
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" />
    </label>
    <div>
      <label>Nombre<input required minLength={2} maxLength={80} type="text" name="nombre" placeholder="Tu nombre" autoComplete="name"/></label>
      {service ? <input type="hidden" name="empresa" value=""/> : <label>Empresa<input maxLength={120} type="text" name="empresa" placeholder="Nombre de tu empresa" autoComplete="organization"/></label>}
    </div>
    <div>
      <label>Email<input required maxLength={254} type="email" name="email" placeholder="nombre@empresa.com" autoComplete="email"/></label>
      <label>Teléfono<input required minLength={8} maxLength={30} pattern="[0-9+ \(\)\-]{8,30}" type="tel" name="telefono" placeholder="+54" autoComplete="tel" inputMode="tel"/></label>
    </div>
    <label>{service&&context?"¿Algo más que quieras sumar? (opcional)":"Mensaje"}<textarea required={!service||!context} minLength={service&&context?0:20} maxLength={context?Math.min(1600,1998-context.length):2000} name="mensaje" rows={4} placeholder={service&&context?"Ya incluimos las opciones que elegiste":"Contanos brevemente sobre tu proyecto"}/></label>
    <button className="contact-submit" type="submit" disabled={status === "sending"}>
      {status === "sending" ? "Enviando..." : "Enviar consulta"}
    </button>
    <p className="contact-recaptcha-notice">Este sitio está protegido por reCAPTCHA. Se aplican la <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Política de Privacidad</a> y los <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer">Términos del Servicio</a> de Google.</p>
    <section className={`contact-form-status is-${status}`} role="status" aria-live="polite" aria-atomic="true">
      {status === "success" ? <div className="contact-confirmation-success">
        <span className="contact-confirmation-icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" focusable="false">
            <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div className="contact-confirmation-copy">
          <h3 className="contact-confirmation-title">¡Gracias por tu consulta!</h3>
          <p className="contact-confirmation-message">{feedback}</p>
        </div>
      </div> : feedback}
    </section>
  </form>;
}
