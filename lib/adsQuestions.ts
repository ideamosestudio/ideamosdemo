// The visible answers and FAQPage use the same text.
export const answers = [
  [
    ["Pauta en Google","Es el dinero destinado a los anuncios. En una campaña de búsqueda con pago por clic, Google cobra cuando alguien hace clic.","search"],
    ["Honorarios de Ideamos","Cubrimos la configuración, los anuncios y el seguimiento. Cotizamos por separado los cambios en tu web.","layers"]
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
    ["Para empezar a recibir consultas","Si Sol de Trigo quiere vender desayunos esta semana, puede anunciarse en Google Ads mientras prepara su página para aparecer en los resultados sin pagar por cada clic.","megaphone"],
    ["Para aprovechar lo aprendido","Si «desayunos para oficinas en Palermo» genera pedidos, usamos esa información para mejorar la página con el menú, los precios y las zonas de entrega. El SEO lleva tiempo y pagar anuncios no mejora la posición orgánica.","search"]
  ]
] as const;
export const adsFaq:[string,string][]=[
  "¿Qué diferencia hay entre pauta y honorarios?",
  "¿Cómo saben qué anuncios generan presupuestos?",
  "¿Cuánto tengo que invertir en Google Ads?",
  "¿Pueden revisar una cuenta que ya está activa?",
  "¿Un clic en WhatsApp cuenta como venta?",
  "¿Necesito una página nueva para anunciarme?",
  "¿Cuándo conviene combinar Google Ads y SEO?"
].map((q,i)=>[q,answers[i].map(([title,copy])=>title+". "+copy).join(" ")]);
