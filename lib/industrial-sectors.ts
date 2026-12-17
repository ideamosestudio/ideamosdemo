export const sectorPath = (slug: string) => `/diseno-web-industrial/${slug}/` as const;

export const sectors = [
  {
    slug:"metalurgicas", name:"Metalúrgicas", title:"metalúrgicas", project:"almat", guide:3,
    lead:"Diseñamos tu web para recibir pedidos con material, espesor, cantidad y terminación. Así el taller puede evaluar el lote desde el primer mensaje.",
    question:"¿Pueden hacer esta pieza?",
    steps:[
      ["Proceso", "Separamos corte, plegado y mecanizado según lo que hace tu planta. Para cada proceso mostramos una pieza terminada, los materiales y los límites de trabajo que valide tu equipo."],
      ["Serie", "Un prototipo y una reposición mensual requieren datos distintos. El pedido distingue la cantidad inicial del volumen previsto y deja lugar para indicar la terminación."],
      ["Plano", "Si el archivo es confidencial, el formulario permite pedir primero un acuerdo de confidencialidad. El intercambio se coordina luego por el canal privado que defina tu empresa."]
    ],
    example:"Necesito cotizar 80 soportes de acero inoxidable de 3 mm, cortados y plegados. Tengo el plano. ¿Con quién coordino el envío?",
    reference:"En ALMAT organizamos las aberturas por sistema y aplicación. Esa lógica de fabricación a medida sirve para que un comprador identifique primero el proceso y después detalle su pieza.",
    faq:"¿Hace falta publicar todas las tolerancias?", answer:"Podés indicar rangos orientativos por material y aclarar cuándo la geometría exige revisar el plano. Ingeniería valida qué información puede hacerse pública."
  },
  {
    slug:"constructoras", name:"Constructoras", title:"constructoras", project:"redmix", guide:1,
    lead:"Armamos un portfolio de obras con ubicación, escala y alcance de tu trabajo para que quien prepara una licitación encuentre antecedentes relevantes.",
    question:"¿Ya hicieron una obra como la nuestra?",
    steps:[
      ["Tipo de obra","Organizamos naves, ampliaciones y obras civiles por uso y escala. Quien busca ampliar una planta en marcha puede encontrar antecedentes con esa restricción."],
      ["Alcance","En cada obra distinguimos proyecto, dirección y ejecución. Una secuencia de fotos con epígrafes explica qué recibió el equipo, qué resolvió y qué entregó."],
      ["Licitación","Separamos las invitaciones a cotizar de los pedidos particulares. Pedimos localidad, superficie estimada, etapa y fecha límite para que el responsable evalúe la oportunidad."]
    ],
    example:"Licitamos la ampliación de una nave de 2.400 m² en Pilar. La planta sigue operativa. ¿Pueden visitar el predio antes del cierre de ofertas?",
    reference:"Para Redmix, proveedor de obra, distinguimos hormigón, traslado y bombeo. En una constructora aplicamos ese mismo criterio para explicar qué incluye cada contrato.",
    faq:"¿Qué mostramos si el cliente exige reserva?", answer:"Con autorización, podemos describir la tipología, el desafío y la intervención sin identificar la ubicación ni al comitente. Las imágenes y cifras se validan antes de publicar."
  },
  {
    slug:"fabricantes-de-maquinaria", name:"Maquinaria", title:"fabricantes de maquinaria", project:"krk-latinoamericana", guide:3,
    lead:"Desarrollamos un catálogo para comparar equipos por capacidad y pedir repuestos por modelo y número de serie. Cada consulta llega al área que corresponde.",
    question:"¿Equipo nuevo o repuesto?",
    steps:[
      ["Selección","Partimos del trabajo que hay que resolver. Para una cinta, por ejemplo, importa qué material transporta, cuánto mueve por hora y qué espacio tiene disponible la planta."],
      ["Comparación","Diseñamos tablas con las mismas unidades para cada modelo. Identificamos qué valores dependen de la configuración y vinculamos la ficha técnica vigente."],
      ["Posventa","Quien ya usa el equipo entra por modelo o número de serie. Mostramos dónde encontrar la placa y enviamos la consulta al área de repuestos."]
    ],
    example:"Queremos transportar 40 toneladas de cereal por hora en un tramo de 18 metros. ¿Qué modelos conviene comparar para esta instalación?",
    reference:"KRK ofrece componentes y soluciones de transporte de materiales. El menú bilingüe permite pasar de una familia de equipos a un proyecto completo sin mezclar la búsqueda con la de repuestos.",
    faq:"¿Podemos empezar con una sola línea?", answer:"Sí. Armamos una ficha modelo con ingeniería y la probamos con ventas y posventa. Una vez acordados los campos, extendemos la estructura al resto del catálogo."
  },
  {
    slug:"empresas-de-ingenieria", name:"Ingeniería", title:"empresas de ingeniería", project:"mr-ingenieria-estructural", guide:2,
    lead:"Presentamos los proyectos de tu estudio con planos, decisiones de cálculo y entregables. El cliente puede identificar qué parte de su obra te puede encargar.",
    question:"¿Qué va a entregar el estudio?",
    steps:[
      ["Especialidad","Diferenciamos anteproyecto, cálculo, revisión y documentación ejecutiva. Cada servicio aclara qué insumos necesita el estudio y en qué etapa conviene convocarlo."],
      ["Decisión técnica","Elegimos un desafío por proyecto. Explicamos la restricción inicial, las alternativas consideradas y la solución adoptada con imágenes que tu equipo pueda compartir."],
      ["Entregables","Detallamos si el alcance incluye memorias, planos, modelos o asistencia en obra. La consulta pide disciplina, ubicación, etapa y formatos requeridos."]
    ],
    example:"Tenemos el anteproyecto de una estructura metálica en Rosario. Necesitamos cálculo y planos ejecutivos. ¿Qué documentación revisan para estimar honorarios?",
    reference:"En MR Ingeniería Estructural combinamos obras de hormigón y metal con la descripción de los servicios. Así, el visitante puede contrastar un antecedente con el entregable que necesita.",
    faq:"¿Quién escribe los textos técnicos?", answer:"Entrevistamos al responsable del proyecto y redactamos una primera versión. El estudio revisa términos, atribuciones y datos sensibles antes de aprobarla."
  },
  {
    slug:"proveedores-industriales", name:"Proveedores industriales", title:"proveedores industriales", project:"cylsa", guide:4,
    lead:"Diseñamos catálogos con búsqueda por código y pedidos de varias referencias. Tu equipo recibe cantidades y unidades de venta para preparar el presupuesto.",
    question:"¿Tienen esta referencia o una equivalente?",
    steps:[
      ["Búsqueda","Reunimos códigos propios, nombres comerciales y medidas en una misma ficha. Probamos búsquedas con y sin guiones para que un código copiado de una orden de compra funcione."],
      ["Alternativas","Si falta una variante, mostramos qué atributos comparar. Dejamos la confirmación de equivalencias en manos de tu equipo técnico antes de ofrecer un reemplazo."],
      ["Reposición","El comprador arma una lista con cantidades y destino. Si hay precios por cuenta, definimos qué puede consultar en público y qué requiere identificación."]
    ],
    example:"Necesito 12 cubiertas para transporte, medida 295/80 R22.5, con entrega en Neuquén. ¿Qué alternativas tienen y en qué plazo?",
    reference:"En CYL organizamos las cubiertas en cuatro líneas por uso. Un responsable de flota puede empezar por transporte y llegar al producto aun sin conocer el código del fabricante.",
    faq:"¿Conviene mostrar stock en la web?", answer:"Depende de la frecuencia de actualización y de cómo se reservan las unidades. Si el dato puede quedar desactualizado, ofrecemos confirmar disponibilidad al cotizar."
  },
  {
    slug:"logistica", name:"Logística", title:"empresas de logística", project:"calltruck-web", guide:0,
    lead:"Mostramos tus rutas y zonas de cobertura en la web. El cliente puede pedir una tarifa con origen, destino, fecha y medidas de la carga.",
    question:"¿Qué carga hay que mover y cuándo?",
    steps:[
      ["Servicio","Separamos transporte, distribución y almacenamiento. Un viaje tiene origen y destino. Para reservar espacio en depósito, importan las posiciones, la rotación y el tiempo de permanencia."],
      ["Cobertura","Presentamos corredores habituales y condiciones de retiro. Aclaramos si una localidad tiene salidas programadas o si la disponibilidad se confirma al recibir el pedido."],
      ["Cotización","El formulario adapta las preguntas al servicio. Para un traslado pide bultos, peso, dimensiones y ventanas horarias. Para una operación recurrente suma frecuencia y puntos de entrega."]
    ],
    example:"Retiramos ocho pallets en Moreno todos los martes y entregamos en tres puntos de CABA. ¿Pueden cotizar la distribución mensual?",
    reference:"En Calltruck dividimos el ingreso entre traslados particulares, logística para empresas y almacenamiento. Cada visitante puede empezar por la operación que necesita resolver.",
    faq:"¿La web puede calcular el flete?", answer:"Sí, si las reglas de tarifa, cobertura y adicionales están definidas. Para cargas especiales conviene reunir los datos y derivar el pedido a operaciones antes de confirmar el precio."
  }
];
