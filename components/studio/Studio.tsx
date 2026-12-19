"use client";
import ServiceIcon from "../ServiceIcon";
import MedicalIcon, {type IconName} from "../MedicalIcon";
import {resultArt} from "./results";
import {signal} from "../../lib/measurement";
import { Fragment, useRef, useState, useEffect } from "react";
import { projectBriefs, getProfile, timing, profileKey, serviceGroups, prompts } from "./profiles";
import { advice } from "./advice";
import projects from "./projects.json";
import { selection, guides, offers } from "./catalog";
import { planPrices } from "../../lib/plan-prices";
import { WHATSAPP_NUMBER } from "../../lib/whatsapp";
import s from "./studio.module.css";
function ResultActions({children}:{children:React.ReactNode}){
  return <div className={s.resultActions}>{children}</div>
}
function CampaignScope(){
  return <div className={s.campaignScope}>
    <h3>Qué incluye la propuesta</h3>
    <dl>
      <div><dt><ServiceIcon name="search" size={40}/>Pauta en Google</dt>
      <dd>Cuánto destinar a los anuncios según lo que vendés y la zona que atendés.</dd></div>
      <div><dt><ServiceIcon name="layers" size={40}/>Gestión de Ideamos</dt>
      <dd>Honorarios por preparar los anuncios, revisar búsquedas y ajustar la campaña.</dd></div>
      <div><dt><ServiceIcon name="chart" size={40}/>Medición de resultados</dt>
      <dd>Cómo vamos a saber qué anuncios generan consultas, reservas o ventas.</dd></div>
    </dl>
  </div>
}

const symbols = {
  edit:"M14 5l5 5M4 20l5-1L21 7l-5-5L4 14z",
  save:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
  list:"M9 6h11M9 12h11M9 18h11M3 5l1 1 2-2M3 11l1 1 2-2M3 17l1 1 2-2",
  chat:"M21 11a9 9 0 0 1-13 8l-5 1 1-5A9 9 0 1 1 21 11ZM8 9h8m-8 4h5",
  close:"M6 6l12 12M6 18 18 6"
};
function optionArt(text:string){
  if(/tienda|carrito|vender|cobrar|producto|catálogo|compra/i.test(text))return "shop";
  if(/google|visita|busca|seo|posiciona/i.test(text))return "search";
  if(/inmueble|propiedad|inmobiliaria|sede|local/i.test(text))return "home";
  if(/sistema|integr|automat|conectar|proceso/i.test(text))return "flow";
  if(/campaña|pauta|medir|costo|aumentar|presupuesto/i.test(text))return "chart";
  if(/web|página|sección|diseño/i.test(text))return "layers";
  return "brief";
}
function medicalOption(label:string, index:number, option:string):IconName {
  if(["Todavía no lo sé","A definir","No lo sé"].includes(option)) return "help";
  if(label==="Atención") return (["office","doctors","clinic"] as const)[index];
  if(label==="Turnos") return (["chat","link","sync"] as const)[index];
  return (["help","time","appointment","list"] as const)[index] ?? "time";
}
function ResultIcon({name}:{name:keyof typeof symbols}){
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={symbols[name]}/></svg>
}
const path = (id: string, large = true) =>
  (process.env.NEXT_PUBLIC_BASE_PATH ?? "") +
  "/portfolio/assets/thumb" +
  (large ? "Large" : "") +
  "-" +
  id +
  ".webp";
