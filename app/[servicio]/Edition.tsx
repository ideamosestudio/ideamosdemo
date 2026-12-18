import MedicalIcon from "../../components/MedicalIcon";
import type { Service } from "./editorial";
import { serviceArticles } from "../../lib/service-articles";
import s from "./page.module.css";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const notes: Record<Service, string[]> = {
  inmobiliarias: [
    "Si ya publico en portales, ¿para qué necesito una web?",
    "Un portal te presenta a quien está mirando una propiedad. Tu web sirve también al dueño que acaba de heredar un departamento y busca quién lo tase. Dale una entrada propia.",
    "Buscador y fichas con referencia",
    "Recorrido para solicitar una tasación",
    "Probamos un alta, un cambio de precio y una baja con tu equipo.",
    "La inmobiliaria valida la cartera y los permisos. Sincronización y soporte se detallan aparte.",
  ],
  salud: [
    "Ya me encuentran por Instagram. ¿Qué aporta la web?",
    "Una paciente llega por una recomendación a las once de la noche. Si ve dónde atendés, con qué coberturas y cómo pedir turno, puede resolverlo sin esperar a que abra recepción.",
    "Directorio por sede y especialidad",
    "Ficha del profesional y acceso a turnos",
    "Recepción prueba una solicitud desde un teléfono y comprueba a qué sede llega.",
    "El centro valida matrículas, horarios y coberturas. Evitamos pedir diagnósticos e informes médicos en los formularios de contacto.",
  ],
  woocommerce: [
    "¿Qué ganás al encargar la tienda?",
    "Probar una compra es fácil. La prueba que más nos interesa es devolver un solo artículo de un pedido con descuento y comprobar qué pasa con el stock y el cobro.",
    "Catálogo y reglas de variantes",
    "Carrito, cobro y entrega configurados",
    "Seguimos una compra de prueba desde el teléfono hasta la preparación del pedido.",
    "Vos validás precios y cuentas de cobro. Acordamos qué medios de pago, operadores logísticos y sistemas de stock conectar. Detallamos costos de hosting, licencias y soporte.",
  ],
  ads: [
    "Ya puse plata en anuncios. ¿Qué harían distinto?",
    "Primero miraríamos juntos qué buscaba la gente que te escribió y qué pasó con cada presupuesto. Si la mitad pedía un servicio que no ofrecés, el problema empieza antes del clic.",
    "Mapa de búsquedas, zonas y exclusiones",
    "Anuncios y definición de conversiones",
    "Contrastamos los contactos registrados con las oportunidades que reconoce ventas.",
    "Antes de empezar, acordamos quién administra la cuenta y qué accesos conservás. La propuesta separa la pauta de Google, los honorarios y los cambios en tu web.",
  ],
  seo: [
    "¿Tengo que pagar todos los meses?",
    "Si tenés a alguien que pueda corregir el sitio, una auditoría puntual puede alcanzar. Para un trabajo mensual pedí ver qué URL cambió, por qué y cómo se va a evaluar.",
    "Diagnóstico y prioridades por página",
    "Plan de contenido y enlaces internos",
    "Revisamos una búsqueda comercial desde Google hasta el contacto y acordamos qué medir.",
    "Al inicio registramos clics y consultas por página. Después corregimos problemas técnicos y revisamos los contenidos. Cada mes comparamos resultados y definimos el próximo cambio.",
  ],
  sistemas: [
    "¿De verdad conviene dejar Excel?",
    "Si la planilla funciona, conservala. El primer módulo debería resolver el punto donde dos personas pisan un cambio o se aprueba una versión vieja.",
    "Mapa de usuarios y permisos",
    "Primer circuito funcional con historial",
    "Dos roles trabajan sobre la misma orden. Verificamos qué pueden ver y quién autoriza cada cambio.",
    "Definimos permisos, copias de seguridad y soporte. La propuesta especifica qué código recibís, qué licencias necesitás y cómo exportar tus datos.",
  ],
  ia: [
    "¿Y si la IA se equivoca?",
    "En una cotización, confundir diez cajas con cien puede salir caro. Por eso diseñamos también el momento en que el asistente tiene que frenar y pedir una confirmación.",
    "Muestra de prueba y criterios de error",
    "Flujo piloto con revisión humana",
    "Comparamos tiempo y correcciones frente al proceso manual, incluidos los pedidos incompletos.",
    "Antes de usar datos reales, acordamos qué se anonimiza, qué proveedor recibe la información y quién puede aprobar una respuesta. La propuesta separa desarrollo, consumo y mantenimiento.",
  ],
};
const strokes = [
  "M4 5h16v14H4zM4 10h16M10 10v9",
  "M4 12h5l3-7 3 14 2-7h3",
  "M3 12l6 6L21 5",
  "M12 3v18M3 12h18M5 5l14 14M19 5L5 19",
];
export function Edition({ kind }: { kind: Service }) {
  const [q, a, ...lines] = notes[kind];
  return (
    <section className={s.edition} id="entrega">
      <div className={s.wrap}>
        <div>
          <p className={s.label}>Una duda frecuente</p>
          <h2>{q}</h2>
          <p>{a}</p>
        </div>
        <div>
          <h3>Qué recibís y qué acordamos</h3>
          <ul>
            {lines.map((line, i) => (
              <li key={line}>
                {kind==="salud"?<MedicalIcon name={(["directory","profile","mobile","privacy"] as const)[i]}/>:<svg
                  width="26"
                  height="26"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d={strokes[i]} />
                </svg>}
                <div>
                  {i > 1 && <b>{i === 2 ? "Prueba de entrega" : "Responsabilidades y soporte"}</b>}
                  {line}
                </div>
              </li>
            ))}
          </ul>
          <a href="#propuesta">
            Definir el alcance de mi proyecto
          </a>
        </div>
      </div>
    </section>
  );
}
export function Reads({ slug, fallback }: { slug: string; fallback: string[] }) {
  const guides = serviceArticles.filter((p) => p.service?.slug === slug);
  return (
    <div className={s.reads}>
      {guides.length ? (
        guides.map((p) => (
          <a key={p.slug} href={base + "/blog/" + p.slug + "/"}>
            <img
              src={base + p.image.replace(".webp", "-640.webp")}
              alt=""
              width="94"
              height="68"
              loading="lazy"
            />
            {p.title}

          </a>
        ))
      ) : (
        <a href={base + "/blog/" + fallback[0] + "/"}>
          {fallback[1]}

        </a>
      )}
    </div>
  );
}
