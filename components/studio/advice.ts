import type { Kind } from "./catalog";

export function advice(
  kind: Kind,
  scope: number,
  a: Record<string, string>,
  fallback: string,
): [string, string] {
  if (a.Producto && a.Pedido) {
    const request = a.Pedido === "Visita para medir"
      ? "Dejá que pidan una visita con su zona y disponibilidad."
      : a.Pedido === "Fotos del espacio"
        ? "Invitá a enviar una foto del espacio junto con la referencia elegida."
        : "Pedí medidas aproximadas y cantidad en la ficha de cada modelo.";
    return ["Mostrá tus productos instalados para que el cliente pueda elegir por ambiente. "+request,
      "¿Tenés fotos de trabajos terminados que podamos usar?"];
  }
  if (a.Suministro) {
    const shipping = a.Suministro === "Solo materiales"
      ? "Informá dónde retirar el pedido y en qué horarios."
      : "Pedí la ubicación de la obra y la fecha de entrega para calcular el traslado.";
    return ["Agrupá los materiales por uso y llevá el producto y la cantidad al mensaje de WhatsApp. "+shipping,
      "¿Qué material y qué zona te interesa destacar?"];
  }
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
      (a.Sucursales === "Varias"
        ? "Enviá cada consulta a la sucursal que lleva la propiedad, con el enlace de la ficha."
        : "Sumá filtros por zona y precio. Cada consulta puede incluir el enlace de la propiedad.") +
        (a.Actualización === "Manual"
          ? " Tu equipo actualiza las fichas desde la web."
          : " Conviene sincronizar las fichas para evitar cargarlas dos veces.") +
        (a.Tasaciones === "Recibir solicitudes"
          ? " Sumá un formulario para propietarios que quieran tasar."
          : ""),
      a.Actualización === "Manual"
        ? "¿Quién va a cargar las primeras propiedades?"
        : a.Gestión === "Tokko Broker"
          ? "¿Qué datos querés traer desde Tokko Broker?"
          : a.Gestión === "Carga manual"
            ? "¿Ya elegiste el sistema que vas a conectar?"
            : "¿Qué sistema usás para publicar las propiedades?",
    ];
  if (a.Turnos)
    return [
      (a.Atención === "Clínica con varias sedes"
        ? "Dejá elegir la sede antes de buscar un profesional. "
        : a.Atención === "Consultorio"
          ? "Mostrá qué atendés, dónde y en qué horarios. "
          : "Mostrá especialidades, profesionales y horarios juntos. ") +
        (a.Turnos === "WhatsApp"
          ? "El paciente puede pedir turno por WhatsApp con la especialidad ya escrita."
          : a.Turnos === "Agenda externa"
            ? "Desde cada ficha, el paciente pasa a tu agenda actual."
            : "El paciente puede elegir un horario disponible sin salir del sitio."),
      a.Turnos === "Agenda externa"
        ? "¿Qué plataforma usás para los turnos?"
        : "¿Cuántos profesionales tienen agenda propia?",
    ];
  if (a.Oferta)
    return [
      a.Oferta === "Equipos"
        ? "Dejá comparar capacidad, dimensiones y consumo entre equipos. Desde cada ficha, el comprador puede consultar por una configuración concreta."
        : a.Oferta === "Proyectos de planta"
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
        (a.Pedidos === "Ambos"
          ? "Permití adjuntar planos para piezas únicas y pedir precio por lote para trabajos en serie."
          : a.Pedidos === "Series"
            ? "Pedí cantidad por lote y frecuencia de entrega para cotizar la producción."
            : "Dejá que el comprador adjunte el plano, indique el material y pida precio por cantidad."),
      "¿Quién recibe y revisa los pedidos?",
    ];
  if (a.Obras)
    return [
      a.Prioridad === "Ambas"
        ? "Usá la misma ficha de obra para recibir consultas en la web y descargar antecedentes para licitaciones. Incluí superficie, plazos y tareas realizadas."
        : a.Prioridad === "Captar consultas"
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
      a.Servicio === "Depósito y distribución"
        ? "Separá almacenaje y distribución. Para cotizar, pedí cantidad de pallets, tiempo de guarda y destinos de entrega."
        : a.Servicio === "Última milla"
          ? "Pedí los códigos postales, la cantidad de entregas y los horarios. Con esos datos podés estimar el costo de cada recorrido."
          : a.Tarifa === "Revisión comercial"
            ? "Pedí origen, destino, fecha y medidas de la carga. Así tu equipo puede cotizar sin volver a pedir los datos básicos."
            : "Mostrá una tarifa estimada según la ruta y la carga. Derivá a ventas los envíos que necesitan un cálculo especial.",
      a.Tarifa === "Cálculo por corredor"
        ? "¿Tenés una tabla de precios por ruta?"
        : "¿Nos mostrás cómo cotizás un pedido habitual?",
    ];
  switch (kind) {
    case "web":
      return [
        scope === 2 && a.Actividad === "Servicios"
          ? "Agrupá los servicios por necesidad. Incluí un ejemplo de trabajo y una forma de consultar en cada página."
          : scope === 1 && a.Actividad === "Fabricación"
            ? "Mostrá qué fabricás, con qué materiales y en qué plazos. Sumá trabajos terminados y una opción para pedir presupuesto."
            : scope === 0 && a.Actividad === "Comercio"
              ? "Presentá tu local, horarios y productos destacados en una sola página. Sumá un botón para consultar disponibilidad."
              : scope === 0
                ? "Con una sola página podés mostrar tu oferta, un trabajo real y un botón para pedir presupuesto. Es ideal si querés promocionar un servicio puntual."
                : scope === 1
                  ? "Separá presentación, servicios, trabajos y contacto. Así cada cliente encuentra lo que busca y puede consultar desde la página que le interesa."
                  : "Organizá la oferta por categorías y permití consultar desde cada ficha. Vas a saber por qué producto te escriben.",
        a["Hoy tengo"] === "Una web"
          ? "¿Qué partes de la web actual querés conservar?"
          : a["Hoy tengo"] === "Estoy empezando"
            ? "¿Necesitás ayuda con textos y fotos?"
            : a["Hoy tengo"] === "Material en PDF"
              ? "¿Nos compartís el PDF para ver qué podemos aprovechar?"
              : "¿Qué contenido tenés listo para publicar?",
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
        a.Inicio === "Migración de tienda"
          ? "¿Qué plataforma usás hoy y cuántos productos tenés que migrar?"
          : "¿Cuántos productos y variantes hay que cargar?",
      ];
    case "renew":
      return [
        a.Prioridad === "Actualizar la marca"
          ? "Aplicá la nueva identidad primero en la portada y en las páginas más visitadas. Antes de publicar, revisá cómo se ven los formularios en celular."
          : a.Prioridad === "Recibir más consultas"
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
          (a.Campañas === "Cuenta pausada"
            ? "Antes de reactivarla, revisá qué términos consumieron presupuesto sin generar resultados."
            : a["Medición actual"] === "Sin configurar"
              ? "Configurá la medición antes de invertir. El presupuesto de anuncios se paga a Google."
              : a.Campañas === "Cuenta activa"
                ? "Revisá esos datos antes de subir el presupuesto."
                : "Empezá con una campaña acotada. La inversión en Google se paga aparte."),
        "¿Cuánto pensás invertir por mes en anuncios?",
      ];
    case "seo":
      return [
        a.Necesidad === "Auditoría puntual"
          ? "Revisá qué páginas ya aparecen en Google y cuáles reciben pocas visitas. Priorizá las que ofrecen los productos o servicios que más te interesa vender."
          : a.Necesidad === "Migración"
            ? "Revisá qué páginas reciben visitas de Google y prepará las redirecciones antes de cambiar el sitio."
            : scope
              ? "Creá una página por oferta con ejemplos, alcance y formas de entrega. Así el comprador encuentra una respuesta concreta en Google."
              : "Combiná tu perfil de Google con páginas que expliquen qué ofrecés y en qué zonas atendés.",
        a.Necesidad === "Migración"
          ? "¿Cuándo pensás publicar el nuevo sitio?"
          : scope
            ? "¿Qué producto o servicio querés posicionar primero?"
            : "¿En qué zonas atendés?",
      ];
    case "system":
      return [
        scope
          ? "Dales a tus clientes un acceso para consultar sus propios pedidos sin depender de que alguien les responda."
          : a["Punto de partida"] === "Planillas"
            ? "Reuní los datos de tus planillas en un mismo lugar. Cada persona puede actualizar el estado de un pedido sin copiarlo de un archivo a otro."
            : a["Punto de partida"] === "Sistema existente"
              ? "Identificá qué tarea queda fuera del sistema actual. Antes de reemplazarlo, revisá si podés sumar esa función y compartir los datos."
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