// Captura móvil y color de acento extraído de la portada de cada proyecto.
const artwork: Record<string,[string,string]> = {
  "almat": ["almat", "#654c38"],
  "redmix": ["redmix", "#994031"],
  "cylsa": ["cylsa", "#52171d"],
  "krk-latinoamericana": ["krk-latinoamericana-centered", "#2f2824"],
  "calltruck-web": ["calltruck-web", "#a34714"],
  "vatten": ["vatten", "#0d4988"],
  "mr-ingenieria-estructural": ["mr-ingenieria-estructural-centered", "#14506c"],
  "sabater-ingenieria-demo": ["sabater-ingenieria-demo", "#6b7d75"],
  "maguimel": ["maguimel", "#7e3a34"],
  "gama-seguridad": ["gama-seguridad", "#63654c"],
  "3dfact": ["3dfact", "#886d70"],
  "sphere-design": ["sphere-design-centered", "#514434"],
  "glix": ["glix", "#493d4c"],
  "mayorista-2020": ["mayorista-2020", "#4e6089"],
  "aquapuel": ["aquapuel", "#1f487f"],
  "supercoffee": ["supercoffee-centered", "#8b653d"],
  "psicoterapia-pyp": ["psicoterapia-pyp", "#96ac7a"],
  "dra-vanesa-klimaszewski": ["dra-vanesa-klimaszewski-centered", "#958f7f"],
  "ideamos-inmobiliarias-app": ["ideamos-inmobiliarias-app", "#8a8b5e"],
  "aurea-propiedades": ["aurea-propiedades-centered", "#a8c240"],
  "bogan": ["bogan-20261001", "#65503d"],
  "byte-conectividad": ["byte-conectividad", "#253071"],
  "stroma": ["stroma-centered", "#0c1b3c"],
  "hvac-prof-demo": ["hvac-prof-demo", "#2a5c59"],
  "ivess-reggieri-pedidos-demo": ["ivess-reggieri-pedidos-demo", "#4283c1"],
  "29bis-cotizador": ["29bis-cotizador", "#ea988c"],
  "29bis": ["29bis", "#d96b85"],
  "app-form-ecommerce-ideamos": ["app-form-ecommerce-ideamos-centered", "#2a1e1c"],
  "ideamos-google-ads-brief": ["ideamos-google-ads-brief-centered", "#2a1e1b"],
  "raisa-joya-20261001": ["raisa-joya-20261001", "#654730"],
  "el-pampa-hogar-20261001": ["el-pampa-hogar-20261001", "#6fae82"],
  "editorial-argenta-20261001": ["editorial-argenta-20261001", "#3f5749"],
  "mirtatulaj-20261001": ["mirtatulaj-20261001", "#b66b3b"],
  "exelsia-sistema": ["exelsia-sistema", "#4f2527"],
  "grosz-training-web": ["grosz-training-web-centered", "#a82f18"],
  "oner-vfx": ["oner-vfx", "#26231d"],
  "gravedad-store": ["gravedad-store", "#ba7e0d"],
  "berenice-cura": ["berenice-cura", "#29323e"],
  "presupuestos-app": ["presupuestos-app", "#d74b3a"],
};
const commercialCopy:Record<string,[string,string]>={
  almat:["¿Tus clientes necesitan ver el resultado?","Contanos qué fabricás a medida y qué datos necesitás para cotizar una instalación."],
  redmix:["¿Qué necesitás para cotizar una entrega?","Contanos qué materiales vendés y hasta dónde llegás. Definamos qué datos pedir al comprador."],
  cylsa:["¿Cómo buscan tus productos?","Podemos ordenar tu catálogo por medida, aplicación o código para que te pidan la pieza correcta."],
  "krk-latinoamericana":["¿Vendés productos y proyectos?","Contanos qué necesita cada comprador y a quién debería llegar su consulta."],
  "mr-ingenieria-estructural":["¿Qué tipo de proyectos buscás?","Elegí qué experiencia mostrar para que un cliente pueda evaluar tu estudio y pedir una propuesta."],
  "raisa-joyas":["¿Qué necesita ver quien te compra?","Definamos cómo mostrar las variantes de tu producto y resolver el pago y la entrega."],
  "el-pampa-hogar":["¿Cómo eligen entre tus modelos?","Veamos qué necesita comparar tu cliente antes de sumar un producto al carrito."],
  "vanesa-klimaszewski":["¿Cómo querés recibir los turnos?","Indicá cómo organizás las consultas y qué necesita saber el paciente antes de pedir una cita."],
  exelsia:["¿Qué podrían resolver solos tus clientes?","Contanos qué información te piden a diario y dónde la guarda tu equipo."],
  bogan:["¿Qué encargos querés conseguir?","Definamos cómo mostrar tus trabajos y qué preguntar para poder cotizar el siguiente."],
  rediseno:["¿Qué querés mejorar en tu web?","Contanos dónde se frenan tus clientes. Te proponemos qué cambiar primero y qué conviene conservar."],
  industrial:["¿Qué necesitás para cotizar?","Elegí qué datos querés recibir con cada pedido y cómo deberían llegar a ventas."],
  metalurgicas:["¿Qué trabajos querés recibir?","Definí qué procesos ofrecés y qué datos necesitás para evaluar un pedido."],
  constructoras:["¿Qué obras querés conseguir?","Elegí qué proyectos mostrar y qué datos pedir para preparar una propuesta."],
  "fabricantes-de-maquinaria":["¿Qué equipos querés vender?","Veamos cómo orientar al comprador y qué necesita saber tu equipo para recomendarle un modelo."],
  "empresas-de-ingenieria":["¿Qué proyectos buscás?","Contanos qué servicios querés ofrecer y qué experiencia necesita ver quien va a contratarte."],
  "proveedores-industriales":["¿Cómo te hacen un pedido?","Veamos qué filtros necesita tu catálogo para que el comprador encuentre la pieza y consulte por precio y stock."],
  logistica:["¿Qué servicios querés cotizar?","Elegí qué tipos de envío atendés y cómo querés recibir las consultas."],
  pymes:["¿Qué plan te conviene?","Contanos cómo vendés. Te sugerimos una opción y preparamos tu consulta para que la revises antes de enviarla."],
  inmobiliarias:["¿Buscás visitas o tasaciones?","Definamos cómo pasar de una ficha a una visita y cómo recibir consultas de propietarios."],
  salud:["¿Cómo van a pedir turno?","Contanos cómo organizás la atención y qué debería poder resolver cada paciente desde el celular."],
  woocommerce:["¿Cómo querés vender online?","Elegí el tamaño de tu catálogo y contanos cómo cobrás y entregás los pedidos."],
  ads:["¿Cuánto te conviene invertir?","Elegí qué querés conseguir y contanos si ya hacés publicidad. Te orientamos sobre cómo empezar y qué medir."],
  seo:["¿Qué servicio querés posicionar?","Elegí el servicio que más te interesa vender. Podemos revisar qué busca tu cliente y a qué página llega."],
  sistemas:["¿Qué te demora una venta?","Identificá dónde se traba un pedido, desde el primer presupuesto hasta la entrega."],
  ia:["¿Qué tarea te quita más tiempo?","Veamos qué parte puede resolver la IA y en qué momento hace falta que alguien revise el resultado."],
};
const isDemo = (id: string) =>
  id.includes("demo") || ["aurea-propiedades", "ideamos-inmobiliarias-app"].includes(id);
