// The visible answers and FAQPage use the same text.
export const answers = [
  [
    ["Pauta en Google","Es el dinero destinado a los anuncios. En una campaña de búsqueda con pago por clic, Google cobra cuando alguien hace clic.","search"],
    ["Honorarios de Ideamos","Incluyen la configuración, los anuncios y el seguimiento del primer mes. Desde el segundo mes, el seguimiento es opcional y se cotiza aparte. Los cambios en tu web también se cotizan por separado.","layers"]
  ],[
    ["Origen del contacto","Con los permisos necesarios, registramos desde qué anuncio llegó cada consulta.","flow"],
    ["Presupuesto enviado","Revisamos con tu equipo cuáles de esos contactos recibieron una cotización.","brief"]
  ],[
    ["Demanda en tu zona","Estimamos cuántas personas buscan tu servicio y cuánto cuesta un clic. Acordamos un presupuesto diario promedio que podés ajustar. También podés pausar la campaña.","search"],
    ["Margen por venta","Calculamos cuántas ventas necesitás para cubrir la pauta y los honorarios.","chart"]
  ],[
    ["Acceso por invitación","Podés invitarnos desde Google Ads sin compartir tu contraseña.","flow"],
    ["Revisión de la cuenta","Te mostramos qué anuncios conservar, qué gastos revisar y cómo medir las consultas.","brief"]
  ],[
    ["Clic en WhatsApp","Indica que alguien tocó el botón. Puede que ni siquiera haya enviado el mensaje.","flow"],
    ["Venta confirmada","Tu equipo confirma qué conversaciones terminaron en una compra o un trabajo contratado.","chart"]
  ],[
    ["Tu página actual","Podemos usarla si responde a la búsqueda, carga rápido y permite medir las consultas.","home"],
    ["Una página específica","Conviene cuando la oferta se pierde entre otros servicios o cuesta encontrar cómo pedir precio.","layers"]
  ],[
    ["Para empezar a recibir consultas","Si necesitás consultas pronto, podés anunciarte en Google Ads mientras trabajás el SEO para que te encuentren también en los resultados gratuitos.","megaphone"],
    ["Para aprovechar lo aprendido","Las búsquedas que generan ventas te ayudan a decidir qué servicios explicar mejor en tu web. Pagar anuncios no mejora tu posición en los resultados orgánicos.","search"]
  ],[
    ["Publicación","Google suele revisar los anuncios en un día hábil, aunque puede tardar más. Una vez aprobados, pueden empezar a aparecer si la campaña está activa.","megaphone"],
    ["Primeras consultas","Pueden llegar desde el primer día. El plazo depende de cuánta gente busca lo que ofrecés en tu zona, de la competencia y de tu presupuesto.","search"]
  ],[
    ["Podés pausarla cuando quieras","Desde tu cuenta de Google Ads podés detener los anuncios y volver a activarlos cuando te convenga.","flow"],
    ["Qué pasa con los cobros","Mientras esté en pausa, la campaña no genera nuevos gastos en anuncios. Google puede cobrarte después lo que ya consumiste.","brief"]
  ],[
    ["Seguimiento incluido","Durante el primer mes revisamos las búsquedas y ajustamos los anuncios. Al terminar ese mes, conservás el acceso y el control de tu cuenta.","chart"],
    ["Vos decidís cómo seguir","Podés gestionar la campaña por tu cuenta o pedirnos que sigamos. Desde el segundo mes, el seguimiento es opcional y se cotiza aparte.","layers"]
  ]
] as const;
export const adsFaq:[string,string][]=[
  "¿Qué diferencia hay entre pauta y honorarios?",
  "¿Cómo saben qué anuncios generan presupuestos?",
  "¿Cuánto tengo que invertir en Google Ads?",
  "¿Pueden revisar una cuenta que ya está activa?",
  "¿Un clic en WhatsApp cuenta como venta?",
  "¿Necesito una página nueva para anunciarme?",
  "¿Cuándo conviene combinar Google Ads y SEO?",
  "¿Cuánto tarda en empezar a funcionar una campaña?",
  "¿Puedo pausar la publicidad cuando quiera?",
  "¿Qué pasa cuando termina el primer mes?"
].map((q,i)=>[q,answers[i].map(([title,copy])=>title+". "+copy).join(" ")]);
