import assert from "node:assert/strict";
import {readFile,stat,readdir} from "node:fs/promises";
import test from "node:test";

const out = new URL("../out/",import.meta.url);
const read = slug=>readFile(new URL(slug+"/index.html",out),"utf8");

test("las comparaciones llevan a una demo del servicio y una propuesta propia",async()=>{
 const services={

   woocommerce:"desarrollo-tiendas-woocommerce",
   sistemas:"desarrollo-de-sistemas-a-medida",
   ia:"automatizacion-de-procesos-con-ia",
   inmobiliarias:"diseno-web-para-inmobiliarias",
 };
 for(const [kind,slug] of Object.entries(services)){
  const main=(await read(slug)).split("<main")[1].split("</main>")[0];
  assert.equal(main.split('aria-controls="respuesta-inversion"').length-1,3,slug);
  assert.equal(main.split('id="respuesta-inversion"').length-1,1,slug);
  assert.ok(main.includes('data-demo="'+kind+'"'),slug);
  const panel=main.split('id="respuesta-inversion"')[1].split("</aside>")[0];
  assert.match(panel,/aria-haspopup="dialog"/);
  assert.match(panel,/href="#propuesta-inicial"/);
  const image = "/media/seleccion/"+kind+".webp";
  assert.ok(panel.includes(image),slug);
  assert.ok((await stat(new URL(image.slice(1),out))).size);
 }
});

test("cada sector muestra dos estados de una consulta y una escena local optimizada",async()=>{
 const folder=new URL("diseno-web-industrial/",out);
 const sectors=(await readdir(folder,{withFileTypes:true})).filter(d=>d.isDirectory()&&!d.name.startsWith("_"));
 assert.ok(sectors.length>=6);
 for(const {name} of sectors){
  const html=await read("diseno-web-industrial/"+name);
  const demo=html.split('id="demo"')[1].split("</section>")[0];
  assert.match(demo,/Comparar mensajes de ejemplo/);
  assert.match(demo,/Sin datos/);
  assert.match(demo,/Con tu web/);
  assert.ok(demo.includes("/media/seleccion/"+name+".webp"),name);
  assert.ok((await stat(new URL("media/seleccion/"+name+".webp",out))).size<150000);
 }
});

test("Google Ads explica el servicio y muestra el simulador y las preguntas sin abrir paneles",async()=>{
 const main=(await read("agencia-google-ads")).split("<main")[1].split("</main>")[0];
 assert.match(main,/<h1>[^]*?Agencia de Google Ads[^]*?<\/h1>/);
 for(const img of ["vidriera-ads","ads-1440","pasos-ads","cuadra-ads","desayuno-ads"]){
   assert.ok(main.includes("/media/portadas/"+img+".webp"));
   assert.ok((await stat(new URL("media/portadas/"+img+".webp",out))).size);
 }
 for (const id of ["como-funciona","cuadra","gestion","campana","prueba","preguntas"]) {
   const before=main.split('id="'+id+'"');
   assert.equal(before.length,2,id);
   assert.equal(before[0].split("<details").length,before[0].split("</details>").length,id);
 }
});

