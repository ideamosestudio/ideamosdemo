import type { Kind } from "./catalog";

export function advice(
  kind: Kind,
  scope: number,
  a: Record<string, string>,
  fallback: string,
): [string, string] {
  if (a.Posventa) {
    const list =
      a["Líneas"] === "Varias familias"
        ? "Agrupá las máquinas por tipo para que el comprador pueda comparar modelos y pedir precio desde cada ficha."
        : "Mostrá los modelos en una sola página para comparar capacidad, medidas y potencia antes de pedir precio.";
    const support =
      a.Posventa === "Manuales"
        ? "Quien ya compró puede buscar su modelo y descargar el manual correcto."
        : a.Posventa === "Repuestos por serie"
          ? "Para pedir repuestos, el cliente indica el número de serie y tu equipo verifica qué pieza corresponde."
          : "Quien necesita asistencia puede enviar el modelo y una foto de la falla directamente a soporte.";
    return [list + " " + support, "¿Cuántos modelos querés publicar?"];
  }
  if (a.Cartera)
    return [
      "Con un buscador por zona y precio, cada consulta llega con el enlace de la propiedad." +
        (a.Actualización === "Manual"
          ? " Tu equipo actualiza las fichas desde la web."
          : " Conviene sincronizar las fichas para evitar cargarlas dos veces.") +
        (a.Tasaciones === "Recibir solicitudes"
          ? " Sumá un formulario para propietarios que quieran tasar."
          : ""),
      a.Actualización === "Manual"
        ? "¿Quién va a cargar las primeras propiedades?"
        : "¿Qué sistema usás para publicar las propiedades?",
    ];
  if (a.Turnos)
    return [
      "Mostrá especialidades, profesionales y horarios juntos. " +
        (a.Turnos === "WhatsApp"
          ? "El paciente puede pedir turno por WhatsApp con la especialidad ya escrita."
          : a.Turnos === "Agenda externa"
            ? "Desde cada ficha, el paciente pasa a tu agenda actual."
            : "El paciente puede elegir un horario disponible sin salir del sitio."),
      "¿Cuántos profesionales tienen agenda propia?",
    ];
  if (a.Oferta)
    return [
      a.Oferta === "Proyectos de planta"
        ? "Mostrá obras por industria. Explicá qué problema resolvieron y qué parte hizo tu equipo para que el comprador pueda pedir algo similar."
        : "Organizá el catálogo por uso. Así, quien desconoce el código puede encontrar la pieza o el equipo y pedir precio desde la ficha.",
      a["Material disponible"] === "A preparar"
        ? "¿De cuántos productos u obras hay que preparar contenido?"
        : "¿Nos compartís una muestra del material que ya tenés?",
    ];
  if (a.Pedidos)
    return [
      "Para " +
        a.Proceso.toLowerCase() +
        ", mostrá materiales y tolerancias. " +
        (a.Pedidos === "Series"
          ? "Pedí cantidad por lote y frecuencia de entrega para cotizar la producción."
          : "Dejá que el comprador adjunte el plano, indique el material y pida precio por cantidad."),
      "¿Quién recibe y revisa los pedidos?",
    ];
  if (a.Obras)
    return [
      a.Prioridad === "Captar consultas"
        ? "Mostrá obras similares por ubicación y superficie. Desde cada obra, el interesado puede consultar por su propio proyecto."
        : "Prepará fichas de obra para compartir en licitaciones, con superficie, plazos y tareas realizadas. Así evitás armar los antecedentes desde cero.",
      "¿Cuántas obras querés mostrar?",
    ];
  if (a.Antecedentes)
    return [
      "Explicá qué resolvió tu equipo en cada proyecto. " +
        (a.Antecedentes === "Públicos"
          ? "Sumá planos y memorias para que el cliente evalúe tu experiencia."
          : "Publicá una síntesis y reservá los planos para quienes tengan autorización."),
      "¿Cuántos proyectos tienen material listo para publicar?",
    ];
  if (a.Referencias)
    return [
      "Permití buscar por código y cargar varias piezas en un solo pedido. " +
        (a.Venta === "Precios por cliente"
          ? "Cada comprador debería ver su lista de precios al ingresar."
          : a.Venta === "Reposición frecuente"
            ? "Guardar pedidos anteriores agiliza la reposición."
            : "Ventas recibe todos los códigos y cantidades juntos."),
      "¿Dónde tenés el listado de productos?",
    ];
  if (a.Tarifa)
    return [
      a.Tarifa === "Revisión comercial"
        ? "Pedí origen, destino, fecha y medidas de la carga. Así tu equipo puede cotizar sin volver a pedir los datos básicos."
        : "Mostrá una tarifa estimada según la ruta y la carga. Derivá a ventas los envíos que necesitan un cálculo especial.",
      "¿Nos mostrás cómo cotizás un envío habitual?",
    ];
  switch (kind) {
    case "web":
      return [
        scope === 0
          ? "Con una sola página podés mostrar tu oferta, un trabajo real y un botón para pedir presupuesto. Es ideal si querés promocionar un servicio puntual."
          : scope === 1
            ? "Separá presentación, servicios, trabajos y contacto. Así cada cliente encuentra lo que busca y puede consultar desde la página que le interesa."
            : "Organizá la oferta por categorías y permití consultar desde cada ficha. Vas a saber por qué producto te escriben.",
        "¿Qué contenido tenés listo para publicar?",
      ];
    case "store":
      return [
        (a.Inicio === "Migración de tienda"
          ? "Primero revisá qué productos, pedidos y clientes vas a conservar. "
          : "") +
          "Organizá los productos por categoría y mostrá " +
          (a.Entrega === "Retiro"
            ? "los puntos de retiro"
            : a.Entrega === "Envíos"
              ? "el costo del envío"
              : "las opciones de entrega") +
          " antes del pago para evitar dudas al comprar.",
        "¿Cuántos productos y variantes hay que cargar?",
      ];
    case "renew":
      return [
        a.Prioridad === "Recibir más consultas"
          ? "Empezá por las páginas que más visitas reciben. Mostrá trabajos y un contacto directo junto a cada servicio."
          : scope === 1
            ? "Antes del cambio, identificá las páginas con visitas desde Google y definí dónde quedará cada una."
            : "Renová la portada y la navegación en celular. Conservá las direcciones que ya te traen visitas desde Google.",
        "¿Cuál es la dirección de tu web actual?",
      ];
    case "ads":
      return [
        (scope
          ? "Medí las compras para saber qué anuncios generan ventas. "
          : "Registrá qué búsquedas generan consultas que realmente podés atender. ") +
          (a.Campañas === "Cuenta activa"
            ? "Revisá esos datos antes de subir el presupuesto."
            : "Empezá con una campaña acotada. La inversión en Google se paga aparte."),
        "¿Cuánto pensás invertir por mes en anuncios?",
      ];
    case "seo":
      return [
        a.Necesidad === "Migración"
          ? "Revisá qué páginas reciben visitas de Google y prepará las redirecciones antes de cambiar el sitio."
          : scope
            ? "Creá una página por oferta con ejemplos, alcance y formas de entrega. Así el comprador encuentra una respuesta concreta en Google."
            : "Combiná tu perfil de Google con páginas que expliquen qué ofrecés y en qué zonas atendés.",
        "¿Qué servicio o producto te interesa posicionar primero?",
      ];
    case "system":
      return [
        scope
          ? "Dales a tus clientes un acceso para consultar sus propios pedidos sin depender de que alguien les responda."
          : "Empezá por una tarea que hoy carga más de una persona. Un registro compartido permite ver quién la tiene y qué falta hacer.",
        "¿Qué pasos sigue hoy tu equipo para completar esa tarea?",
      ];
    case "ai":
      return [
        (scope
          ? "Probá extraer los datos de documentos reales antes de cargarlos al sistema. "
          : "Usá la IA para separar consultas por tema y derivarlas al equipo correcto. ") +
          (a.Control === "Revisar excepciones"
            ? "Separá los casos dudosos para revisión humana."
            : "Al principio, una persona debería validar cada resultado."),
        "¿Tenés ejemplos sin datos personales para probar?",
      ];
    default:
      return [fallback, "¿Cuántas fichas querés publicar?"];
  }
}
