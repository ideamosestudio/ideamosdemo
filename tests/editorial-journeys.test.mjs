import test from "node:test";
import assert from "node:assert/strict";
import {readFile,access} from "node:fs/promises";
const page=route=>readFile(new URL("../out/"+route+"/index.html",import.meta.url),"utf8");
test("El directorio ofrece diez proyectos con imágenes disponibles",async()=>{
 const html=await page("casos-de-exito");
 const section=html.split('id="proyectos"')[1].split("</section>")[0];
 assert.match(section,/Filtrar proyectos/);
 const images=[...section.matchAll(/src="([^"]+thumbLarge-[^"]+.webp)"/g)];
 assert.equal(images.length,10);
 for(const [,url] of images)await access(new URL("../out/"+url.slice(url.indexOf("portfolio/")),import.meta.url));
});
test("El cálculo inicial de Ads muestra el mínimo de ventas y permite consultar el resultado",async()=>{
 const html=await page("agencia-google-ads");
 const lab=html.split('id="prueba"')[1].split("</section>")[0];
 const links=[...lab.matchAll(/href="(https:\/\/wa.me[^"]+)"/g)].map(match=>decodeURIComponent(match[1]));
 assert.equal(links.length,1);
 assert.match(links[0],/Necesito 4 ventas para cubrir la publicidad/);
 assert.match(lab,/100\.000[^]*30\.000[^]*4 ventas[^]*120\.000[^]*20\.000/);
});

test("Los recorridos comerciales se limitan a las nuevas páginas",async()=>{
  for(const route of ["blog","contacto","casos-de-exito","tiendas-online","portfolio","precios","marketing-digital","posicionamiento-web","diseno-web-autoadministrable"]){
    assert.doesNotMatch(await page(route),/<main[^>]+data-landing=/);
  }
  for(const route of ["agencia-google-ads","diseno-web-industrial/constructoras","casos-de-exito/raisa-joyas","rediseno-web","herramientas","diseno-web-industrial"]){
    assert.match(await page(route),/<main[^>]+data-landing=/);
  }
});
test("El acceso rápido permite editar la consulta sin completar el cuestionario",async()=>{
  for(const route of ["diseno-web-para-medicos-y-clinicas","diseno-web-para-inmobiliarias","desarrollo-tiendas-woocommerce","desarrollo-de-sistemas-a-medida","automatizacion-de-procesos-con-ia"]){
    const html=(await page(route)).split('id="propuesta"')[1].split("</section>")[0];
    assert.ok(html.includes('href="#revisar-consulta"')&&html.indexOf('href="#revisar-consulta"')<html.indexOf("<select"));
    assert.match(html,/<details id="revisar-consulta"/);
    assert.match(html,/type="hidden" name="empresa"/);
  }
});

test("Rediseño explica el beneficio y presenta los clientes como ejemplos",async()=>{
 const html=await page("rediseno-web");
 const section=html.split('id="redmix"')[1].split("</section>")[0];
 assert.match(section,/¿Es fácil pedirte presupuesto\?[\s\S]*Quiero que revisen mi web[\s\S]*Un ejemplo de Ideamos[\s\S]*Redmix/);
 assert.doesNotMatch(section,/Comparar al mismo tiempo|Mover ambas comparaciones/);
 assert.doesNotMatch(section,/ALMAT|almat-antes|Boceto|H21|¿Dónde pido el hormigón/);
 assert.match(html,/¿Qué querés mejorar en tu web\?/);
});

test("Los videos de Rediseño tienen archivos, transcripción visible y metadatos coherentes",async()=>{
 const html=await page("rediseno-web");
 const videos=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/g)]
   .flatMap(m=>JSON.parse(m[1])).filter(item=>item["@type"]==="VideoObject");
 assert.equal(videos.length,2);
 for(const video of videos){
   assert.match(video.duration,/^PT\d+S$/);
   assert.ok(Number.isFinite(Date.parse(video.uploadDate)));
   assert.ok(video.transcript.length>100 && html.includes("<p>"+video.transcript+"</p>"));
   for(const url of [video.thumbnailUrl,video.contentUrl]){
     assert.equal(new URL(url).origin,"https://ideamos.com.ar");
     await access(new URL("../out"+new URL(url).pathname,import.meta.url));
   }
 }
 assert.match(await page("casos-de-exito/redmix"),/href="[^"]*\/rediseno-web\/#redmix"/);
});

test("Ads integra el presupuesto en la calculadora y el email junto a WhatsApp",async()=>{
 const html=await page("agencia-google-ads");
 const lab=html.split('id="prueba"')[1].split('</section>')[0];
 assert.match(lab,/id="propuesta-inicial"[^]*?Pedir presupuesto/);
 const contact=html.split('id="propuesta"')[1].split('</section>')[0];
 assert.match(contact,/wa.me[^]*?Consultar por email[^]*?<dialog[^]*?name="mensaje"/);
 assert.doesNotMatch(html,/Prefiero armar un presupuesto paso a paso|Personalizar mi mensaje o consultar por email/);
});

test("Ads distingue la pauta del seguimiento y presenta el informe como ejemplo",async()=>{
 const main=(await page("agencia-google-ads")).split("<main")[1].split("</main>")[0];
 assert.match(main,/Calcular mi inversión/);
 assert.match(main,/Desde el segundo mes, el seguimiento es opcional y se cotiza aparte/);
 assert.match(main,/¿Cómo sabés si tu campaña funciona\?[^]*?Informe de campaña · Ejemplo con datos ficticios/);
 assert.match(main,/Quiero una propuesta por WhatsApp[^]*?Consultar por email/);
});

test("SEO permite personalizar la consulta directa y enviarla por email o WhatsApp",async()=>{
 const brief=(await page("agencia-posicionamiento-seo")).split('id="propuesta"')[1].split("</section>")[0];
 assert.match(brief,/id="revisar-consulta".*Tu web.*Qué ofrecés y dónde.*wa\.me.*Consultar por email/s);
 assert.match(brief,/type="hidden" name="empresa"/);
 assert.match(brief,/¿Qué necesitás.*<select.*<\/select>/s);
 assert.equal((brief.match(/<option /g)??[]).length,5);
 assert.match(brief,/Quiero una auditoría puntual.*Quiero un plan mensual/s);
 assert.doesNotMatch(brief,/Mi estimación mensual de SEO/);
});