export default function Studio({ topic, context = topic, selectedPlan, onProposal, editorial=false }: {
  editorial?:boolean;
  topic: string; context?: string; selectedPlan?: number|null;
  onProposal?: (index:number|null,summary:string)=>void;
}) {
  const appliedPlan=useRef<number|null>(null);
  const guided=topic==="pymes"&&!!onProposal;
  const styled=guided||editorial;
  const [second, pick] = useState(topic === "rediseno");
  const viewer = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<"web" | "mobile" | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [, a, b] = selection(context);
  const key = second ? b : a;
  const [name, id, story] = projects[key];
  const [mobile, tint] = artwork[id] ?? [];
  const demo = isDemo(key);
  const customBrief = editorial ? projectBriefs[topic] : undefined;
  const [service, choose] = useState(customBrief ? topic : profileKey(guides[context] ?? context));
  const [kind] = selection(service);
  const [scope, setScope] = useState(-1);
  const [step, move] = useState(0);
  const [note, write] = useState("");
  const unsure = "Todavía no lo sé";
  const profile = (service===topic && customBrief) || getProfile(service)!;
  const bespoke = !!profile?.scope;
  const fields = [...(profile?.fields ?? []), timing];
  const [answers, answer] = useState<Record<string, string>>({});
  const values = Object.fromEntries(fields.map(([name, first]) => [name, answers[name] ?? first]));
  const deadline = values[timing[0]];
  const [connect, integration] = useState(false),
    [ready, result] = useState(false);
  const [title, question, options, details] = offers[kind];
  const questions = [
    ...(!bespoke ? [{ label: "scope", text: question, list: [...options, unsure] }] : []),
    ...fields.map(([label, ...items]) => ({
      label,
      text: prompts[label] ?? label,
      list: items.includes("A definir") || items.includes("No lo sé") ? items : [...items, unsure],
    })),
  ];
  const current = questions[step];
  const picked = current.label === "scope" ? [...options, unsure][scope] : answers[current.label];
  const uncertain = (!bespoke && scope === options.length) || fields.some(([k]) => values[k] === unsure);
  const last = step === questions.length - 1;

  const preview = projects[profile?.example ?? selection(service)[1]];
  function go(i: number) {
    move(i);
    dialog.current?.scrollTo(0, 0);
    requestAnimationFrame(() => dialog.current?.querySelector<HTMLElement>("h2")?.focus());
  }
  const plan =
    scope >= 0 &&
    !uncertain &&
    !bespoke &&
    !connect &&
    !(kind === "store" && values.Inicio === "Migración de tienda") &&
    scope < 2 &&
    (kind === "web" || kind === "store")
      ? planPrices[scope + (kind === "store" ? 2 : 0)]
      : null;
  const solution = uncertain
    ? profile.title
    : values.Inicio === "Migración de tienda"
      ? "Migración a WooCommerce"
      : service === "seo" && values.Necesidad === "Migración"
        ? "Migración con revisión SEO"
        : service === "ads"
          ? scope
            ? "Google Ads para vender online"
            : "Google Ads para recibir consultas"
          : values.Posventa
            ? "Catálogo con " +
              {
                Manuales: "manuales",
                "Repuestos por serie": "buscador de repuestos",
                "Asistencia técnica": "soporte técnico",
              }[values.Posventa]
            : profile?.scope
              ? profile.title
              : (plan?.name ?? (kind === "web" ? "Web a medida" : title));
  const [detail, questionToQuote] = uncertain
    ? [
        profile.scope || details[scope] || details[0],
        "¿Qué querés que pueda hacer tu cliente o tu equipo? Con un ejemplo podemos definir el alcance.",
      ]
    : advice(kind, scope, values, details[scope] ?? details[0]);
  const price = plan ? "Desde " + plan.price + " ARS" : "Presupuesto a medida";
  const next =
    !uncertain && values.Posventa && connect
      ? "Para darte un precio necesitamos saber cuántos modelos tenés y qué sistema querés conectar."
      : questionToQuote + (connect ? " ¿Con qué sistema lo querés conectar?" : "");
  const choices = [
    ...(!bespoke ? [options[scope] ?? "Alcance a definir"] : []),
    ...fields.filter(([label]) => label !== timing[0]).map(([label]) => label + ": " + values[label]),
    ...(note.trim() ? ["Datos adicionales: " + note.trim()] : []),
    ...(connect ? ["Necesito conectarlo con mi sistema actual."] : []),
    ...(deadline !== "A definir" ? ["Plazo deseado: " + deadline.toLowerCase() + " (a confirmar)"] : []),
  ];
  const [edit,setEdit]=useState<{original:string;value:string}>();
  const [reference,include]=useState(false);
  const referenceName = styled ? preview[0] : name;
  const original = [
    "Hola, Ideamos. Quisiera pedir un presupuesto para este proyecto.",
    solution,
    reference?"Me interesa "+(editorial?"":demo?"la propuesta de ":"el proyecto de ")+referenceName+" como referencia.":"",
    ...choices,
    plan ? price + " (orientativo)" : "",
    "¿Me confirman el precio y el plazo?",
  ]
    .filter(Boolean)
    .join("\n");
  const message=edit?.original===original?edit.value:original;
  const reason = !uncertain
    ? (
        {
          almat:"Tu equipo puede preparar una propuesta con la referencia que eligió el cliente.",
          redmix:"Ventas recibe el material solicitado y el lugar de la obra.",
          salud: "Así cada paciente sabe quién lo atiende y cómo confirmar su turno.",
          inmobiliarias: "El asesor recibe la referencia de la propiedad junto con el mensaje.",
          industrial: "Ventas recibe el producto y los datos que necesita para cotizar.",
          metalurgicas: "El taller puede revisar material, medidas y cantidad antes de responder.",
          constructoras: "Una obra comparable ayuda a entender qué puede asumir tu empresa.",
          "fabricantes-de-maquinaria": "Quien busca un repuesto llega a posventa sin pasar por equipos nuevos.",
          "empresas-de-ingenieria": "Tu cliente puede distinguir el aporte del estudio en cada proyecto.",
          "proveedores-industriales": "Compras puede pedir varias referencias en una misma consulta.",
          logistica: "El pedido de tarifa incluye recorrido, dimensiones y peso.",
          ads: "Podés comparar el gasto en anuncios con las ventas que generaron.",
          seo: "Cada búsqueda se asocia con la página que mejor la responde.",
          ia: "Tu equipo puede revisar las excepciones antes de confirmar un pedido.",
          sistemas: "El equipo trabaja sobre el mismo registro sin volver a cargarlo.",
          woocommerce: "El comprador puede elegir el producto, calcular la entrega y pagar.",
          rediseno: "El plan parte de las páginas que ya te traen consultas.",
          pymes: "Quien llega desde Google puede ver tu trabajo y pedirte un precio.",
        } as Record<string, string>
      )[service]
    : "";
  const report = [
    "• " + solution,
    detail,
    reason || "",
    "• " + price,
    next,
    "• Mis respuestas",
    ...choices,
  ].join("\n");
  const track = (event: string) => {
    if (navigator.doNotTrack !== "1") window.dataLayer?.push({ event, servicio: kind, origen: topic });
  };

  useEffect(() => {
    const target = document.querySelector("main");
    if (!target) return;
    let tried = false;
    let origin = "directo";
    const emit = (event: string) => window.dataLayer?.push({ event, pagina: topic, origen: origin });
    const mark = (event: Event) => {
      const el = event.target;
      if (!(el instanceof Element) || navigator.doNotTrack === "1") return;
      const click = event.type === "click";
      const control = el.closest("button,select,input,textarea,summary");
      const source = el.closest(
        "[data-practice],[data-compare],[data-review],#prueba,#demo,#catalogo,[data-tool-panel],.work-note,[data-reading],[data-focus]",
      );
      if (source && control && !tried) {
        tried = true;
        origin = source.id || (source.hasAttribute("data-compare") ? "comparador" : "simulador");
        emit("ideamos_prueba");
      }
      if (
        click &&
        el.closest(
          "[data-portfolio] a,#proyectos article a,[data-studio] button[aria-pressed],a[href*='/casos-de-exito/']",
        )
      ) {
        const link = el.closest("a")?.getAttribute("href")?.split(/[?#]/)[0];
        origin =
          link?.split("/").filter(Boolean).pop() ||
          (el.closest("button")?.textContent ?? "proyecto").slice(0, 50);
        emit("ideamos_proyecto");
      }
      if (click && el.closest('a[href*="wa.me/"],a[href^="mailto:"],#hero form button[type=submit]')) {
        if (el.closest("form:invalid")) return;
        emit(el.closest('a[href^="mailto:"]') ? "ideamos_intencion_email" : "ideamos_intencion_whatsapp");
        if (tried && el.closest('a[href*="wa.me/"]')) {
          window.dataLayer?.push({
            event: "simulacion_a_whatsapp",
            pagina: topic,
          });
          tried = false;
        }
      }
    };
    target.addEventListener("click", mark, true);
    target.addEventListener("change", mark, true);
    return () => {
      target.removeEventListener("click", mark, true);
      target.removeEventListener("change", mark, true);
    };
  }, [topic]);
  const Footer = styled ? ResultActions : Fragment;
  const [failed, error] = useState(false);
  function switchView(next: boolean) {
    result(next);
    if (!next) move(0);
    error(false);
    if (next) {
      track("propuesta_inicial");
      if(onProposal){
        const index=plan?planPrices.findIndex(p=>p.name===plan.name):-1;
        appliedPlan.current=index>=0?index:null;
        onProposal(appliedPlan.current,[solution,...choices].join("\n"));
      }
      if(dialog.current?.closest("main[data-landing]"))signal("propuesta_vista",{pagina:topic,plan:plan?.name||"a medida"});
    }
    requestAnimationFrame(() => {
      dialog.current?.scrollTo(0, 0);
      dialog.current?.querySelector<HTMLElement>("h2")?.focus();
    });
  }
  return (
    <div className={s.studio} data-studio={topic} data-edition={editorial||undefined} id="propuesta-inicial">
      <div className={s.spread}>
        <div className={s.ambient} aria-hidden="true" style={{backgroundColor:tint}}/>
        <div className={s.copy}>
          {commercialCopy[context]?<>
            <span className={s.label}>{guided?"Propuesta personalizada":"Tu presupuesto"}</span>
            <h2>{topic==="ads"?<>¿Cuánto te conviene <span>invertir?</span></>:commercialCopy[context][0]}</h2>
            <p>{commercialCopy[context][1]}</p>
          </>:<>
          <span className={s.label}>
            {typeof topic === "string" &&
            [
              "krk-latinoamericana",
              "almat",
              "redmix",
              "cylsa",
              "mr-ingenieria-estructural",
              "raisa-joyas",
              "vanesa-klimaszewski",
              "bogan",
              "exelsia",
              "el-pampa-hogar",
            ].includes(topic)
              ? demo
                ? "Otra referencia · Demo del estudio"
                : "Otro proyecto de Ideamos"
              : demo
                ? "Demo del estudio"
                : topic === "ia"
                  ? "Procesos para automatizar"
                  : topic === "inmobiliarias"
                    ? "Cómo mostrar un espacio"
                    : topic === "ads"
                      ? "Páginas de destino"
                      : "Decisiones de diseño"}
          </span>
          <div aria-live="polite">
            <h2>{name}</h2>
            <p>{story}</p>
          </div>
          <div className={s.tabs} role="group" aria-label="Ver otro ejemplo">
            {[a, b].map((x, i) => (
              <button type="button" key={x} aria-pressed={key === x} onClick={() => pick(i === 1)}>
                {projects[x][0]}
              </button>
            ))}
          </div>
          </>}
          <button
            type="button"
            className={s.action}
            aria-haspopup="dialog"
            onClick={() => {
              if(guided && selectedPlan!==undefined && appliedPlan.current!==selectedPlan){
                appliedPlan.current=selectedPlan;
                choose((selectedPlan??0)>=2?"woocommerce":"pymes");
                setScope((selectedPlan??0)%2);
                result(false);
                move(0);
                include(false);
                setEdit(undefined);
              }
              track("abrir_propuesta");
              dialog.current?.showModal();
            }}
          >
            Armar mi presupuesto
            {topic==="ads"&&<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>}
          </button>
          {!guided && !["ads","seo","inmobiliarias","rediseno","salud"].includes(topic) && commercialCopy[context]&&<div className={s.examples}>
            <span className={s.label}>{demo?"Demostración de Ideamos":"Ejemplo del portfolio de Ideamos"}</span>
          <div className={s.tabs} role="group" aria-label="Ver otro ejemplo">
            {[a, b].map((x, i) => (
              <button type="button" key={x} aria-pressed={key === x} onClick={() => pick(i === 1)}>
                {projects[x][0]}
              </button>
            ))}
          </div>
            <details key={key}><summary>Qué resolvimos en {name}</summary><p>{story}</p></details>
          </div>}
        </div>
        {topic==="ads"&&<CampaignScope/>}
        {!guided && !["ads","seo","inmobiliarias","rediseno","salud"].includes(topic) && <button type="button" className={s.stage} aria-label={"Ampliar vista de "+name} aria-haspopup="dialog" onClick={()=>{
          setView(mobile && window.matchMedia("(max-width:760px)").matches ? "mobile" : "web");
          viewer.current?.showModal();
        }}>
          <img
            key={id}
            width="1200" height="833"
            src={path(id)}
            srcSet={path(id, false) + " 480w, " + path(id) + " 1200w"}
            sizes="(max-width:760px) 90vw, 52vw"
            loading="lazy"
            alt={"Vista del sitio de " + name}
          />
          <span>Ampliar</span>
        </button>}
      </div>
      <dialog
        data-lenis-prevent=""
        ref={dialog}
        className={s.box} data-recommendation={styled && ready || undefined}
        aria-labelledby="propuesta-titulo"
        onClose={() => {
          if (!ready && navigator.doNotTrack !== "1")
            window.dataLayer?.push({
              event: "pausa_propuesta",
              servicio: service,
              origen: topic,
              pregunta: current.label,
            });
        }}
      >
        <div className={s.bar}>
          <span className={s.label}>{ready ? "Te recomendamos" : editorial ? "Tu propuesta" : "Ideamos"}</span>
          <button type="button" onClick={() => dialog.current?.close()}>
            Cerrar{styled && ready && <ResultIcon name="close"/>}
          </button>
        </div>
        <div className={s.body} data-result={ready} data-plan-name={plan?.name||"a medida"}>
          {ready && styled ? (
            <div className={s.verdict} data-long={solution.length > 17}>
              <div>
                <h2 id="propuesta-titulo" tabIndex={-1}>{solution}</h2>
                {plan && <strong>{price}</strong>}
              </div>
              <img width="432" height="432" alt="" src={guided?resultArt("pymes"):resultArt(service)}/>
            </div>
          ) : <h2 id="propuesta-titulo" tabIndex={-1}>
            {ready ? solution : current.text}
          </h2>}
          {!ready ? (
            <>
              <progress aria-label="Avance de tu consulta" value={step + 1} max={questions.length} />
              <label className={s.service}>
                Servicio
                <select
                  value={service}
                  onChange={(e) => {
                    choose(e.target.value);
                    setScope(-1);
                    go(0);
                    write("");
                    answer({});
                    integration(false);
                  }}
                >
                  {customBrief && <option value={topic}>{customBrief.title}</option>}
                  {Object.entries(serviceGroups).map(([group, ids]) => (
                    <optgroup label={group} key={group}>
                      {ids.map((id) => (
                        <option key={id} value={id}>
                          {getProfile(id)!.title}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </label>
              <div className={s.picks} role="group" aria-labelledby="propuesta-titulo" key={service + step}>
                {current.list.map((option, i) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={picked === option}
                    onClick={() => {
                      if (current.label === "scope") setScope(i);
                      else answer({ ...answers, [current.label]: option });
                    }}
                  >
                    {topic==="salud" && service==="salud" ? <MedicalIcon name={medicalOption(current.label,i,option)} size={34}/> :
                     (editorial||guided||commercialCopy[context]) ?
                       option===unsure||option==="A definir"||option==="No lo sé"? <MedicalIcon name="help" size={32}/>:
                       current.label===timing[0]? <MedicalIcon name="time" size={32}/>:<ServiceIcon name={optionArt(option)} size={32}/>
                     : <svg
                      width="32"
                      height="26"
                      viewBox="0 0 36 28"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      aria-hidden="true"
                    >
                      {option === unsure || option === "A definir" || option === "No lo sé" ? (
                        <path d="M12 9a6 6 0 1 1 9 5q-3 1-3 5m0 3v2" />
                      ) : current.label === timing[0] ? (
                        <>
                          <rect x="4" y="5" width="28" height="20" rx="3" />
                          <path d="M4 11h28M11 2v6m14-6v6" />
                          <path stroke="#ef6212" d={"M9 18h" + i * 5} />
                        </>
                      ) : (
                        <>
                          <rect x="2" y="3" width="32" height="22" rx="3" />
                          <path d="M2 9h32" />
                          {Array.from({ length: i + 1 }, (_, j) => (
                            <rect
                              key={j}
                              fill={j === i ? "#ff701d" : "currentColor"}
                              stroke="none"
                              x={6 + (25 * j) / (i + 1)}
                              y="13"
                              width={24 / (i + 1) - 1}
                              height="8"
                            />
                          ))}
                        </>
                      )}
                    </svg>}
                    {option}
                  </button>
                ))}
              </div>
              {last && !["inmobiliarias", "ads", "seo"].includes(service) && (
                <label className={s.check}>
                  <input type="checkbox" checked={connect} onChange={(e) => integration(e.target.checked)} />
                  Quiero conectar un sistema que ya uso.
                </label>
              )}
              <div className={s.nav}>
                {step > 0 && (
                  <button type="button" onClick={() => go(step - 1)}>
                    Volver
                  </button>
                )}
                <button
                  type="button"
                  className={topic==="ads"&&picked?s.action+" orange-cta":s.action}
                  disabled={!picked}
                  onClick={() => (last ? switchView(true) : go(step + 1))}
                >
                  {last ? "Ver recomendación" : "Continuar"}
                </button>
              </div>
            </>
          ) : (
            <>
              <p>{detail}</p>
              <div className={s.quote}>
                <strong>{styled ? "Para definir el presupuesto" : price}</strong>
                <p>{next}</p>
                <details>
                  <summary>{note.trim() ? "Editar mi comentario" : styled ? "Agregar un dato (opcional)" : "Responder ahora (opcional)"}</summary>
                  <label>
                    Sumá un dato para cotizar. Evitá información privada.
                    <textarea maxLength={280} value={note} onChange={(e) => write(e.target.value)} rows={3} />
                  </label>
                  <small>Se incluye en el PDF y en tu mensaje. Vos decidís si lo enviás.</small>
                </details>
              </div>
              <details className={s.answers}>
                <summary>{styled && (topic==="salud"?<MedicalIcon name="list" size={24}/>:<ResultIcon name="list"/>)}{(topic==="ads"||topic==="seo"||topic==="salud")?"Mis respuestas":"Mis respuestas y ejemplo visual"}</summary>
                {reason && <p>{reason}</p>}
                <ul>
                  {choices.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {topic !== "rediseno" && topic !== "ads" && topic !== "seo" && topic !== "salud" && <figure>
                  <img loading="lazy" src={path(preview[1], false)} alt={preview[0]} />
                  <figcaption>
                    Referencia visual · {preview[0]}
                    <br />
                    {preview[2]}
                  </figcaption>
                </figure>}
              </details>
              <details className={s.answers}>
                <summary>{styled ? <>{topic==="salud"?<MedicalIcon name="chat" size={24}/>:<ResultIcon name="chat"/>}Editar mensaje de WhatsApp</> : "Personalizar el mensaje de WhatsApp"}</summary>
                {topic!=="ads"&&topic!=="seo"&&<label className={s.check}><input type="checkbox" checked={reference} onChange={e=>include(e.target.checked)}/>Mencionar {referenceName} como referencia</label>}
                <label>Tu consulta<textarea rows={6} maxLength={1500} style={{display:"block",width:"100%",padding:12,fontSize:16,color:"#171717",background:"#fff",border:"1px solid #999",borderRadius:8}} value={message} onChange={e=>setEdit({original,value:e.target.value})}/></label>
                <small>Si cambiás la referencia o tus respuestas se vuelve a preparar la consulta. El PDF conserva las respuestas originales.</small>
              </details>
              <Footer>
              <a
                className={topic==="ads"?s.action+" orange-cta":s.action}
                href={"https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message)}
                onClick={() => track("clic_whatsapp_propuesta")}
                target="_blank"
                rel="noreferrer"
              >
                {service === "ads" || service === "seo"
                  ? "Consultar por WhatsApp"
                  : "Pedir precio por WhatsApp"}
              </a>
              <div className={s.bar}>
                <button type="button" onClick={() => switchView(false)}>
                  {styled && (topic==="salud"?<MedicalIcon name="edit" size={24}/>:<ResultIcon name="edit"/>)}Cambiar respuestas
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      const { saveSheet } = await import("../worksheet");
                      await saveSheet("Recomendación de Ideamos", report);
                      track("descarga_propuesta");
                    } catch {
                      error(true);
                    }
                  }}
                >
                  {styled && (topic==="salud"?<MedicalIcon name="save" size={24}/>:<ResultIcon name="save"/>)}Guardar PDF
                </button>
              </div>
              </Footer>
              {failed && <p role="alert">No pudimos guardar el PDF. Probá de nuevo.</p>}
            </>
          )}
        </div>
      </dialog>
      <dialog className={s.viewer} ref={viewer} data-lenis-prevent="" aria-label={"Vistas de "+name} onClose={()=>setView(null)}>
        <div className={s.viewerBar}>
          <strong>{name}</strong>
          {mobile && <div role="group" aria-label="Formato de pantalla">
            <button type="button" aria-pressed={view==="web"} onClick={()=>setView("web")}>Escritorio</button>
            <button type="button" aria-pressed={view==="mobile"} onClick={()=>setView("mobile")}>Celular</button>
          </div>}
          <button type="button" onClick={()=>viewer.current?.close()}>Cerrar</button>
        </div>
        {view && <img key={view} data-view={view} src={view==="web"?path(id):(process.env.NEXT_PUBLIC_BASE_PATH??"")+"/portfolio/assets/mobile-"+mobile+".webp"} alt={name+(view==="web"?" en escritorio":" en celular")}/>}
      </dialog>
    </div>
  );
}
