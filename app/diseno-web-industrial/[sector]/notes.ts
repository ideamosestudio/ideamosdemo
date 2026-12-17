// Each row pairs a diagnostic question with the next concrete editorial change.
type Notes = {
  flow:string[]; opinion:string; story:string; ai:string; measure:string; scope:string;
  checks:[string,string][]; faq:[string,string][];
};
export const notes:Record<string,Notes>={
 metalurgicas:{
  flow:['Corte láser', 'Inoxidable · 3 mm', '80 soportes', 'Coordinar envío del plano'],
  opinion:"¿Tu cliente puede saber si aceptás un pedido de 20 piezas?",
  story:"Probá leer tu web con un plano en la mano. Buscá el espesor máximo, el lote mínimo y si entregás la pieza plegada. Cada dato que falta es una llamada que el comprador tiene que hacer antes de decidir si te pide precio.",
  ai:"Un asistente podría leer «80 soportes en inox de 3 mm» y preparar un borrador con cantidad, material y espesor. Si falta la calidad del acero, la pregunta queda a la vista. El taller confirma la factibilidad y el precio antes de responder.",
  measure:"De los últimos diez pedidos, ¿cuántos pudiste cotizar sin volver a pedir las medidas?",
  scope:"Podemos empezar con un trabajo que tu taller hace todas las semanas. Con una foto autorizada, los límites de la máquina y un pedido anonimizado podemos diseñar la ficha de corte. El canal privado de planos y la conexión con producción se cotizan por separado.",
  checks:[
   ["¿Se ve qué materiales cortás?","Publicá los materiales junto al proceso que admite cada uno."],
   ["¿Indicás los espesores por material?","Armá una tabla de espesores revisada por el taller."],
   ["¿Se entiende desde qué cantidad cotizás?","Distinguí prototipos, series cortas y lotes de producción."],
   ["¿El comprador sabe cómo compartir un plano reservado?","Explicá cómo acordar la confidencialidad antes de recibir archivos."],
   ["¿El pedido llega con medidas y unidades?","Pedí cantidad, medidas y unidad en campos separados."] ],
  faq:[
   ["¿Cómo mostramos el plegado además del corte?","En la misma ficha podemos ofrecer la pieza plana o terminada. Si hay plegado, pedimos ángulos y radios para que el taller revise el desarrollo."],
   ["¿Qué pasa con los planos DXF o STEP?","Primero acordamos quién puede abrirlos y cuánto tiempo conservarlos. Si hace falta un repositorio con acceso restringido, lo contemplamos en el alcance y evitamos publicar enlaces abiertos."],
   ["¿Conviene publicar precios por kilo?","Solo cuando representan lo que vas a cobrar. Si pesan más la preparación, el descarte o el acabado, conviene mostrar qué variables cambian el precio y solicitar el lote."] ]
 },
 constructoras:{
  flow:['Obras industriales', 'Ampliación de planta', 'Ficha del contrato', 'Invitar a licitación'],
  opinion:"¿Qué obras conviene mostrar en una licitación?",
  story:"Un director de planta que va a ampliar un depósito quiere saber si pudiste trabajar mientras seguían entrando camiones. Una foto del acceso provisorio y dos líneas sobre la secuencia de obra pueden decirle más que diez renders del frente.",
  ai:"A partir de fichas aprobadas, un buscador con IA podría reunir obras en plantas activas y devolver la superficie y el alcance con un enlace al antecedente. Si el comitente pidió reserva, esa obra queda fuera del índice público.",
  measure:"Cuando llega una invitación a cotizar, ¿sabés qué antecedente miró el comitente?",
  scope:"Elegimos tres obras parecidas a las que querés hacer en el futuro. Revisamos permisos, elegimos fotos de distintas etapas y armamos una ficha que tu equipo pueda reutilizar. Un portal de inversores requiere otra estimación.",
  checks:[
   ["¿Las obras se pueden filtrar por destino?","Separá las obras por el uso que les da el comitente."],
   ["¿Cada ficha aclara qué parte ejecutaste?","Diferenciá proyecto, dirección y ejecución."],
   ["¿Se ven los metros cuadrados y el año?","Sumá escala y fecha junto a la primera foto."],
   ["¿Mostrás cómo resolviste un imprevisto de obra?","Contá una restricción y la decisión que permitió seguir trabajando."],
   ["¿Hay un contacto para licitaciones?","Dale a compras un canal para coordinar el envío del pliego."] ],
  faq:[
   ["¿Cómo captamos inversores en un desarrollo?","Podemos separar la presentación del emprendimiento de las obras por contrato. Ubicación, etapa, tipologías disponibles y contacto del asesor ayudan a preparar una visita."],
   ["¿Se puede recibir un pliego con fecha de cierre?","El formulario puede pedir rubro, localidad, vencimiento y contacto. Acordamos con tu equipo por dónde recibir la documentación y quién confirma la recepción."],
   ["¿Qué hacemos si solo tenemos renders?","Los identificamos como visualizaciones y separamos proyecto, obra en marcha y obra entregada. Cuando hay fotos del avance, las incorporamos con fecha y una explicación breve."] ]
 },
 "fabricantes-de-maquinaria":{
  flow:['Posventa', 'Modelo y serie', 'Despiece', 'Consultar por el rotor'],
  opinion:"Si la máquina se para, ¿cómo encuentra tu cliente el repuesto?",
  story:"Son las seis de la mañana y mantenimiento tiene una foto de la chapa del equipo. Obligar a esa persona a recorrer el catálogo de máquinas nuevas es perder tiempo. Le daríamos un acceso directo a repuestos desde la portada.",
  ai:"Con manuales autorizados, un asistente podría encontrar la página del despiece que corresponde al modelo consultado. Si hay dos revisiones, pide la serie. Posventa verifica la compatibilidad antes de ofrecer el recambio.",
  measure:"¿Cuántas consultas de posventa llegan con la serie correcta desde el primer mensaje?",
  scope:"Elegimos dos modelos de la misma línea que sean fáciles de confundir. Con sus fichas y un manual vigente probamos el comparador. Modelar piezas en 3D, preparar traducciones o conectar un inventario requiere estimar horas adicionales.",
  checks:[
   ["¿Se llega a repuestos desde el inicio?","Agregá una entrada directa para quien ya tiene un equipo."],
   ["¿Se pueden comparar dos capacidades en la misma unidad?","Normalizá unidades y condiciones de ensayo."],
   ["¿Mostrás dónde leer el número de serie?","Señalá la chapa en una foto del equipo."],
   ["¿Cada manual indica su revisión?","Relacioná cada documento con modelo, serie y vigencia."],
   ["¿Posventa recibe el modelo consultado?","Conservá modelo y componente al abrir la consulta."] ],
  faq:[
   ["¿Cómo se comparan equipos de capacidad parecida?","Mostramos producción, consumo y espacio requerido bajo condiciones comparables. Si cambia el rendimiento según el material, lo aclaramos junto al valor."],
   ["¿Qué hacemos con equipos discontinuados?","Conservamos la referencia y el acceso a posventa. La ficha puede indicar que ya salió de fabricación y ofrecer una consulta por reemplazo."],
   ["¿Los distribuidores pueden tener documentación propia?","Podemos separar folletos públicos de manuales y listas con acceso por distribuidor. Antes de programar definimos roles y quién revoca los accesos."] ]
 },
 "empresas-de-ingenieria":{
  flow:['Estructuras metálicas', 'Nave industrial', 'Memoria de cálculo', 'Pedir honorarios'],
  opinion:"¿Cómo mostrás qué parte de la obra calculó tu equipo?",
  story:"La misma imagen podría estar en la web del arquitecto, la constructora o el estudio que calculó la estructura. Para que se entienda tu aporte, mostraríamos un corte, la restricción de luz libre y el criterio que definió la solución.",
  ai:"Un buscador interno podría localizar antecedentes por disciplina, material y tipo de entregable para preparar una propuesta. Conviene exigir que cite la ficha de origen y que el responsable revise cada atribución antes de enviarla.",
  measure:"¿Los pedidos de honorarios distinguen un anteproyecto de la documentación ejecutiva?",
  scope:"Revisamos una memoria de cálculo que se pueda publicar y hablamos con el profesional responsable. Armamos una lámina para la web y validamos los créditos. Las vistas interactivas y los accesos privados se estiman aparte.",
  checks:[
   ["¿Se distinguen las disciplinas del estudio?","Asigná a cada disciplina un antecedente concreto."],
   ["¿Se entiende qué documentación entregás?","Mostrá el índice de una entrega autorizada."],
   ["¿Cada proyecto identifica a los responsables?","Separá el trabajo propio del de los colaboradores."],
   ["¿Un cliente puede comprobar una certificación?","Indicá emisor, alcance y vigencia de las acreditaciones públicas."],
   ["¿La consulta incluye la etapa del proyecto?","Pedí la etapa y el entregable esperado antes de estimar honorarios."] ],
  faq:[
   ["¿Podemos mostrar un modelo BIM sin exponer el archivo?","Podemos generar vistas simplificadas o cortes y retirar los metadatos sensibles. Todo recurso enviado al navegador puede copiarse, por eso revisamos el material antes de subirlo."],
   ["¿Cómo presentamos experiencia internacional?","Localizamos la descripción y las unidades para cada mercado. Identificamos país, norma de referencia y participación exacta del estudio en el encargo."],
   ["¿Qué conviene preparar para una precalificación?","Una selección descargable por especialidad con alcance, año, responsable y referencias autorizadas. Las credenciales con vencimiento necesitan una persona encargada de revisarlas."] ]
 },
 "proveedores-industriales":{
  flow:['Buscar AR440', 'Ver AR-440', 'Sumar 12 unidades', 'Consultar alternativas'],
  opinion:"¿Se puede buscar un repuesto por su código?",
  story:"Copiá una referencia de una factura vieja y pegala en el buscador de tu web. Ahora probá sin el guion. Si en un caso aparece el producto y en el otro desaparece, hay una mejora más urgente que cambiar la portada.",
  ai:"La IA podría transformar un pedido escrito en lenguaje cotidiano en una lista de referencias candidatas. Para un código exacto priorizaríamos la coincidencia directa. Si hay varias medidas, el comprador elige y ventas confirma equivalencias y stock.",
  measure:"¿Qué códigos se buscan sin resultados aunque figuren en tu lista de productos?",
  scope:"Empezamos con una planilla de productos de la misma línea, con códigos, variantes y fotos. Primero probamos diez búsquedas típicas y un pedido de varios renglones. La sincronización con el ERP depende de la documentación y los permisos del sistema.",
  checks:[
   ["¿El buscador reconoce códigos sin guiones?","Probá referencias con y sin separadores y guardá sus alias."],
   ["¿Cada variante tiene su propia medida?","Mostrá medida, unidad de venta y presentación al lado del código."],
   ["¿Se pueden pedir varios artículos juntos?","Permití sumar renglones antes de contactar a ventas."],
   ["¿El cliente conoce la vigencia del stock?","Indicá cuándo se verificó la disponibilidad."],
   ["¿Un mayorista puede repetir un pedido?","Ofrecé recuperar la lista y revisar cantidades antes de confirmar."] ],
  faq:[
   ["¿Se integra con nuestro ERP?","Revisamos si permite consultar precios, depósitos y clientes mediante una API o una exportación. Probamos primero una familia y acordamos qué mostrar si falla la sincronización."],
   ["¿Cómo protegemos los precios por cliente?","La validación de la cuenta y su lista debe hacerse en el servidor. Los descuentos privados se consultan después de identificar al comprador."],
   ["¿Se puede cargar un pedido desde una planilla?","Sí. Definimos columnas de código y cantidad, marcamos duplicados y pedimos revisar las referencias desconocidas antes de generar la solicitud."] ]
 },
 logistica:{
  flow:['Distribución semanal', 'Rosario a Buenos Aires', 'Cuatro pallets', 'Pedir tarifa'],
  opinion:"¿Podés entregar esa carga el jueves?",
  story:"Quien despacha mercadería el viernes necesita saber hasta qué hora recibís, en qué depósito y con qué frecuencia sale el camión. Empezaríamos por el corredor que más llamadas genera y pondríamos esos datos al lado del recorrido.",
  ai:"Un asistente podría ordenar los mensajes de WhatsApp por origen, destino, bultos y fecha. Si faltan peso o medidas, prepara la pregunta para operaciones. La disponibilidad se confirma con la flota antes de comprometer una entrega.",
  measure:"¿Cuántos pedidos de tarifa llegan con los dos códigos postales y el volumen de la carga?",
  scope:"Elegimos una ruta habitual y revisamos los días de salida y las restricciones de carga. Armamos el mapa y la solicitud de tarifa con operaciones. El seguimiento en vivo depende de la plataforma de flota y de los datos que permita compartir.",
  checks:[
   ["¿Se puede consultar la cobertura por localidad?","Publicá los puntos de retiro y entrega de un corredor habitual."],
   ["¿Se ve la próxima frecuencia de salida?","Indicá días de despacho y horario de corte."],
   ["¿Aclarás qué cargas aceptás?","Detallá restricciones de peso, volumen y manipulación."],
   ["¿Pedís origen y destino al cotizar?","Pedí ambos códigos postales junto a la cantidad de bultos."],
   ["¿El seguimiento está separado de las ventas?","Llevá a los clientes actuales directo a la consulta de envíos."] ],
  faq:[
   ["¿Podemos mostrar el estado del envío?","Si el sistema de gestión lo permite, conectamos los hitos de retiro, tránsito y entrega. Definimos cómo validar al destinatario antes de mostrar datos privados."],
   ["¿Se puede integrar la gestión de flota?","Primero revisamos qué información entrega el operador GPS. Para el destinatario suele alcanzar una franja de llegada actualizada, sin exponer la ubicación de otras cargas."],
   ["¿Cómo se cotiza el almacenamiento?","Preparamos una consulta distinta del flete. Pedimos posiciones, tiempo estimado de permanencia, rotación y servicios de preparación para que el depósito evalúe capacidad."] ]
 }
};
