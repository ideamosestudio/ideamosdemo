"use client";
import { useState } from "react";
import s from "./decision.module.css";

const choices: Record<string, [string, ...[string, string, string][]]> = {
  salud: [
    "¿Qué ve tu paciente al entrar?",
    [
      "Consultorio",
      "Especialidad, cobertura y horario",
      "Un único contacto para coordinar el turno. Los estudios se comparten por el canal clínico.",
    ],
    [
      "Equipo",
      "Quién atiende cada consulta",
      "Una ficha por profesional con sus horarios y las coberturas que acepta.",
    ],
    [
      "Clínica",
      "Turnos por sede",
      "El paciente elige ubicación, especialidad y disponibilidad. Recepción recibe el pedido sin datos clínicos.",
    ],
  ],
  seo: [
    "¿Qué búsqueda te interesa ganar?",
    [
      "En mi zona",
      "“Reparación de bombas en Pilar”",
      "Comprobá la zona de atención en la página y en el perfil de Google. Medí llamadas y consultas locales.",
    ],
    [
      "En todo el país",
      "“Fabricante de bombas de riego”",
      "Mostrá capacidad de fabricación, entregas y obras. Separá las búsquedas por nombre de las búsquedas por servicio.",
    ],
    [
      "En mi tienda",
      "“Bomba centrífuga de 2 HP”",
      "Revisá stock, precio, ficha e indexación de variantes. Medí compras por categoría.",
    ],
  ],
  sistemas: [
    "Cómo pasar de Excel al sistema",
    [
      "Importación",
      "Primero, una copia",
      "Probamos diez pedidos. Revisamos códigos repetidos, formatos de fecha y precios antes de importar el resto.",
    ],
    [
      "Permisos",
      "Cada área con su acceso",
      "Ventas modifica presupuestos. Depósito reserva mercadería. Administración valida cobros y puede revisar movimientos.",
    ],
    [
      "Entrega",
      "Cómo recuperar la información",
      "Acordamos titularidad, exportación de datos, copias de seguridad y una prueba de restauración. Dejamos por escrito qué cubre el mantenimiento.",
    ],
  ],
  woocommerce: [
    "Qué se conecta con la tienda",
    [
      "Cobros",
      "Pedido pendiente o acreditado",
      "Probamos el aviso de pago, el rechazo y la devolución antes de activar la cuenta del comercio.",
    ],
    [
      "Envíos",
      "Retiro o entrega a domicilio",
      "Validamos códigos postales, costos por zona y condiciones de envío gratis con la logística elegida.",
    ],
    [
      "Stock",
      "Una venta, una reserva",
      "Verificamos si tu sistema admite sincronización por variante. Probamos la última unidad y la cancelación de un pedido.",
    ],
  ],
  inmobiliarias: [
    "Qué pasa cuando una propiedad cambia",
    [
      "Publicación",
      "P-304 · Disponible",
      "La web recibe la referencia, las fotos y la moneda. El asesor confirma qué parte de la ubicación puede mostrarse.",
    ],
    [
      "Consulta",
      "P-304 · Solicitud de visita",
      "El mensaje lleva el enlace y la referencia. El registro en Tokko depende de los permisos de tu cuenta.",
    ],
    [
      "Reserva",
      "P-304 · Retirada",
      "La ficha sale del buscador al sincronizar. Si alguien guardó el enlace, conviene ofrecerle propiedades similares.",
    ],
  ],
  ads: [
    "Qué revisamos en el informe mensual",
    [
      "Inversión",
      "Cuánto se pagó a Google",
      "Separamos la pauta de los honorarios y de cualquier trabajo adicional. Marcamos las búsquedas que consumieron presupuesto.",
    ],
    [
      "Consultas",
      "Cuáles pudo atender ventas",
      "Revisamos con tu equipo qué contactos tenían una necesidad real y cuáles estaban fuera de zona o pedían otro servicio.",
    ],
    [
      "Próximo mes",
      "Qué conviene cambiar",
      "Acordamos qué búsquedas excluir y dónde probar otra oferta. Si faltan ventas confirmadas, dejamos ese dato pendiente.",
    ],
  ],
  ia: [
    "¿Qué tarea te gustaría automatizar?",
    [
      "Pedidos",
      "Preparar un borrador",
      "Separar producto, cantidad y entrega. Si falta un dato, pedirlo antes de calcular el precio.",
    ],
    [
      "Documentos",
      "Extraer los datos de un archivo",
      "Contrastar proveedor, importe y fecha con la orden de compra. Una persona resuelve las diferencias.",
    ],
    [
      "Seguimiento",
      "Recordar una cotización pendiente",
      "Una regla por fecha puede ser suficiente. Revisá si hubo respuesta antes de volver a contactar al cliente.",
    ],
  ],
};
export default function Decision({ kind }: { kind: string }) {
  const [pick, set] = useState(0),
    [task, write] = useState("");
  const [title, ...items] = choices[kind];
  const index = task.trim()
    ? /factura|archivo|pdf|remito|document/i.test(task)
      ? 1
      : /seguim|record|aviso|venc|agenda/i.test(task)
        ? 2
        : /coti|pedido|presupuesto|venta/i.test(task)
          ? 0
          : -1
    : pick;
  return (
    <details className={s.choice}>
      <summary>{title}</summary>
      {kind === "ia" && (
        <>
          <label>
            Describí la tarea sin datos privados
            <input
              type="text"
              maxLength={150}
              value={task}
              placeholder="Ej. Revisar facturas"
              onChange={(e) => write(e.target.value)}
            />
          </label>
          <small>Orientación local por palabras clave. No se envía el texto.</small>
        </>
      )}
      <div>
        {items.map(([tag], i) => (
          <button
            key={tag}
            type="button"
            aria-pressed={index === i}
            onClick={() => {
              write("");
              set(i);
            }}
          >
            {tag}
          </button>
        ))}
      </div>
      <output aria-live="polite">
        {index < 0 ? (
          "Para evaluarla, anotá qué recibís, qué decisión tomás y qué dato necesitás obtener. Elegí un ejemplo para comparar."
        ) : (
          <>
            <b>{items[index][1]}</b>
            {items[index][2]}
          </>
        )}
      </output>
    </details>
  );
}
