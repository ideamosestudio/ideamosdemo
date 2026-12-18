import type {BlogPost} from "./blog";
import {planPrices} from "./plan-prices";
import {solutions} from "./solutions";

function guide(art:string,slug:string,image:string,imageAlt:string,title:string,description:string,intro:string,body:string,source?:BlogPost["source"]):BlogPost{
 const category=art==="woocommerce"?"tiendas-online":"diseno-web-profesional";
 const service=solutions.find(s=>s.art===art)!;
 return {category,slug:category+"/"+slug,publishedAt:"2026-12-17",image:`/media/blog/${image}.webp`,imageAlt,title,description,intro,source,
 service:{slug:service.slug,label:service.title+" "+service.accent},
 sections:body.trim().split("\n\n").map(block=>{
 const [title,...paragraphs]=block.split("\n");
 return {title,paragraphs};
 })};
}

export const serviceArticles=[
guide("woocommerce","cuanto-cuesta-woocommerce-argentina","costo-woo","Carrito naranja con dos cajas","Cuánto cuesta una tienda WooCommerce en Argentina","Precios de referencia de Ideamos en pesos, gastos que se repiten y una cuenta práctica para saber cuántos pedidos cubren la inversión.",`En Ideamos, las tiendas de hasta diez categorías parten de ${planPrices[2].price} ARS y las de hasta cuarenta, de ${planPrices[3].price} ARS. Para cotizar WooCommerce revisamos también variantes, pagos, envíos y stock.`,
`Dos referencias para empezar la cuenta
Al publicar esta guía, en Ideamos mostramos dos referencias de tienda en pesos argentinos. El plan base de hasta diez categorías figura a ${planPrices[2].price} y el plan pyme de hasta cuarenta categorías a ${planPrices[3].price}. Son referencias generales de la agencia. Antes de usarlas para presupuestar una implementación en WooCommerce, confirmá alcance, impuestos y vigencia por escrito.
Una categoría puede tener cinco piezas únicas o trescientos artículos con stock propio. Para comparar dos propuestas, enviá el mismo archivo y marcá quién se ocupa de completar fotos y atributos. Pedí que identifiquen las tareas que quedan a cargo de tu equipo.

El costo que se esconde en las variantes
Tomemos una colección de seis modelos de zapatillas con tres colores y ocho talles. Si se venden todas las combinaciones, son hasta 144 variantes. Para vender el último par disponible en el local y en la web hace falta decidir qué sistema descuenta el stock y cuándo lo comunica.
Elegí una variante agotada, otra en oferta y una con retiro exclusivo. Pedí ver cómo se cargan las tres. Si el operador necesita corregir cada precio en dos lugares, sumá esas horas al costo mensual antes de decidir si vale la pena integrar tu sistema.

Qué vuelve a aparecer en la factura
Anotá dominio, alojamiento, mantenimiento, renovaciones de extensiones y soporte. Separá los importes anuales de los mensuales y registrá en qué moneda se paga cada uno. Aparte quedan los costos por operación, como el cobro en cuotas o la parte del envío que absorbe el comercio.
Para revisar el primer año, sumá el desarrollo, las doce mensualidades y las renovaciones que efectivamente vencen en ese período. Si un servicio incluye alojamiento durante los primeros meses, descontá ese tramo para evitar contarlo dos veces.

Cuántas ventas justifican abrir la tienda
Supongamos una inversión inicial de $600.000 y un margen de $15.000 por pedido después de costos variables. Necesitás cuarenta ventas adicionales para cubrir el desarrollo. Si además gastás $60.000 mensuales y querés recuperar todo en seis meses, la cuenta sube a 64 ventas en ese período, unas once por mes.
Repetí el cálculo con los productos que más salen, con devoluciones y con un mes flojo. Si muchos compradores actuales simplemente cambian de canal, contá solamente el margen adicional que aporta el cambio. La calculadora de la tienda te permite probarlo pedido por pedido.`),
guide("ads","cuanto-invertir-google-ads","pauta","Dardo naranja en una diana metálica","Cuánto invertir en Google Ads para conseguir clientes","Calculá un límite por clic a partir del margen, la calidad de las consultas y la tasa de cierre. Ejemplo en pesos para una empresa de servicios.","Una empresa de instalaciones puede pagar más por un clic que otra y terminar ganando más. La diferencia está en cuántas visitas puede atender y cuánto le queda de cada trabajo.",
`Empezá por una factura que ya cobraste
Elegí una instalación habitual. Descontá los materiales, el traslado, las horas de trabajo y cualquier comisión que solo exista cuando cerrás la venta. Imaginemos que quedan $120.000. Si querés conservar $70.000 para estructura y ganancia, te quedan hasta $50.000 para conseguir ese cliente.
Si pagás honorarios de gestión y producción de anuncios, descontá también la parte que corresponde a cada venta. Para simplificar, el ejemplo que sigue supone que esos gastos ya están cubiertos. Todas las cifras son ilustrativas y se expresan en pesos argentinos.

Del cierre al costo por clic
Revisá presupuestos de un período que ya tenga tiempo de madurar. Si de cada cinco consultas aptas cerrás una, cada consulta apta puede costarte hasta $10.000. Si solo la mitad de los mensajes cumple tus requisitos, el límite por mensaje baja a $5.000.
Ahora mirá la página de destino. Si de cada cien clics recibís ocho mensajes, el límite teórico por clic es $400. Con esos supuestos, doscientas cincuenta visitas generarían veinte contactos, diez oportunidades y dos ventas en promedio. Una inversión de $100.000 agotaría el margen previsto para captación.

Qué hacer si el clic cuesta el doble
Antes de aumentar la inversión, leé las búsquedas que activaron los anuncios. Si aparecen pedidos de repuestos cuando vendés instalaciones completas, revisá las exclusiones. Si predominan consultas de barrios que quedan fuera de la ruta, corregí la segmentación y aclará la zona en la página.
Si el tráfico es pertinente, pedí a ventas que revise los últimos mensajes. Una foto del equipo o una pregunta sobre la potencia pueden ahorrar varios intercambios. Probá un cambio por vez y registrá desde qué día empezó a funcionar.

Cómo decidir el próximo presupuesto
Tomá las consultas de una misma semana y seguí cada una hasta que tenga un resultado. Separá duplicados, presupuestos en curso, trabajos rechazados y facturas cobradas. Compará ese grupo con otro de la misma duración y con un tiempo parecido para cerrar ventas.
Si el volumen es chico, una sola operación puede cambiar mucho el promedio. Mantené un límite de prueba que puedas sostener aunque no cierres ninguna y acordá una fecha de revisión con ventas. La capacidad del equipo para responder también pone un techo a la inversión.`,{label:"Google Ads · Acerca del seguimiento de conversiones",url:"https://support.google.com/google-ads/answer/1722022?hl=es"}),
guide("woocommerce","woocommerce-vs-tiendanube","comparar-tiendas","Dos vidrieras en miniatura con toldos de distinto color","WooCommerce o Tiendanube para tu negocio","Probá cinco pedidos, compará el costo anual y revisá qué datos podés llevarte antes de elegir entre WooCommerce y Tiendanube.","En Ideamos desarrollamos tiendas profesionales en WooCommerce. No armamos tiendas en Tiendanube. Para comparar las dos opciones, pensá en el último pedido que tuviste que resolver a mano.",
`Cinco compras para probar antes de elegir
Prepará un carrito con dos talles del mismo modelo, otro con un cupón y un tercero con un producto agotado. Sumá una compra con retiro en sucursal y otra con envío a una localidad alejada. Usá el mismo catálogo, códigos postales y condiciones de venta en ambas pruebas.
En cada pedido, anotá qué pudo resolver el comprador y qué tuvo que hacer alguien del negocio. Un envío que queda a convenir puede ser razonable para un sillón a medida y un problema para una tienda que promete entrega inmediata de accesorios.

Quién mantiene la tienda abierta
Tiendanube ofrece una plataforma alojada. Verificá si el plan y las aplicaciones disponibles cubren los pagos, la facturación y las entregas de tu operación. Para un equipo chico que quiere ocuparse principalmente del catálogo, esa distribución de tareas puede resultar cómoda.
En WooCommerce podés elegir el alojamiento y adaptar el funcionamiento sobre WordPress. Acordá quién actualiza las extensiones, prueba el cobro después de un cambio y restaura una copia ante un problema. Si ya tenés equipo técnico, preguntale cuántas horas puede dedicar a ese trabajo.

Qué pasa con los precios especiales
Imaginá una distribuidora que vende por unidad al público y por caja a comercios. El vendedor necesita que una cuenta aprobada vea su lista, respete el mínimo de compra y pueda repetir el pedido anterior. Pedí una demostración con esas tres condiciones juntas.
Separá lo que viene incluido, lo que requiere una aplicación y lo que exige desarrollo. Si una alternativa cumple las reglas mediante un proceso manual, medí cuánto tarda la corrección de cada pedido y multiplicalo por la cantidad de pedidos mayoristas del mes.

La cuenta anual y la salida
Armá dos columnas con inversión inicial, abonos, soporte, extensiones y comisiones según el medio de pago. Usá el mismo volumen de ventas y contemplá devoluciones. Anotá la fecha y la moneda de cada tarifa porque los planes y acuerdos comerciales pueden cambiar.
Antes de firmar, pedí una exportación de prueba. Abrí el archivo y buscá el código de una variante, sus imágenes y su relación con la categoría. Verificá también quién controla el dominio y cómo se conservarían los enlaces si algún día cambiás de plataforma. Ese ejercicio permite detectar costos de migración mientras todavía tenés margen para negociar.`),
guide("seo","como-aparecer-en-chatgpt","busqueda-ia","Lupa sobre una burbuja de conversación","Cómo aparecer en ChatGPT cuando buscan tus servicios","Guía para revisar si tu web responde preguntas comerciales, permite el rastreo y ofrece información verificable a buscadores y asistentes de IA.","Probá pedirle a un asistente tres empresas que instalen cámaras de frío en tu ciudad. Después abrí las fuentes. ¿Qué pudo comprobar sobre las zonas, las instalaciones y el servicio técnico de cada proveedor?",
`Separá la pregunta de la respuesta
Anotá cinco preguntas que hayan llegado a ventas antes de que el comprador conociera tu marca. Conservá los detalles que cambian la decisión, como el barrio, el tamaño del equipo o la necesidad de atención fuera de horario. Sacá nombres y datos personales.
Buscá la respuesta en tu propia web desde el celular. Si para saber si atendés en una localidad hay que abrir un catálogo y escribirle a un asesor, acabás de encontrar un tema para mejorar. Publicá los límites de cobertura y explicá qué pasa con los pedidos fuera de zona.

Escribí algo que otra persona pueda comprobar
En una página sobre cámaras de frío, una instalación terminada aporta información concreta. Explicá el tipo de comercio, cuánto espacio había, qué mercadería necesitaba conservar y por qué el equipo eligió esa configuración. Si algún dato es confidencial, trabajá con rangos autorizados.
Agregá una foto propia, la fecha de revisión y un enlace a la ficha del equipo cuando corresponda. Revisá que el nombre comercial, los teléfonos y la cobertura coincidan con las otras páginas del negocio. Si hay dos sucursales con prestaciones diferentes, explicá la diferencia.

Qué revisar con la persona que mantiene el sitio
Comprobá que la dirección pública cargue sin iniciar sesión y que la información principal sea legible en el HTML. Revisá la dirección canónica, los enlaces internos y las reglas del servidor. Una página accesible en tu navegador puede estar bloqueada para los rastreadores.
OpenAI documenta controles separados para OAI-SearchBot, orientado a la búsqueda, y GPTBot, utilizado para obtener contenido que puede contribuir al entrenamiento. Revisá cada permiso según tu política. Permitir el acceso para búsqueda no garantiza una cita ni una recomendación.

Cómo medir una mejora sin confundir señales
Guardá la pregunta, fecha, herramienta y fuentes que aparecen en cada prueba. Repetila con la búsqueda web habilitada cuando esté disponible. Las respuestas pueden cambiar entre sesiones. Tratá las menciones como observaciones y compará también las visitas referidas que registra tu analítica.
Preguntá a los nuevos clientes cómo te encontraron y registrá la respuesta junto al presupuesto. Algunos llegan por una recomendación y después escriben el nombre en Google. Cruzar ambas señales ayuda a entender qué contenido intervino antes del primer contacto.`,{label:"OpenAI · Rastreadores y controles para sitios web",url:"https://platform.openai.com/docs/bots"}),
guide("sistemas","cuando-desarrollar-sistema-a-medida","sistema","Módulos metálicos apilados de un servidor","Cuándo conviene desarrollar un sistema a medida","Cómo comparar planillas, integraciones y desarrollo propio con el costo de una operación real, sus permisos y una prueba de aceptación.","El comercial cambia una cantidad después de aprobar el presupuesto. En el taller ya imprimieron la orden anterior. Antes de comprar software, conviene reconstruir los veinte minutos que separaron esas dos decisiones.",
`Seguí una orden que haya salido mal
Pedí a cada área que muestre qué recibió, dónde lo anotó y a quién se lo pasó. Incluí las fotos de papeles y los mensajes que usan para avisar cambios. Dibujá una línea por cada transferencia de datos e identificá en qué punto se perdió la corrección.
Si la causa fue que nadie estaba autorizado para detener la producción, definí esa responsabilidad primero. Una pantalla nueva difícilmente arregle un desacuerdo entre áreas sobre quién puede aprobar la última versión.

Cuánto cuesta seguir igual
En un taller con 240 órdenes por mes, copiar ocho minutos de información por orden consume 32 horas mensuales. A un costo ilustrativo de $9.000 por hora, son $288.000 de capacidad ocupada. Agregá aparte materiales desperdiciados, viajes extra y notas de crédito que puedas documentar.
Las horas recuperadas tienen valor cuando podés destinarlas a otra tarea. Si la carga de trabajo es estacional, calculá dos escenarios y multiplicá cada uno por la cantidad de meses que realmente ocurre. Evitá contar la misma hora dentro del retrabajo y de la carga inicial.

Tres alternativas para el mismo taller
Si alcanza con que todos lean una versión única, probá una planilla compartida con permisos y un responsable. Si el sistema de facturación ya guarda clientes y productos, investigá si permite enviar una orden al taller y recibir su nuevo estado.
El desarrollo propio empieza a tener sentido cuando la operación requiere reglas específicas que las herramientas disponibles no pueden representar de forma razonable. Por ejemplo, una corrección de cantidad obliga a recalcular material, retirar la aprobación anterior y avisar al encargado antes de imprimir.

Cómo comprar una primera etapa pequeña
Pedí que el primer módulo permita ingresar, aprobar y corregir una orden. Acordá una prueba con dos usuarios conectados a la vez. Cuando uno modifica la cantidad, el otro debería ver el cambio y quedar impedido de aprobar una versión vencida.
Definí quién puede consultar costos, cómo se recupera una orden anulada y qué archivo se entrega si decidís cambiar de proveedor. Antes de ampliar el alcance, repetí la medición inicial durante un ciclo de trabajo comparable. Si el equipo todavía mantiene una copia paralela, investigá qué dato le falta para confiar en el sistema.`),
guide("ia","cuanto-cuesta-automatizar-con-ia","automatizar","Dos engranajes conectados por una correa naranja","Cuánto cuesta automatizar un proceso con IA","Estimá inversión inicial, consumo mensual, revisión humana y recupero con un caso de pedidos por correo y un escenario de menor volumen.","Un pedido llega escrito en el cuerpo del correo, otro en un PDF y el tercero dice «lo mismo del mes pasado». Los tres cuentan como una tarea en la planilla, pero requieren decisiones muy distintas.",
`Elegí una unidad que se pueda contar
Durante una semana, registrá cuántos pedidos entran, cuánto lleva cargarlos y qué porcentaje necesita una aclaración. Separá los minutos de trabajo de las horas que el mensaje pasa esperando una respuesta externa. Solo el primer grupo representa tiempo ocupado por el equipo.
Tomá una muestra sin nombres, direcciones ni información sensible. Incluí documentos torcidos, mensajes ambiguos y casos en los que falte una cantidad. Si todos los archivos tienen el mismo formato y reglas estables, compará primero el costo de un importador convencional.

Qué debería incluir una propuesta
La puesta en marcha puede incluir relevamiento, preparación de ejemplos, conexión con el sistema de pedidos, validaciones, capacitación y pruebas. Pedí un precio separado para el piloto y otro para llevarlo a producción. Definí de antemano qué situaciones tienen que pasar a una persona.
En el costo mensual contá consumo del modelo, lectura de documentos, alojamiento, mantenimiento y reintentos. Preguntá qué se factura si un mismo archivo falla tres veces y cómo recibirías una alerta ante un aumento inesperado de uso.

Una cuenta con números ilustrativos
Supongamos 400 pedidos por mes. Cada uno requiere diez minutos y el piloto reduce ese trabajo a cuatro minutos de revisión. Se liberan cuarenta horas. Si el seguimiento del sistema lleva otras cinco horas, quedan 35 horas disponibles. A $8.000 por hora equivalen a $280.000 de capacidad mensual.
Si la operación tecnológica cuesta $100.000 por mes, quedan $180.000 de beneficio potencial. Con una implementación hipotética de $900.000 el recupero sería de cinco meses, siempre que puedas aprovechar todo el tiempo liberado. Son supuestos para ensayar la cuenta, no precios de Ideamos.

Qué pasa si entran menos pedidos
Con doscientos pedidos se liberan veinte horas antes de supervisar. Si el seguimiento todavía lleva cinco, quedan quince horas equivalentes a $120.000. Manteniendo el costo tecnológico del ejemplo, el beneficio mensual baja a $20.000 y el recupero sube a 45 meses.
Antes de aprobar el proyecto, calculá cuánto cuesta un error de producto o moneda. Establecé qué datos requieren confirmación obligatoria, quién puede detener el proceso y cuánto tiempo se guarda cada documento. Un piloto útil tiene que mostrar también qué pedidos se negó a procesar.`),
guide("inmobiliarias","integrar-tokko-broker-con-tu-web","tokko","Maqueta de una casa con un marcador sobre un mapa","Cómo integrar Tokko Broker con la web de tu inmobiliaria","Probá altas, precios, bajas y consultas con referencia antes de publicar una integración entre tu sitio inmobiliario y Tokko Broker.","El lunes un propietario acepta bajar el precio. El martes llega una consulta con el valor anterior. Para saber dónde falló la actualización necesitás seguir una sola propiedad desde la carga hasta la pantalla del comprador.",
`Qué confirmar antes de diseñar el buscador
Consultá con el administrador de la cuenta qué acceso permite el plan, qué documentación está disponible y quién puede gestionar la integración. Definí si el sitio solo necesita leer propiedades o también debe registrar consultas en el CRM. Son dos recorridos que se prueban por separado.
Elegí tres avisos que representen tu cartera. Una venta en dólares, un alquiler con expensas y una unidad reservada suelen mostrar diferencias que un aviso perfecto esconde. Usá ejemplos autorizados y evitá compartir claves por correo o WhatsApp.

Cómo traducir los campos de una ficha
Armá una tabla con el dato original, el texto que verá el comprador y lo que debería pasar cuando el campo esté vacío. En particular, distinguí metros cubiertos de totales, ambientes de dormitorios y valor de venta de gastos mensuales.
Acordá qué ubicación podés mostrar en el mapa. Si el propietario solo acepta publicar el barrio, verificá que la dirección exacta tampoco aparezca en el título, la vista previa al compartir o el contenido público de la ficha. Revisá además el orden de la galería en un teléfono.

La prueba que conviene hacer con un asesor
Creá una publicación de prueba y registrá la hora. Comprobá que aparezca en el listado y dentro de los filtros correctos. Cambiá el precio y verificá cuándo se actualizan la ficha, las tarjetas y cualquier búsqueda guardada. Repetí el ejercicio con una baja.
Guardá el enlace antes de retirar el aviso y volvé a abrirlo desde otra ventana. El visitante debería entender que la unidad dejó de estar disponible. Si quedan alternativas parecidas, ofrecé un acceso directo a ellas y retirale a la propiedad anterior la opción de coordinar visitas.

A dónde llega la consulta
Desde el celular, elegí una unidad y prepará una solicitud. Verificá que incluya la referencia y el enlace. Si el corredor opera en varias sucursales, confirmá qué regla asigna el aviso al asesor y quién recibe las consultas cuando está ausente.
Cerrá la prueba con una interrupción simulada de la sincronización. Acordá cuánto tiempo puede mantenerse el último dato válido, quién recibe el aviso y cómo se reanuda la carga sin duplicar propiedades. Esas decisiones deberían formar parte de la propuesta antes de fijar una fecha de lanzamiento.`)
];
