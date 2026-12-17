"use client";
import { useState } from "react";
import s from "./showcase.module.css";
import ArrowIcon from "../../components/ArrowIcon";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const photos = ["casa", "consulta"];
function Store() {
  const [black, set] = useState(false),
    [step, go] = useState(0),
    [ship, delivery] = useState(false);
  const item = "Bolso · " + (black ? "Grafito" : "Mandarina");
  return (
    <>
      <div className={s.product} style={{ color: black ? "#34343a" : "#ff681d" }}>
        <svg viewBox="0 0 220 205" width="170" aria-hidden="true">
          <path d="M80 90V50a30 36 0 0160 0v40" fill="none" stroke="currentColor" strokeWidth="11" />
          <path fill="currentColor" d="M36 65L174 54L198 178L171 194L28 183Z" />
          <path fill="#0004" d="M174 54L198 178L171 194Z" />
          <path stroke="#fff5" strokeDasharray="3 2" fill="none" d="M37 73L174 62M34 176L167 187" />
          <text fill="white" x="51" y="143" fontSize="49" fontWeight="bold" letterSpacing="-4">
            Lona.
          </text>
        </svg>
      </div>
      <strong>{item}</strong>
      {!step ? (
        <div className={s.buttons}>
          {["Mandarina", "Grafito"].map((t, i) => (
            <button key={t} aria-pressed={black === !!i} onClick={() => set(!!i)}>
              {t}
            </button>
          ))}
        </div>
      ) : step === 1 ? (
        <div className={s.buttons}>
          {["Retiro", "Envío + $5.000"].map((t, i) => (
            <button key={t} aria-pressed={ship === !!i} onClick={() => delivery(!!i)}>
              {t}
            </button>
          ))}
        </div>
      ) : (
        <span>Pedido de muestra · {ship ? "A domicilio" : "Retiro en tienda"} · Sin cobro</span>
      )}
      <button
        onClick={() => {
          go((step + 1) % 3);
          if (step === 2) delivery(false);
        }}
      >
        {["Agregar al carrito", "Finalizar demo", "Volver a probar"][step]} · {ship ? "$90.000" : "$85.000"}
      </button>
    </>
  );
}
const flow = {
  ads: [
    [
      "Búsqueda",
      "Servicio técnico de calderas en Belgrano",
      "Un vecino necesita una reparación a domicilio.",
      "Ver anuncio",
    ],
    [
      "Patrocinado · Ejemplo",
      "Reparación de calderas en Belgrano",
      "Servicio técnico a domicilio. Consultá disponibilidad en tu barrio.",
      "Abrir anuncio",
    ],
    [
      "Página de destino",
      "¿Qué equipo necesitás reparar?",
      "Caldera mural · Belgrano · Pierde presión",
      "Preparar consulta",
    ],
    [
      "Consulta preparada",
      "¿Tienen turno esta semana?",
      "Mi caldera mural pierde presión. Estoy en Belgrano. ¿Cuánto cuesta la visita?",
      "Repetir recorrido",
    ],
  ],
  ia: [
    [
      "Mensaje recibido",
      "«Mandame 12 cajas a Rosario, como la última vez. Para el lunes.»",
      "Un pedido con información incompleta.",
      "Ordenar el mensaje",
    ],
    [
      "Extracción simulada",
      "12 cajas · Rosario",
      "Fecha por confirmar. Faltan el producto y la dirección exacta.",
      "Revisar borrador",
    ],
    [
      "Revisión humana",
      "«¿Qué producto va en las cajas y a qué dirección las enviamos? ¿Para qué fecha?»",
      "Pendiente de tu aprobación. No se envió ningún mensaje.",
      "Volver al original",
    ],
  ],
  seo: [
    [
      "Búsqueda · bombas para riego",
      "Inicio | Empresa",
      "Bienvenidos a nuestra empresa. Conocé nuestra trayectoria y servicios.",
      "Mejorar el texto",
    ],
    [
      "Misma búsqueda · Texto sugerido",
      "Bombas para riego por goteo",
      "Compará caudal, presión y superficie de riego. Pedí una selección para tu campo.",
      "Ver oportunidad",
    ],
    [
      "Contenido a desarrollar",
      "¿Qué bomba necesito para 5 hectáreas?",
      "Sumá una guía de caudal por sector y enlazala a las fichas con curvas de rendimiento.",
      "Comparar de nuevo",
    ],
  ],
};
function Stock() {
  const [qty, setQty] = useState(0);
  const stock = 160 - qty * 40;
  return (
    <>
      <div className={s.slide} key={qty}>
        <small>Depósito central · Lote 024</small>
        <strong>{stock} unidades disponibles</strong>
        <div className={s.stock}>
          {Array.from({ length: 16 }, (_, i) => (
            <i key={i} data-on={i < stock / 10} />
          ))}
        </div>
        <span>Reservadas por ventas · {qty * 40}</span>
        <span>
          {stock === 0
            ? "Sin stock disponible"
            : stock <= 80
              ? "Alerta de reposición activa"
              : "Stock por encima del mínimo"}
        </span>
      </div>
      <button onClick={() => setQty((qty + 1) % 5)}>
        {qty === 4 ? "Liberar reservas" : "Reservar 40 unidades"} <ArrowIcon />
      </button>
    </>
  );
}
function Walk({ kind }: { kind: keyof typeof flow }) {
  const [i, set] = useState(0);
  const rows = flow[kind],
    [stage, title, copy, action] = rows[i];
  return (
    <>
      <div className={s.track}>
        {rows.map(([label], j) => (
          <i key={label} data-on={j <= i} />
        ))}
      </div>
      <div key={i} className={s.slide}>
        <small>{stage}</small>
        <strong>{title}</strong>
        <span>{copy}</span>
      </div>
      <button onClick={() => set((i + 1) % rows.length)}>
        {action}
        <ArrowIcon />
      </button>
    </>
  );
}
export default function Showcase({ art }: { art: string }) {
  const photo = art === "salud" ? 1 : art === "inmobiliarias" ? 0 : -1;
  const [open, toggle] = useState(false);
  if (photo >= 0)
    return (
      <div className={s.photo} data-photo={photo}>
        <img src={base + "/media/servicios/" + photos[photo] + ".webp"} alt="" fetchPriority="high" />
        {photo === 0 ? (
          <div>
            <small>Ficha de ejemplo</small>
            <strong>Casa con jardín</strong>
            {open ? (
              <div className={s.map}>
                <b>● Palermo</b>
                <small>Mapa ilustrativo · CABA</small>
              </div>
            ) : (
              <span>4 ambientes · 186 m² · Palermo</span>
            )}
            <button aria-expanded={open} onClick={() => toggle(!open)}>
              {open ? "Volver a la ficha" : "Ver ubicación aproximada"}
            </button>
          </div>
        ) : (
          <div>
            <small>Consultorio · Ejemplo</small>
            <strong>Medicina familiar</strong>
            <span>Belgrano · Atención presencial</span>
            <a href="#prueba">
              Ver horarios <ArrowIcon direction="down" />
            </a>
          </div>
        )}
      </div>
    );
  return (
    <div className={s.stage} data-scene={art}>
      {art !== "woocommerce" && (
        <img
          src={base + "/media/servicios/" + art + ".webp"}
          alt=""
          width="440"
          height="440"
          fetchPriority="high"
        />
      )}
      <div className={s.screen}>
        <small>Demo interactiva</small>
        <div aria-live="polite">
          {art === "woocommerce" ? (
            <Store />
          ) : art === "sistemas" ? (
            <Stock />
          ) : (
            <Walk kind={art as keyof typeof flow} />
          )}
        </div>
      </div>
    </div>
  );
}
