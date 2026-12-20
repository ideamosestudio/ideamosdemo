export const questions = [
 {question:"¿Cuánto cuesta posicionar mi web?",
  lead:"El precio depende del tamaño de tu web y de quién haga los cambios.",
  points:[
   ["diagnostico","Qué revisamos","Cuántas páginas tenés y qué problemas hay que resolver."],
   ["texto","Qué te enviamos","Un presupuesto por escrito con las tareas y el costo."]
  ]},
 {question:"¿Cuánto tarda en dar resultados el SEO?",
  lead:"Algunos cambios se ven en días. Conseguir más consultas puede llevar meses.",
  points:[
   ["brujula","Primero","Comprobamos que Google encuentre y lea tus páginas."],
   ["medicion","Después","Medimos si llegan más visitas y consultas por los servicios que ofrecés."]
  ]},
 {question:"¿Pueden garantizarme el primer puesto?",
  lead:"No. Google decide el orden de los resultados en cada búsqueda.",
  points:[
   ["mapa","Qué puede variar","El resultado cambia según las palabras que use la persona y desde dónde busque."],
   ["precision","Qué acordamos","Qué páginas vamos a mejorar y cómo vamos a medir las consultas que generan."]
  ]},
 {question:"¿Qué diferencia hay entre SEO y Google Ads?",
  lead:"Podés usar los dos. Pagar anuncios no mejora tu posición en los resultados orgánicos.",
  points:[
   ["contenido","SEO","Mejoramos tu web para que aparezca en los resultados sin pagarle a Google por cada clic."],
   ["precision","Google Ads","Pagás por mostrar anuncios. En una campaña de búsqueda por clic, Google cobra cuando alguien hace clic."]
  ]},
 {question:"¿Pueden trabajar sobre mi página actual?",
  lead:"Sí. Podemos mejorar tu web actual sin empezar de cero.",
  points:[
   ["respaldo","Qué conservamos","Identificamos las páginas que ya te traen clientes para cuidar lo que funciona."],
   ["diagnostico","Qué ajustamos","Revisamos qué permite tu plataforma. Si hay que rehacer una parte, te explicamos por qué antes de cotizarla."]
  ]},
 {question:"¿Qué incluye el servicio?",
  lead:"Podés elegir una revisión puntual o un trabajo continuo.",
  points:[
   ["auditoria","Auditoría puntual","Recibís una lista de problemas por página, ordenados por prioridad."],
   ["calendario","Plan mensual","Hacemos las mejoras acordadas y revisamos con vos qué resultados dieron."]
  ]},
 {question:"¿Ustedes hacen los cambios en mi web o solamente me dicen qué mejorar?",
  lead:"Podemos encargarnos de los cambios o guiar a tu equipo.",
  points:[
   ["equipo","Si los hacés vos","En la auditoría te indicamos qué corregir y cómo comprobar que quedó bien."],
   ["servidor","Si los hacemos nosotros","Revisamos tu plataforma y dejamos por escrito qué vamos a implementar y qué requiere tu aprobación."]
  ]},
 {question:"¿Qué pasa si dejo de hacer SEO?",
  lead:"Las mejoras que ya publicamos quedan en tu web.",
  points:[
   ["brujula","Qué puede cambiar","Tus clientes pueden buscar de otra forma y tus competidores pueden mejorar sus páginas."],
   ["calendario","Qué conviene revisar","Que tu oferta siga actualizada y que las consultas desde Google se mantengan."]
  ]},
 {question:"¿Cómo sé si la inversión da resultado?",
  lead:"Para saber si te conviene, compará lo que te dejan las ventas con lo que invertís en SEO.",
  points:[
   ["medicion","De visitas a consultas","Comparamos períodos similares y separamos las búsquedas de tu marca de las de tus servicios."],
   ["carrito","De consultas a ventas","Con tu equipo identificamos qué consultas terminaron en ventas y cuánto margen dejaron."]
  ]},
 {question:"¿El SEO ayuda a aparecer en respuestas de IA?",
  lead:"Sí, puede ayudar. Cada asistente decide qué fuentes consulta y cita.",
  points:[
   ["texto","Qué podemos hacer","Publicar datos claros y verificables sobre tus servicios, precios y zonas de atención."],
   ["orbita","Qué depende de la IA","Que elija tu página para responder una pregunta. Nadie puede garantizar una mención."]
  ]},
 {question:"¿Qué necesitan de mi negocio para empezar?",
  lead:"Para cotizar, alcanza con que nos cuentes tres cosas.",
  points:[
   ["mensaje","Para el presupuesto","Pasanos la dirección de tu web, qué querés vender y dónde atendés."],
   ["respaldo","Para empezar a trabajar","Acordamos qué accesos necesitamos y te pedimos una invitación. Tus contraseñas quedan con vos."]
  ]},
] as const;

export const seoFaq:[string,string][] = questions.map(({question,lead,points})=>[question,
 [lead,...points.map(([,title,text])=>title+". "+text)].join(" ")
]);