test("Google Ads explica la gestión, el informe y el presupuesto sin depender de la panadería",async()=>{
 const main=(await read("agencia-google-ads")).split("<main")[1].split("</main>")[0];
 assert.doesNotMatch(main,/calderas?|rodillos industriales|servicio técnico|aberturas a medida en Rosario|oficio-ads\.webp/i);
 const formats=main.split('id="formatos"')[1].split("</figure>")[0];
 for(const label of ["Búsqueda","Shopping","Display","YouTube","Cómo pagás"])assert.ok(formats.includes(label));
 assert.doesNotMatch(formats,/panadería|Sol de Trigo|medialunas|desayunos|formatos-ads/i);
 assert.match(main,/panadería de Palermo/i);
 assert.match(main,/Google Ads · Ejemplo en 3 pasos[^]*?<strong>Sol de Trigo<\/strong>/);
 assert.doesNotMatch(main,/\bMiga\b/i);
 const report=main.split('id="informe-campana"')[1].split("</section>")[0];
 assert.match(report,/\$20\.000<\/strong>\s*<span>de publicidad por venta/);
 assert.match(report,/\$100\.000 en anuncios ÷ 5 ventas/);
 assert.match(report,/20 personas.*5 compraron/);
 assert.match(report,/\$10\.000<\/span> por venta[^]*?\$30\.000.*\$20\.000 de publicidad/);
 for(const [tone,count] of Object.entries({sale:5,local:5,away:10})){
  assert.equal(report.match(new RegExp('<svg data-tone="'+tone+'"',"g"))?.length,count);
 }
 assert.doesNotMatch(main.split('id="gestion"')[1],/Sol de Trigo|desayuno|panadería|medialuna|Volvamos a/i);
 assert.doesNotMatch(main,/edicion\/contacto.webp/);
 assert.doesNotMatch(main,/Del clic a la venta|#simulacion|id="simulacion"/);
 assert.doesNotMatch(main,/revision-campanas|Revisá tu campaña actual|data-review=/);
 assert.match(report,/Contamos una venta cuando confirmás que cobraste/);
});

test("Google Ads guía de la búsqueda a la consulta sin duplicar el informe",async()=>{
 const main=(await read("agencia-google-ads")).split("<main")[1].split("</main>")[0];
 const ids=["como-funciona","cuadra","gestion","prueba","informe-campana","preguntas","contacto-servicio"];
 let last=-1;
 for(const id of ids){
   const marker='id="'+id+'"';
   assert.equal(main.split(marker).length,2,id);
   assert.ok(main.indexOf(marker)>last,id);
   last=main.indexOf(marker);
 }
 assert.doesNotMatch(main,/Compará tres campañas|data-ad-comparison|href="#inversion"|Ajustes de la campaña/);
 assert.match(main,/Tengo presupuesto.*No sé cuánto invertir.*Ya hago publicidad/s);
 assert.doesNotMatch(main,/Probá con tu negocio|mi-plan-google-ads\.txt|Descargar plan \(\.txt\)/i);
 assert.match(main,/Pausar secuencia/);
 assert.match(await read("agencia-google-ads"),/<title>Agencia de Google Ads en Argentina \| Ideamos<\/title>/);
 assert.match(main,/Hablemos de tu negocio\. <em>Diseñemos tu campaña<\/em>/);
 for(const q of ["¿Cuánto tarda en empezar a funcionar una campaña?","¿Puedo pausar la publicidad cuando quiera?","¿Qué pasa cuando termina el primer mes?"])assert.ok(main.includes(q));
 assert.match(main,/Presupuesto diario promedio[^]*?aproximadamente \$3\.300/);
 assert.match(main,/¿Cuándo conviene combinar Google Ads y SEO\?/);
 assert.match(main,/campaña activa y el anuncio aprobado/);
 assert.match(main,/aria-controls="costo-ejemplo"/);
 assert.equal((main.match(/src="[^"]*vidriera-ads.webp"/g)??[]).length,1);
 for(const asset of ["pymes-1440","guia-ads"])assert.ok(main.includes(asset+".webp"));
 assert.match(main,/Quiero empezar a anunciarme.*Ya invierto y quiero mejorar.*Quiero saber si me conviene/s);
 assert.doesNotMatch(main,/Qué revisamos en el informe mensual/);
});

test("Google Ads expone el servicio y precarga sólo la variante adecuada de la portada",async()=>{
 const html=await read("agencia-google-ads");
 const head=html.split("</head>")[0];
 const preload=head.match(/<link[^>]*vidriera-ads[^>]*>/g)??[];
 assert.equal(preload.length,1);
 assert.match(preload[0],/imagesrcset=.*vidriera-ads-1080.webp/i);
 assert.doesNotMatch(head,/ads-publicamos\.webp/);
 for(const file of ["vidriera-ads-1080","vidriera-ads-1500","desayuno-ads-960"]){
   assert.ok(html.includes(file+".webp"));
   assert.ok((await stat(new URL("media/portadas/"+file+".webp",out))).size<120000);
 }
 const nodes=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)].flatMap(m=>JSON.parse(m[1])["@graph"]??[]);
 const page=nodes.find(n=>n["@type"]==="WebPage");
 const service=nodes.find(n=>n["@type"]==="Service");
 assert.equal(page.mainEntity["@id"],service["@id"]);
 assert.equal(service.mainEntityOfPage["@id"],page["@id"]);
 assert.equal(service.image,page.primaryImageOfPage.url);
 assert.match(service.description,/primer mes.*opcional.*cotiza aparte/);
});

test("SEO permite comparar resultados, mejorar un taller y calcular oportunidades",async()=>{
 const html=await read("agencia-posicionamiento-seo");
 const main=html.split("<main")[1].split("</main>")[0];
 assert.match(html,/<title>Agencia de posicionamiento SEO en Argentina \| Ideamos<\/title>/);
 assert.doesNotMatch(main,/aria-controls="tipo-resultado"|Patrocinado/);
 assert.match(main,/Quiero que revisen mi web.*Probar el ejemplo.*Ayudala a encontrar el taller/s);
 assert.equal((main.match(/aria-controls="resultado-taller"/g)??[]).length,3);
 assert.equal((main.match(/aria-controls="area-\d"/g)??[]).length,6);
 assert.match(main,/id="simulacion".*Calculadora SEO.*Ejemplo con datos ficticios.*GEO/s);
 assert.equal((main.match(/href="#contacto-servicio"[^>]*>Quiero que revisen mi web/g)??[]).length,2);
 assert.match(main,/Pedir una auditoría.*Consultar por el plan mensual.*Visitas mensuales.*Search Console/s);
 assert.match(main,/id="prueba".*id="informe".*consultas estimadas.*Ventas/s);
 assert.doesNotMatch(main,/Armar mi presupuesto|Mes anterior|informe SEO · ejemplo/i);
 assert.doesNotMatch(main,/Sol de Trigo|vidriera-ads|panadería|Descargar/);
 const images=[...main.matchAll(/<img[^>]+src="(\/media\/organico\/[^"]+)"/g)].map(m=>m[1]);
 assert.equal(images.length,17);
 assert.match(main,/Ver una auditoría de ejemplo.*12 productos.*8 páginas.*horarios del local/s);
 assert.match(main,/href="#inversion">Servicios.*href="#geo">SEO e IA/s);
 assert.doesNotMatch(main,/Usar esta consulta también en el botón flotante de WhatsApp/);
 assert.equal((main.match(/viewBox="0 0 400 100"/g)??[]).length,1);
 assert.match(main,/Actual.*Simulación.*6 a 7.*5.*sin aumentar las visitas/s);
 assert.match(main,/Inversión y resultados.*Servicio y metodología.*Google e inteligencia artificial/s);
 assert.doesNotMatch(main,/cylsa|CYL Neumáticos|id="caso"|href="#caso"/i);
 assert.match(main,/Web genérica.*Web detallada/s);
 assert.equal((main.match(/name="dudas"/g)??[]).length,11);
 assert.match(main,/¿Ustedes hacen los cambios en mi web/);
 assert.match(main,/Tu web .*inputMode="url"/i);
 assert.equal(new Set(images).size,images.length);
});
