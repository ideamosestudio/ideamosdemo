import s from "./angle.module.css";
const insights: Record<string, string[]> = {
  "krk-latinoamericana": [
    "¿Qué necesitás mover?",
    "Un repuesto se busca por sus medidas. Una terminal se evalúa por su capacidad. En KRK, la primera decisión del menú separa esas dos conversaciones.",
    "Ver cómo se organiza el catálogo",
  ],
  almat: [
    "Primero, el ambiente.",
    "La consulta puede empezar con una foto de la galería. El nombre del perfil lo aporta el asesor cuando ya conoce el espacio.",
    "Quiero mostrar mis productos",
  ],
  redmix: [
    "Del H21 al pedido.",
    "La nueva portada muestra el camión trabajando. Cuando alguien consulta desde la ficha, el vendedor recibe la referencia del hormigón que eligió.",
    "Quiero renovar mi web",
  ],
  cylsa: [
    "La medida es solo el comienzo.",
    "Dos cubiertas de igual medida pueden tener usos distintos. Elegir el vehículo antes de pedir disponibilidad le da al asesor un dato clave.",
    "Quiero un catálogo por aplicación",
  ],
  "mr-ingenieria-estructural": [
    "El trabajo detrás de la obra.",
    "La vista terminada sitúa el proyecto. La estructura permite entender qué parte del edificio resolvió el estudio y qué documentación se le puede pedir.",
    "Quiero presentar mis obras",
  ],
  "raisa-joyas": [
    "¿Cómo queda puesto?",
    "El detalle muestra la terminación del metal. La foto con la joya puesta permite apreciar su tamaño.",
    "Quiero una tienda para mi marca",
  ],
  "vanesa-klimaszewski": [
    "La confianza empieza en el perfil.",
    "Especialidad, trayectoria y contacto se leen en el orden en que un paciente necesita decidir. La primera consulta puede comenzar sin compartir una historia clínica.",
    "Quiero mi web profesional",
  ],
  bogan: [
    "La cocina en contexto.",
    "La vista general permite comparar distribuciones. El acercamiento muestra las uniones y la textura de los frentes. Son dos motivos distintos para guardar una referencia.",
    "Quiero mostrar mis trabajos",
  ],
  exelsia: [
    "Cada documento en su lugar.",
    "Quien ya es cliente necesita entrar a su operación. La consulta de servicios y el acceso privado tienen destinos distintos desde la portada.",
    "Quiero un portal para clientes",
  ],
  "el-pampa-hogar": [
    "Del ambiente a la medida.",
    "El dormitorio ayuda a elegir el estilo. Para avanzar con la compra, importan el ancho de la cama y cómo se entrega el colchón.",
    "Quiero vender online",
  ],
};
export function CaseAngle({ slug }: { slug: string }) {
  const [title, body] = insights[slug];
  return (
    <>
      <small>Por qué lo diseñamos así ·{" "}
        {(
          {
            "krk-latinoamericana": "Navegación bilingüe",
            almat: "Asesoramiento",
            cylsa: "Selección por uso",
            "mr-ingenieria-estructural": "Documentación técnica",
            "raisa-joyas": "Fotografía de producto",
            "vanesa-klimaszewski": "Experiencia del paciente",
            bogan: "Materiales",
            exelsia: "Accesos",
            "el-pampa-hogar": "Compra online",
          } as Record<string, string>
        )[slug] ?? "La decisión comercial"}
      </small>
      <h2>{title}</h2>
      <p>{body}</p>
    </>
  );
}
export function CaseInvite({ slug }: { slug: string }) {
  return (
    <a className={s.intent+" site-cta site-cta-outline site-cta-outline-light"} href="#propuesta-inicial">
      {insights[slug][2]}
    </a>
  );
}
