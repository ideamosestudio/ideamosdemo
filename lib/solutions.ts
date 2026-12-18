import {planPrices} from "./plan-prices";
export type Solution={
 slug:string; art:string; parent:"web"|"shop"|"marketing"|"seo"; title:string; accent:string; description:string;
 opening:string; promise?:string; intro:string; action:string;
 demo:string; prompt:string; options:[string,string,string][];
 method:string; steps:[string,string][];
 cases:[string,string,string,string][]; context:string;
 faq:[string,string][]; close:string; related:string[]
};
export const solutions:Solution[]=[
{
 slug:"diseno-web-para-pymes",art:"pymes",parent:"web",title:"Diseño web",accent:"para pymes",
 description:"Diseño de páginas web para pymes en Argentina. Compará planes en pesos, mirá trabajos reales y pedí un presupuesto para tu empresa o tienda online.",
 opening:"¿Cuántos audios mandás para explicar lo que hacés?",intro:"Mostrá lo que hacés y recibí pedidos de presupuesto o compras desde el celular, incluso cuando tu negocio está cerrado.",action:"Cotizar mi web",
 demo:"¿Qué te preguntan seguido?",prompt:"Mirá cómo podemos convertir una pregunta suelta en un pedido que ya podés cotizar.",
 options:[
 ["¿Llegan a mi zona?","Una página para el servicio principal","Mostramos dónde trabajás y pedimos los datos que necesitás para cotizar. Así podés responder con un presupuesto desde el primer contacto."],
 ["¿Hacen este trabajo?","Una página por especialidad","Organizamos tus trabajos por servicio. Cuando alguien encuentra un ejemplo parecido a lo que busca, puede consultarte desde esa misma página."],
 ["¿Me pasás el catálogo?","Un catálogo que se pueda compartir","Agrupamos tus productos por uso. El cliente elige el modelo y la cantidad, y esos datos llegan con el pedido de precio."]
 ],
 method:"¿Qué te pedimos para arrancar?",steps:[
 ["Un pedido real","Contanos qué te preguntaron y qué te faltó saber para pasar un precio. Con eso armamos el recorrido hasta la consulta."],
 ["Fotos de un trabajo","Elegí un proyecto que quieras repetir. Vos nos contás qué resolviste y nosotros lo traducimos en una página que tu cliente entienda."],
 ["Una prueba con tu equipo","Antes de publicar, hacé un pedido desde el celular. Revisamos juntos si quien lo recibe tiene los datos para cotizar."]
 ],
 cases:[
  ["maguimel","Textil Maguimel","Separamos uniformes escolares y ropa de trabajo para que cada comprador llegue a las prendas que necesita y consulte por su pedido.","https://textilmaguimel.com.ar/"],
  ["bogan","Bogan Sukaldeak","Mostramos cocinas instaladas para que el cliente pueda señalar qué estilo le gusta al pedir una propuesta para su casa.","https://ideamos.ar/bogan/"],
  ["aquapuel","Aquapuel","Ordenamos los formatos de bidón para que tanto una familia como una oficina puedan elegir qué pedir.","https://ideamosestudio.github.io/aquapuel/"],
  ["grosz-training-web","Grosz Training","Quien busca entrenamiento puede comparar planes y entender el método antes de escribirle al entrenador.","https://estudioideamos.github.io/grosz-training-web/"],
  ["mayorista-2020","Mayorista 2020","Reunimos condiciones de compra y sucursales para que el cliente sepa dónde retirar antes de escribir por WhatsApp.","https://estudioideamos.github.io/mayorista-2020/"],
  ["sphere-design","Sphere Design","Un estudio de arquitectura puede comparar un render, una película y una experiencia inmersiva antes de pedir una cotización.","https://estudioideamos.github.io/sphere-design/"]
 ],
 context:"Seis negocios. Seis maneras de vender.",faq:[
 ["¿Cuánto cuesta una web para una pyme?",`En Ideamos, una página para un servicio cuesta desde ${planPrices[0].price}, una web de hasta cuatro páginas desde ${planPrices[1].price} y una tienda online desde ${planPrices[2].price}. Los precios son en pesos argentinos. Cotizamos aparte el dominio, el alojamiento y el soporte.`],
 ["¿Cuánto tarda y qué puede demorar la publicación?","El plazo depende de cuántas páginas haya que preparar y de si hay que cargar productos o conectar pagos. Antes de empezar acordamos las fechas de entrega y quién aprueba los contenidos."],
 ["¿Voy a poder cambiar precios y fotos?","Las tiendas incluyen un panel para editar productos. Si querés hacer cambios frecuentes en una web de servicios, pedinos que incluyamos la edición de esas secciones en la propuesta."],
 ["¿Me alcanza con una página para empezar?","Sí. Si ofrecés un servicio claro, podemos concentrar presentación, ejemplos y contacto en una página. Dejamos previstas las direcciones de futuras secciones."],
 ["¿Sirve si ya vendo por Instagram?","Sí. Podés compartir un enlace estable con condiciones, zonas y ejemplos, y mantener la conversación en WhatsApp o Instagram."],
 ["¿Qué pasa si ya tengo una web?","Revisamos qué páginas reciben visitas y qué consultas generan. A veces alcanza con mejorar una ficha o el formulario. Si hace falta migrar, definimos las redirecciones."]
 ],close:"¿Qué trabajo querés mostrar?",related:["seo","sistemas"]
},
{
 slug:"diseno-web-para-inmobiliarias",art:"inmobiliarias",parent:"web",title:"Diseño web",accent:"para inmobiliarias",
 description:"Sitios web para inmobiliarias en Argentina con buscador, fichas de propiedades, consultas por WhatsApp y evaluación de integración con Tokko Broker.",
 opening:"¿Cuál de los tres departamentos te gustó?",promise:"¿Qué propiedad quiere visitar?",intro:"Diseñamos tu web para que cada consulta llegue al asesor con la propiedad elegida y un horario de visita.",action:"Cotizar mi web",
 demo:"Una visita empieza en la ficha.",prompt:"Probá cómo cambia la consulta según la intención de quien entra. Ejemplos ficticios.",
 options:[
 ["Comprar","Palermo · 3 ambientes · Ref. P32","Vi el departamento con balcón de la calle Costa, referencia P32. ¿Sigue disponible? Quisiera visitarlo el sábado."],
 ["Alquilar","Caballito · 2 ambientes · Ref. C14","Me interesa la unidad C14. ¿Cuáles son las expensas actuales y qué garantías aceptan?"],
 ["Tasar","Solicitud de tasación · Villa Urquiza","Quiero vender un PH de 85 m² con patio en Villa Urquiza. ¿Podemos coordinar una tasación?"]
 ],
 method:"De la búsqueda a la visita.",steps:[
 ["Buscador y mapa","Si alguien busca dos ambientes en Palermo y abre una propiedad, al volver encuentra el mismo mapa, la misma zona y su tope de precio."],
 ["Una ficha para compartir","Fotos, plano, expensas y condiciones viajan en un solo enlace. Vos elegís si se ve la dirección exacta o la zona aproximada."],
 ["Una consulta con contexto","El asesor recibe el código de la propiedad y sabe por cuál le escriben. Si usás un CRM, revisamos qué datos podemos enviarle automáticamente."]
 ],
 cases:[["aurea-propiedades","Ideamos Propiedades","Recorré el sitio como lo haría un comprador. Elegí una zona, abrí una propiedad y fijate cómo pedir una visita.","https://estudioideamos.github.io/aurea-propiedades/"],["ideamos-inmobiliarias-app","Ideamos Inmobiliarias","En esta web te explicamos cómo funciona el sistema para tu equipo, desde la carga de propiedades hasta la gestión de consultas.","https://propiedades.ideamos.ar/"]],
 context:"Lo que ve tu cliente y cómo lo gestionás vos.",faq:[
 ["¿Cómo capto propiedades además de recibir consultas por avisos?", "Separamos la tasación del buscador. Al propietario le pedimos tipo de inmueble, barrio y un medio de contacto. El asesor acuerda la visita sin publicar la dirección exacta."],
 ["¿Qué pasa si cambia el precio en Tokko?", "Antes de lanzar, probamos una actualización de punta a punta. Acordamos cada cuánto se sincroniza, cómo se avisa un error y quién puede corregir un aviso desactualizado."],
 ["¿Se puede conectar la web a Tokko Broker?","Primero verificamos el plan, los permisos y los campos disponibles. Probamos una publicación, un cambio de precio y una baja antes de sincronizar la cartera."],
 ["¿Necesito un CRM para publicar?","Podés empezar con carga manual si tenés pocas unidades. Si ya mantenés una cartera grande en otro sistema, conviene evaluar la integración para evitar duplicar tareas."],
 ["¿Qué hacemos cuando una propiedad se vende?","Actualizamos su estado y retiramos el pedido de visita. Según la utilidad de la ficha, podemos sugerir opciones similares o retirar la página del índice."],
 ["¿Cómo presupuestan una web inmobiliaria?","Contanos cuántas propiedades activas tenés, dónde las cargás y cómo repartís las consultas. El mapa, las integraciones y la migración se detallan en la propuesta."]
 ],close:"¿Dónde cargás tus propiedades hoy?",related:["ads","ia"]
},
{
 slug:"diseno-web-para-medicos-y-clinicas",art:"salud",parent:"web",title:"Diseño web para",accent:"médicos y clínicas",
 description:"Diseño de sitios para médicos, consultorios y clínicas. Presentá profesionales, especialidades, sedes y formas de pedir turno desde el celular.",
 opening:"¿Qué necesita saber un paciente para pedir turno?",promise:"Que puedan pedir turno aunque recepción ya haya cerrado.",intro:"Ayudamos a que tus pacientes te encuentren en Google, vean si aceptás su cobertura y elijan un horario desde el celular.",action:"Consultar por mi centro",
 demo:"Un acceso distinto para cada consulta.",prompt:"Elegí un recorrido de ejemplo. Esta demostración no reserva turnos ni pide información personal.",
 options:[
 ["Primera visita","Especialidad y profesional","La persona puede leer la presentación profesional, consultar las modalidades y acceder a la agenda correspondiente."],
 ["Buscar una sede","Ubicación y horarios","Cada sede reúne mapa, indicaciones de acceso, horarios de recepción y profesionales que atienden ahí."],
 ["Cambiar un turno","Gestión de reservas","Quien ya tiene turno encuentra el canal de reprogramación de su sede sin volver a recorrer las especialidades."]
 ],
 method:"Qué necesita saber un paciente.",steps:[
 ["Quién atiende","Preparamos perfiles con formación, matrícula cuando corresponda y datos que valida el profesional responsable."],
 ["Cómo pedir turno","Podemos enlazar una agenda externa o estudiar su integración. Si la confirmación depende de recepción, el sitio lo aclara."],
 ["Qué datos pedir","En el contacto general evitamos solicitar diagnósticos, estudios o historias clínicas. Definimos con el centro el canal adecuado para información sensible."]
 ],
 cases:[["dra-vanesa-klimaszewski","Dra. Vanesa Klimaszewski","Trayectoria, atención en medicina familiar y diabetología, y acceso para coordinar una consulta.","https://doctoravanesaklima.com.ar/"],["psicoterapia-pyp","Psicoterapia P&P","El equipo explica cómo funciona la atención online en español y cómo dar el primer paso.","https://psicoterapiapyp.com/"]],
 context:"Dos formas de acercarte a tus pacientes.",faq:[
 ["¿Cómo me encuentran los pacientes de cada sede?", "Cada sede puede tener una página con dirección, mapa, especialidades y horarios reales. Contrastamos esos datos con el Perfil de Empresa de Google y vinculamos el canal de turnos correspondiente."],
 ["¿Qué datos conviene pedir para reservar?", "Para coordinar, priorizamos sede, horario y contacto. Evitamos pedir diagnósticos o estudios en formularios comerciales. Si hay que intercambiar documentación, definimos con el centro un canal adecuado."],
 ["¿Puedo seguir usando mi agenda actual?","Sí, si ofrece un enlace de reserva podemos dirigir a cada profesional a su agenda. Para mostrar disponibilidad en la web necesitamos verificar la integración con el proveedor."],
 ["¿Quién actualiza las coberturas?","Podemos habilitar la edición por sede o especialidad y acordar quién revisa los cambios. Conviene indicar cuándo el paciente debe confirmar su plan con recepción."],
 ["¿También trabajan con profesionales independientes?","Sí. Para un solo consultorio solemos priorizar presentación, prestaciones, ubicación, horarios y acceso a turnos."],
 ["¿Qué define el costo del proyecto?","El número de sedes y profesionales, la carga inicial, la agenda y los permisos de edición. Para cotizar alcanza con información institucional. No envíes datos de pacientes."]
 ],close:"¿Cómo se pide un turno en tu centro?",related:["seo","pymes"]
},
{
 slug:"desarrollo-tiendas-woocommerce",art:"woocommerce",parent:"shop",title:"Tiendas online con",accent:"WooCommerce",
 description:"Tiendas online profesionales en WooCommerce. Diseño a medida, precios mayoristas, pagos y envíos en Argentina. Evaluamos la migración desde Tiendanube.",
 opening:"¿Cómo se calcula el total de la compra?",promise:"Tu tienda, con tus reglas de venta.",intro:"Diseñamos la tienda con tu identidad y configuramos cómo cobrás y entregás. Antes de abrir, probamos una compra completa desde el celular.",action:"Cotizar WooCommerce",
 demo:"Probá el pedido difícil.",prompt:"Elegí una condición de venta para ver qué revisaríamos antes de publicar.",
 options:[
 ["Talles y colores","Remera negra · M · Última unidad","Probamos que vender la última unidad descuente solo esa combinación. Si el pago se cancela, verificamos cuándo vuelve a estar disponible."],
 ["Envío sin cargo","Cupón aplicado · Total bajo el mínimo","Acordamos si el beneficio depende del importe antes o después del cupón. Lo comprobamos con un carrito a cada lado del límite."],
 ["Retiro en local","Compra aprobada · Retiro pendiente","Revisamos que el cliente reciba la dirección correcta y un aviso separado cuando su pedido esté listo para retirar."]
 ],
 method:"Del catálogo al pedido cobrado.",steps:[
 ["Productos","Preparamos atributos, variantes, categorías y códigos de stock. Validamos una muestra antes de importar el catálogo completo."],
 ["Cobro y entrega","Evaluamos Mercado Pago, transferencias y operadores de envío según tus cuentas. Probamos pagos aprobados, rechazados y pendientes."],
 ["Mantenimiento","Definimos copias de seguridad, actualizaciones de WordPress y extensiones, responsables y pruebas de compra después de cada cambio."]
 ],
 cases:[
  ["raisa-joya-20261001","Raisa Joyas","En joyería, los detalles deciden la compra. La fotografía de cada pieza guía el recorrido por la colección.","https://ideamos.ar/raisa/"],
  ["el-pampa-hogar-20261001","El Pampa Hogar","La búsqueda de un colchón empieza en el dormitorio. Organizar la tienda por ambientes acorta el camino hasta el producto y su precio.","https://elpampahogarmuebleria.com/"],
  ["29bis","29 Bis","El sitio separa los encargos de impresión de los artículos de papelería que se pueden comprar directamente.","https://29bis.com.ar/"],
  ["editorial-argenta-20261001","Editorial Argenta","El catálogo permite explorar títulos por autor y deja un acceso distinto para quienes quieren publicar.","https://ideamos.ar/argenta/"]
 ],
 context:"Cuatro tiendas desarrolladas con WooCommerce.",faq:[
 ["¿Cómo prueban un pago que queda pendiente?", "Armamos un pedido de prueba y revisamos el estado en WooCommerce, la reserva de stock y el correo que recibe el comprador. También comprobamos que una confirmación repetida no duplique el pedido."],
 ["¿Puedo ofrecer retiro y envío en la misma tienda?", "Sí. Definimos sucursales, códigos postales y condiciones para el envío gratis. Si el despacho depende del peso o el volumen, necesitamos esos datos en cada ficha para calcular la tarifa."],
 ["¿Cuánto cuesta mantener WooCommerce?","El presupuesto distingue desarrollo, hosting, dominio, licencias y mantenimiento. Los cargos de pasarelas y operadores dependen de los proveedores que elijas."],
 ["¿Puedo pasar de Tiendanube a WooCommerce?","Sí. Revisamos qué podés exportar y probamos la migración con una muestra de productos, variantes y fotos. Planificamos las redirecciones para conservar los enlaces. Evaluamos cuentas e historial de pedidos por separado."],
 ["¿Puedo facturar desde mi sistema actual?","Depende del conector o la API. Verificamos cómo se informa un pago, qué ocurre con las devoluciones y quién mantiene la integración."],
 ["¿Voy a poder cargar productos?","Sí. Acordamos los permisos y practicamos con un producto real, desde las fotos y los atributos hasta la publicación."]
 ],close:"¿Qué pedido te cuesta resolver online?",related:["sistemas","ads"]
},
{
 slug:"agencia-google-ads",art:"ads",parent:"marketing",title:"Agencia de",accent:"Google Ads",
 description:"Gestión de campañas de Google Ads en Argentina. Revisamos búsquedas, anuncios, páginas de destino y costo por consulta calificada junto con ventas.",
 opening:"¿Cuánto te cuesta conseguir una consulta?",promise:"¿Quién pasa por la puerta de tu negocio?",intro:"Podés tener una gran web y que nadie la encuentre. Hacemos que tu anuncio aparezca cuando alguien busca lo que vendés en tu zona y medimos qué consultas terminan en ventas.",action:"Revisar mis campañas",
 demo:"¿Pagarías por este clic?",prompt:"Imaginá que instalás aberturas a medida en Rosario. Probá tres búsquedas antes de definir una campaña.",
 options:[
 ["Pedir precio","“cotizar ventanas de aluminio Rosario”","La búsqueda coincide con la oferta y la zona. Llevaríamos el anuncio a una página que explique instalación, medidas y cómo pedir presupuesto."],
 ["Reparar","“arreglo de persianas Rosario”","Si la empresa solo instala aberturas nuevas, conviene revisar esos términos y excluir las búsquedas de reparación que no puede atender."],
 ["Aprender","“curso de carpintería de aluminio”","La intención es formativa. Evaluaríamos una palabra negativa para cuidar el presupuesto de captación."]
 ],
 method:"Del clic a la consulta.",steps:[
 ["Demanda real","Analizamos términos de búsqueda, ubicaciones y horarios. Separamos servicios cuando tienen márgenes o públicos diferentes."],
 ["Anuncio y destino","El anuncio promete algo concreto. Revisamos que la página responda a esa promesa y facilite la consulta en celular."],
 ["Costo por oportunidad","Dividimos la inversión publicitaria por los contactos que cumplen el criterio acordado con ventas. Mostramos aparte honorarios y otros costos."]
 ],
 cases:[
  ["ideamos-google-ads-brief","Brief Google Ads","El formulario que usamos para definir la oferta, las zonas y el público antes de preparar anuncios.","https://ads.ideamos.com.ar/"],
  ["frosz-complete","Frosz × Gelato Fit","Ejemplo de destino para una búsqueda de producto. Después de elegir un sabor de gelato, el visitante puede averiguar dónde comprarlo.","https://frosz.com.ar/"]
 ],
 context:"Del armado de la campaña a la página de destino.",faq:[
 ["¿Qué diferencia hay entre pauta y honorarios?", "La pauta paga el espacio publicitario en Google. Los honorarios cubren tareas como configurar la cuenta, preparar anuncios y revisar conversiones. En la propuesta separamos esos importes y los cambios que necesite la web."],
 ["¿Cómo saben qué anuncios generan presupuestos?", "Acordamos con ventas qué califica como oportunidad. Si el sistema y los permisos lo permiten, asociamos cada contacto con su origen y verificamos cuántos avanzaron a presupuesto."],
 ["¿Cuánto tengo que invertir en Google Ads?","Revisamos demanda, zona, competencia y valor de una venta antes de proponer una prueba. El presupuesto de medios se separa de los honorarios de gestión."],
 ["¿Pueden revisar una cuenta que ya está activa?","Sí. Pedimos acceso mediante invitación, revisamos la medición y señalamos qué conservaríamos y qué ajustaríamos. No compartas contraseñas."],
 ["¿Un clic en WhatsApp cuenta como venta?","Solo indica intención de contacto. Para conocer la calidad de una campaña hay que contrastar los clics con conversaciones, propuestas y ventas registradas."],
 ["¿Necesito una landing nueva?","Si la página actual responde a la búsqueda, carga bien y permite medir la consulta, podemos empezar ahí. Una página específica tiene sentido cuando la oferta se pierde entre otros servicios."]
 ],close:"¿Qué servicio querés vender y en qué zona?",related:["seo","pymes"]
},
{
 slug:"agencia-posicionamiento-seo",art:"seo",parent:"seo",title:"Agencia de",accent:"posicionamiento SEO",
 description:"¿Te encuentran cuando buscan lo que vendés? Revisamos tu posicionamiento web en Google. Elegí una auditoría SEO o un plan mensual para tu empresa.",
 opening:"¿Qué escribe tu cliente antes de saber tu nombre?",promise:"Que te encuentren antes de conocer tu marca.",intro:"El SEO consiste en mejorar tu web para que aparezca más arriba en Google cuando alguien busca lo que ofrecés, sin pagar por cada clic.",action:"Pedir una revisión SEO",
 demo:"Tres búsquedas, tres destinos.",prompt:"Elegí qué está buscando el comprador de una fábrica. Mirá qué página conviene mostrarle.",
 options:[
 ["Un proveedor","“fabricante de rodillos transportadores”","Una página de categoría puede explicar qué líneas fabrica la empresa, qué aplicaciones cubre y cómo elegir entre ellas."],
 ["Una medida","“rodillo galvanizado de 600 mm”","Una ficha con medidas, material, compatibilidad y pedido de precio responde mejor que una portada genérica. Primero confirmamos que el modelo exista."],
 ["Una solución","“cómo elegir un rodillo para zona húmeda”","Una guía técnica revisada por el fabricante puede explicar los criterios de selección y enlazar los modelos compatibles."]
 ],
 method:"Dónde se pierden las visitas.",steps:[
 ["Auditoría técnica","Revisamos rastreo, indexación, enlaces internos, duplicados y experiencia móvil. Documentamos qué corregir, dónde y cómo verificarlo."],
 ["Contenido y arquitectura","Cruzamos las consultas de Search Console con lo que escucha ventas. Si una página ya responde a la búsqueda, la mejoramos antes de abrir otra."],
 ["Seguimiento","Comparamos clics orgánicos y contactos por página de entrada. Separamos búsquedas de marca y de servicio para entender de dónde viene el cambio."]
 ],
 cases:[
  ["byte-conectividad","Byte Conectividad","Quien busca internet para su casa necesita comprobar la cobertura. Quien contrata para una empresa busca los servicios corporativos.","https://estudioideamos.github.io/byte-conectividad/"],
  ["vatten","Vatten","Calderas, ósmosis y efluentes responden a búsquedas técnicas distintas. La navegación separa cada necesidad de tratamiento.","https://ideamosestudio.github.io/vatten/"]
 ],
 context:"Cómo organizamos el contenido según la búsqueda.",faq:[
 ["¿Cómo saben si dos páginas compiten por la misma búsqueda?", "En Search Console cruzamos consultas y URLs. Si dos páginas alternan para la misma intención, revisamos enlaces, contenido y conversiones antes de decidir si conviene diferenciarlas o unificarlas."],
 ["¿Qué ayuda a aparecer en búsquedas locales?", "Publicar servicios y zonas reales, mantener coherentes los horarios y el teléfono, y mostrar trabajos de la zona. Evitamos repetir el mismo texto en decenas de páginas cambiando el barrio."],
 ["¿Cuánto tarda el SEO en generar consultas?","Depende del punto de partida, la demanda y la competencia. Primero verificamos que Google pueda descubrir las páginas. Después observamos impresiones, clics y contactos durante períodos comparables."],
 ["¿Trabajan el SEO para búsquedas con inteligencia artificial?","Hacemos explícitos servicios, cobertura, fuentes y casos, y revisamos que el contenido se pueda rastrear. Ningún marcado garantiza aparecer en una respuesta generada."],
 ["¿Qué incluye una propuesta mensual?","Definimos qué ajustes técnicos, contenidos y mediciones entran en cada etapa. El alcance indica quién implementa los cambios y qué necesita aprobación de tu equipo."],
 ["¿Pueden garantizar el primer puesto?","Las posiciones varían según la búsqueda, ubicación y competencia. Acordamos entregables verificables y revisamos el impacto en las consultas que tu empresa puede atender."]
 ],close:"¿Por qué búsqueda querés que te encuentren?",related:["ads","inmobiliarias"]
},
{
 slug:"desarrollo-de-sistemas-a-medida",art:"sistemas",parent:"web",title:"Desarrollo de",accent:"sistemas a medida",
 description:"Desarrollamos software a medida para cotizar, controlar stock y seguir pedidos. Evaluamos cómo integrarlo con los sistemas que ya usa tu empresa.",
 opening:"¿Cuántas veces cargan el mismo pedido?",promise:"Un pedido, una sola carga.",intro:"Conectamos ventas, stock y despacho para que tu equipo cotice con datos actuales y siga cada entrega sin cruzar planillas.",action:"Evaluar mi proceso",
 demo:"Un pedido cambia de manos.",prompt:"Recorré una orden de impresión de ejemplo. Cada área ve la información que necesita para avanzar.",
 options:[
 ["Ventas","Orden 184 · Pendiente de aprobación","El vendedor carga cantidad, papel y plazo. El sistema conserva la versión del presupuesto que recibió el cliente."],
 ["Producción","Orden 184 · Archivo confirmado","Con el presupuesto aprobado, el taller recibe el archivo validado, las especificaciones y la fecha de entrega."],
 ["Administración","Orden 184 · Lista para facturar","Administración consulta el importe aprobado y la entrega. Si existe una conexión con facturación, se registra el comprobante asociado."]
 ],
 method:"La primera prueba, con tu equipo.",steps:[
 ["Circuito y excepciones","Probamos un pedido normal y otro que se cancela o cambia. Identificamos qué pasos pueden resolverse en tus herramientas actuales."],
 ["Roles y permisos","Definimos quién puede ver, editar y aprobar. Acordamos qué cambios deben quedar registrados y qué información se puede exportar."],
 ["Puesta en marcha","Probamos con datos de ejemplo, validamos con usuarios de cada área y planificamos la migración, los respaldos y el soporte."]
 ],
 cases:[["29bis-cotizador","Cotizador de 29 Bis","La elección de formato, papel y cantidad prepara el pedido de impresión con su archivo y cálculo de precio.","https://cotizador.29bis.com.ar/"],["exelsia-sistema","Exelsia","La plataforma reúne clientes, operaciones de comercio exterior y documentación con acceso por cuenta.","https://exelsia-sistema.vercel.app/"]],
 context:"Dos empresas que necesitaban sistemas distintos.",faq:[
 ["¿Podemos migrar los datos de nuestras planillas?", "Probamos una muestra sin datos sensibles. Definimos cómo resolver clientes duplicados, códigos vacíos y fechas ambiguas. Antes del cambio comparamos registros y totales, y acordamos cómo volver atrás."],
 ["¿Puedo limitar quién ve costos y quién aprueba pedidos?", "Sí. Armamos una matriz de permisos por rol y probamos con cuentas separadas. Un operario puede ver cantidades y fechas sin acceder al margen comercial."],
 ["¿Cuándo conviene un sistema a medida?","Cuando la operación depende de reglas propias y adaptar una herramienta estándar obliga a repetir tareas o perder información. Antes de desarrollar comparamos las alternativas."],
 ["¿Se puede integrar con mi ERP?","Necesitamos conocer su versión, permisos y documentación. Si no hay una API disponible, evaluamos intercambios de archivos y controles de duplicados."],
 ["¿Qué define el costo y el plazo?","Cantidad de circuitos, roles, integraciones y datos históricos. Cotizamos una primera etapa con condiciones de aceptación y dejamos las funciones restantes identificadas."],
 ["¿Qué pasa con el código y los datos?","Antes de empezar acordamos por escrito titularidad, licencias, accesos, alojamiento, exportación y mantenimiento. También definimos cómo recuperar una copia ante una falla."]
 ],close:"¿Qué dato tiene que cargar dos veces tu equipo?",related:["ia","woocommerce"]
},
{
 slug:"automatizacion-de-procesos-con-ia",art:"ia",parent:"marketing",title:"Automatización de",accent:"procesos con IA",
 description:"Automatización de procesos con inteligencia artificial para empresas. Evaluamos consultas, extracción de datos y borradores con revisión humana y pruebas piloto.",
 opening:"De un mensaje suelto a un pedido que se puede revisar.",promise:"¿Tu equipo todavía copia pedidos a mano?",intro:"Convertimos correos en borradores de pedidos. La IA marca los datos que faltan y tu equipo confirma antes de cargar.",action:"Proponer una tarea",
 demo:"¿Qué datos faltan para cotizar el pedido?",prompt:"“Necesito 80 cajas para el viernes. ¿Llegan a Tigre?” Recorré un ejemplo preparado, sin conexión a un modelo de IA.",
 options:[
 ["Extraer","80 cajas · Tigre · Entrega el viernes","El borrador separa cantidad, producto y destino. La fecha exacta queda pendiente porque el mensaje solo dice viernes."],
 ["Validar","Faltan medidas, fecha y código postal","Las reglas del negocio frenan la cotización hasta identificar la caja, comprobar la entrega y consultar disponibilidad."],
 ["Responder","Borrador para revisar","¿Qué medidas tienen las cajas? Pasame el código postal y la fecha exacta para que podamos confirmar stock y envío. Una persona revisa el mensaje antes de enviarlo."]
 ],
 method:"Cuándo conviene automatizar.",steps:[
 ["Elegimos una tarea","Si una regla fija resuelve el problema, usamos esa regla. Evaluamos IA cuando hay textos libres, documentos variables o consultas difíciles de clasificar."],
 ["Probamos con ejemplos","Usamos muestras anonimizadas y acordamos qué errores serían críticos. Definimos permisos, proveedor, costos de uso y conservación de datos antes de conectar sistemas."],
 ["Medimos la mejora","Comparamos el tiempo por tarea, las correcciones y los casos que requieren intervención. Si el piloto falla, el equipo conserva su circuito manual."]
 ],
 cases:[
  ["ivess-reggieri-pedidos-demo","Ivess Reggieri","Un alta y un pedido requieren datos distintos. Separar ambos recorridos permite definir qué información revisar en cada caso.","https://app.ivessreggieri.com.ar/"],
  ["app-form-ecommerce-ideamos","Brief Ecommerce","Antes de redactar una propuesta, el formulario reúne los requisitos de la tienda. Es un punto de partida para evaluar qué tareas automatizar.","https://tienda.ideamos.com.ar/"]
 ],
 context:"Dos procesos para evaluar antes de sumar IA.",faq:[
 ["¿Qué datos se comparten con el proveedor de IA?", "Antes del piloto identificamos qué campos son necesarios, cuáles se pueden ocultar y qué condiciones de retención ofrece el proveedor. Arrancamos con ejemplos ficticios o anonimizados."],
 ["¿Cuándo alcanza con una automatización sin IA?", "Si el dato tiene un formato estable y la decisión sigue una regla exacta, suele alcanzar con una integración convencional. Reservamos la IA para interpretar texto variable y dejamos cálculos y autorizaciones en reglas verificables."],
 ["¿Por dónde empiezo si nunca usé IA?","Elegí una tarea frecuente y describí quién la hace, qué recibe y qué entrega. Para conversar alcanza un ejemplo inventado, sin información privada."],
 ["¿La IA puede contestar sola a mis clientes?","En una primera prueba proponemos borradores sujetos a revisión. Precios, compromisos y excepciones necesitan reglas, autorizaciones y un responsable definido."],
 ["¿Cómo se calcula el costo?","Separamos diseño del circuito, integración y pruebas de los cargos por uso del modelo y otras herramientas. El volumen mensual y el tamaño de los documentos influyen en el gasto."],
 ["¿Qué pasa si interpreta mal un pedido?","Validamos los campos obligatorios y derivamos casos ambiguos. Antes de ampliar el uso revisamos errores con ejemplos representativos y acordamos cuándo detener el proceso."]
 ],close:"¿Qué tarea repetís todos los días?",related:["sistemas","pymes"]
}
];
